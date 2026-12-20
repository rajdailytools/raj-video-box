import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

export interface FfmpegProgressInfo {
  phase: 'loading' | 'processing' | 'finalizing';
  percent: number;
  message: string;
}

export interface FfmpegJobInput {
  name: string;
  file: File;
}

export interface FfmpegJobResult {
  blob: Blob;
  url: string;
  outputName: string;
  size: number;
  logs: string[];
}

// Single-threaded @ffmpeg/core works inside standard browsers & iframes without SharedArrayBuffer/COOP/COEP
const CORE_CDN_BASES = [
  'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm',
  'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm',
];

let ffmpegInstance: FFmpeg | null = null;
let loadPromise: Promise<FFmpeg> | null = null;

async function ensureFfmpegLoaded(
  onProgress?: (info: FfmpegProgressInfo) => void
): Promise<FFmpeg> {
  if (ffmpegInstance && ffmpegInstance.loaded) {
    return ffmpegInstance;
  }

  if (loadPromise) {
    onProgress?.({
      phase: 'loading',
      percent: 15,
      message: 'Loading browser video engine (FFmpeg.wasm)…',
    });
    return loadPromise;
  }

  loadPromise = (async () => {
    const ffmpeg = new FFmpeg();
    let lastError: unknown = null;

    for (let i = 0; i < CORE_CDN_BASES.length; i++) {
      const base = CORE_CDN_BASES[i];
      try {
        onProgress?.({
          phase: 'loading',
          percent: i === 0 ? 10 : 20,
          message: 'Downloading WebAssembly video engine (cached after first use)…',
        });

        const coreURL = await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript');
        onProgress?.({
          phase: 'loading',
          percent: 45,
          message: 'Fetching FFmpeg WebAssembly binary (~31 MB)…',
        });

        const wasmURL = await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm');
        onProgress?.({
          phase: 'loading',
          percent: 80,
          message: 'Initializing FFmpeg engine in browser memory…',
        });

        await ffmpeg.load({ coreURL, wasmURL });
        ffmpegInstance = ffmpeg;
        return ffmpeg;
      } catch (err) {
        lastError = err;
      }
    }

    loadPromise = null;
    const reason = lastError instanceof Error ? lastError.message : 'Network or WebAssembly error';
    throw new Error(
      `Could not load the browser FFmpeg.wasm video engine (${reason}). Please verify your internet connection or try a modern Chromium, Firefox, or Safari browser.`
    );
  })();

  return loadPromise;
}

export function isFfmpegReady(): boolean {
  return Boolean(ffmpegInstance && ffmpegInstance.loaded);
}

export async function runFfmpegJob(params: {
  inputs: FfmpegJobInput[];
  args: string[];
  outputFileName: string;
  outputMimeType: string;
  extraFiles?: { name: string; content: string | Uint8Array }[];
  onProgress?: (info: FfmpegProgressInfo) => void;
}): Promise<FfmpegJobResult> {
  const { inputs, args, outputFileName, outputMimeType, extraFiles = [], onProgress } = params;

  const ffmpeg = await ensureFfmpegLoaded(onProgress);
  const logs: string[] = [];

  const handleLog = ({ message }: { message: string }) => {
    if (message) {
      logs.push(message);
      if (logs.length > 80) logs.shift();
    }
  };

  const handleProgress = ({ progress }: { progress: number }) => {
    const clamped = Math.max(0, Math.min(99, Math.round(progress * 100)));
    onProgress?.({
      phase: 'processing',
      percent: clamped,
      message: `Processing video locally in browser… ${clamped}%`,
    });
  };

  ffmpeg.on('log', handleLog);
  ffmpeg.on('progress', handleProgress);

  const writtenFiles: string[] = [];

  try {
    onProgress?.({
      phase: 'processing',
      percent: 3,
      message: 'Staging media files in browser memory…',
    });

    for (const input of inputs) {
      const data = await fetchFile(input.file);
      await ffmpeg.writeFile(input.name, data);
      writtenFiles.push(input.name);
    }

    for (const extra of extraFiles) {
      await ffmpeg.writeFile(extra.name, extra.content);
      writtenFiles.push(extra.name);
    }

    onProgress?.({
      phase: 'processing',
      percent: 6,
      message: 'Encoding frames locally via FFmpeg.wasm…',
    });

    const exitCode = await ffmpeg.exec(args);
    if (exitCode !== 0) {
      const tail = logs.slice(-5).join(' | ');
      throw new Error(
        `FFmpeg processing failed (exit code ${exitCode}). ${
          tail ? `Details: ${tail}` : 'The input file may use an unsupported codec or invalid parameters.'
        }`
      );
    }

    onProgress?.({
      phase: 'finalizing',
      percent: 99,
      message: 'Preparing processed file for preview & download…',
    });

    const fileData = await ffmpeg.readFile(outputFileName);
    writtenFiles.push(outputFileName);

    if (!(fileData instanceof Uint8Array) || fileData.byteLength === 0) {
      throw new Error('Output file was empty after processing. Please adjust your settings and try again.');
    }

    const copy = new Uint8Array(fileData.byteLength);
    copy.set(fileData);
    const blob = new Blob([copy.buffer], { type: outputMimeType });
    const url = URL.createObjectURL(blob);

    onProgress?.({
      phase: 'finalizing',
      percent: 100,
      message: 'Done! Ready to preview and download.',
    });

    return {
      blob,
      url,
      outputName: outputFileName,
      size: blob.size,
      logs,
    };
  } catch (err) {
    if (err instanceof RangeError || (err instanceof Error && /memory|oom|allocation/i.test(err.message))) {
      throw new Error(
        'Your browser ran out of WebAssembly memory while processing this file. Try a shorter clip, lower output resolution, or close unused browser tabs.'
      );
    }
    throw err instanceof Error ? err : new Error('Unexpected video processing error.');
  } finally {
    ffmpeg.off('log', handleLog);
    ffmpeg.off('progress', handleProgress);
    for (const fileName of writtenFiles) {
      try {
        await ffmpeg.deleteFile(fileName);
      } catch {
        // ignore cleanup failures
      }
    }
  }
}

export function triggerDownload(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function extractGifFramesWithFfmpeg(params: {
  file: File;
  maxFrames?: number;
  onProgress?: (info: FfmpegProgressInfo) => void;
}): Promise<{ index: number; url: string; size: number; fileName: string }[]> {
  const { file, maxFrames = 16, onProgress } = params;
  const ffmpeg = await ensureFfmpegLoaded(onProgress);
  const inputName = 'input_gif.gif';
  const written: string[] = [inputName];

  try {
    onProgress?.({ phase: 'processing', percent: 15, message: 'Reading animated GIF into browser memory…' });
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    onProgress?.({ phase: 'processing', percent: 40, message: 'Extracting PNG frames locally…' });
    const exitCode = await ffmpeg.exec([
      '-i', inputName,
      '-vsync', '0',
      '-frames:v', String(maxFrames),
      'frame_%03d.png',
    ]);

    if (exitCode !== 0) {
      throw new Error(`Could not extract GIF frames (exit code ${exitCode}). Ensure the file is a valid animated GIF.`);
    }

    const results: { index: number; url: string; size: number; fileName: string }[] = [];
    for (let i = 1; i <= maxFrames; i++) {
      const name = `frame_${String(i).padStart(3, '0')}.png`;
      try {
        const data = await ffmpeg.readFile(name);
        if (data instanceof Uint8Array && data.byteLength > 0) {
          written.push(name);
          const copy = new Uint8Array(data.byteLength);
          copy.set(data);
          const blob = new Blob([copy.buffer], { type: 'image/png' });
          results.push({
            index: i,
            url: URL.createObjectURL(blob),
            size: blob.size,
            fileName: `${file.name.replace(/\.gif$/i, '') || 'gif'}_frame_${String(i).padStart(3, '0')}.png`,
          });
        }
      } catch {
        break;
      }
    }

    onProgress?.({ phase: 'finalizing', percent: 100, message: `Extracted ${results.length} frame(s).` });
    return results;
  } finally {
    for (const f of written) {
      try {
        await ffmpeg.deleteFile(f);
      } catch {
        // ignore cleanup
      }
    }
  }
}

