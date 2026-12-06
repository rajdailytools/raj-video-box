import { ArrowRightLeft, Clapperboard, Globe, Music, RefreshCw, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ErrorAlert, MediaResultPanel, ProcessingProgress } from '../components/ProcessingStatus';
import { VideoDropzone } from '../components/VideoDropzone';
import { FfmpegProgressInfo, runFfmpegJob } from '../utils/ffmpegEngine';
import {
  formatBytes,
  formatDuration,
  getFileExtension,
  probeVideoFile,
  stripExtension,
  VideoProbeInfo,
} from '../utils/videoHelpers';

interface SingleOutput {
  url: string;
  fileName: string;
  size: number;
  mediaType: 'video' | 'audio' | 'image' | 'download-only';
}

function useConverterState() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [probe, setProbe] = useState<VideoProbeInfo | null>(null);
  const [output, setOutput] = useState<SingleOutput | null>(null);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const selectFile = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (output?.url) URL.revokeObjectURL(output.url);

    setFile(selected);
    setOutput(null);
    setError(null);
    setProgress(null);
    setPreviewUrl(URL.createObjectURL(selected));

    try {
      const info = await probeVideoFile(selected);
      setProbe(info);
    } catch {
      setProbe(null);
    }
  };

  const reset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (output?.url) URL.revokeObjectURL(output.url);
    setFile(null);
    setPreviewUrl(null);
    setProbe(null);
    setOutput(null);
    setError(null);
    setProgress(null);
    setIsProcessing(false);
  };

  return {
    file,
    previewUrl,
    probe,
    output,
    setOutput,
    progress,
    setProgress,
    isProcessing,
    setIsProcessing,
    error,
    setError,
    selectFile,
    reset,
  };
}

// 5. Video Format Converter
export function VideoConverterTool() {
  const state = useConverterState();
  const [targetFormat, setTargetFormat] = useState<'mp4' | 'webm' | 'mov' | 'mkv' | 'avi'>('mp4');
  const [quality, setQuality] = useState<'high' | 'balanced' | 'compact'>('balanced');

  const handleConvert = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}.${targetFormat}`;
    const crf = quality === 'high' ? '22' : quality === 'balanced' ? '27' : '32';

    let args: string[] = [];
    let mime = 'video/mp4';
    let mediaType: SingleOutput['mediaType'] = 'video';

    if (targetFormat === 'mp4') {
      mime = 'video/mp4';
      args = ['-i', inputName, '-c:v', 'libx264', '-crf', crf, '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', outputName];
    } else if (targetFormat === 'webm') {
      mime = 'video/webm';
      const vb = quality === 'high' ? '2000k' : quality === 'balanced' ? '1200k' : '700k';
      args = ['-i', inputName, '-c:v', 'libvpx', '-b:v', vb, '-deadline', 'realtime', '-cpu-used', '4', '-c:a', 'libvorbis', '-q:a', '4', outputName];
    } else if (targetFormat === 'mov') {
      mime = 'video/quicktime';
      args = ['-i', inputName, '-c:v', 'libx264', '-crf', crf, '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', outputName];
    } else if (targetFormat === 'mkv') {
      mime = 'video/x-matroska';
      mediaType = 'download-only';
      args = ['-i', inputName, '-c:v', 'libx264', '-crf', crf, '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', outputName];
    } else {
      mime = 'video/x-msvideo';
      mediaType = 'download-only';
      args = ['-i', inputName, '-c:v', 'mpeg4', '-q:v', quality === 'high' ? '4' : quality === 'balanced' ? '7' : '12', '-c:a', 'libmp3lame', '-b:a', '128k', outputName];
    }

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: mime,
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size, mediaType });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV', 'AVI', 'OGV']}
          maxFileSizeMB={300}
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{state.file.name}</p>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {formatBytes(state.file.size)}
                {state.probe ? ` · ${state.probe.width}×${state.probe.height} · ${formatDuration(state.probe.duration)}` : ''}
              </p>
            </div>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Change file
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                Target Format
              </p>
              <div className="grid grid-cols-5 gap-2">
                {(['mp4', 'webm', 'mov', 'mkv', 'avi'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    disabled={state.isProcessing}
                    onClick={() => setTargetFormat(fmt)}
                    className={`rounded-xl border py-2.5 font-mono text-xs font-bold uppercase transition-colors cursor-pointer ${
                      targetFormat === fmt
                        ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                        : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="vc-qual"
                className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2"
              >
                Encoding Quality
              </label>
              <select
                id="vc-qual"
                value={quality}
                disabled={state.isProcessing}
                onChange={(e) => setQuality(e.target.value as typeof quality)}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="high">High Quality (larger file)</option>
                <option value="balanced">Balanced (recommended)</option>
                <option value="compact">Compact (smaller file)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" />
              {state.isProcessing ? 'Converting…' : `Convert to ${targetFormat.toUpperCase()}`}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType={state.output.mediaType}
              onReset={state.reset}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 6 & 7. Dedicated Pair Converter (MP4 -> MOV or MOV -> MP4)
export function PairVideoConverterTool({ direction }: { direction: 'mp4-to-mov' | 'mov-to-mp4' }) {
  const state = useConverterState();
  const [mode, setMode] = useState<'reencode' | 'remux'>(
    direction === 'mp4-to-mov' ? 'remux' : 'reencode'
  );

  const isToMov = direction === 'mp4-to-mov';
  const targetExt = isToMov ? 'mov' : 'mp4';
  const targetMime = isToMov ? 'video/quicktime' : 'video/mp4';

  const handleConvert = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}.${targetExt}`;

    const args =
      mode === 'remux'
        ? ['-i', inputName, '-c', 'copy', ...(isToMov ? [] : ['-movflags', '+faststart']), outputName]
        : [
            '-i',
            inputName,
            '-c:v',
            'libx264',
            '-crf',
            '23',
            '-preset',
            'veryfast',
            '-pix_fmt',
            'yuv420p',
            '-c:a',
            'aac',
            '-b:a',
            '128k',
            ...(isToMov ? [] : ['-movflags', '+faststart']),
            outputName,
          ];

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: targetMime,
        onProgress: state.setProgress,
      });
      state.setOutput({
        url: res.url,
        fileName: outputName,
        size: res.size,
        mediaType: isToMov ? 'download-only' : 'video',
      });
    } catch (err) {
      state.setError(
        err instanceof Error
          ? `${err.message}${mode === 'remux' ? ' Tip: Switch to Compatible H.264 Re-encode if stream copy is not supported for this codec.' : ''}`
          : 'Conversion failed.'
      );
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={isToMov ? ['MP4', 'M4V'] : ['MOV', 'QT']}
          maxFileSizeMB={300}
          label={
            isToMov
              ? 'Drop your MP4 video here to convert to QuickTime MOV'
              : 'Drop your QuickTime MOV video here to convert to MP4'
          }
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{state.file.name}</p>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {formatBytes(state.file.size)}
                {state.probe ? ` · ${state.probe.width}×${state.probe.height} · ${formatDuration(state.probe.duration)}` : ''}
              </p>
            </div>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Change file
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={() => setMode('remux')}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                mode === 'remux'
                  ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                  : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022]'
              }`}
            >
              <p className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                Fast Lossless Remux
              </p>
              <p className="mt-1 text-xs text-[#77738A] dark:text-[#A7A2BD]">
                Copies H.264/AAC streams directly into the new container in seconds with zero quality loss.
              </p>
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={() => setMode('reencode')}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                mode === 'reencode'
                  ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                  : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022]'
              }`}
            >
              <p className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                Compatible H.264 Re-encode
              </p>
              <p className="mt-1 text-xs text-[#77738A] dark:text-[#A7A2BD]">
                Re-encodes HEVC, ProRes, or exotic codecs into universally playable H.264 + AAC.
              </p>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <ArrowRightLeft className="h-4 w-4" />
              {state.isProcessing ? 'Converting…' : `Convert to ${targetExt.toUpperCase()}`}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType={state.output.mediaType}
              onReset={state.reset}
              extraMeta={mode === 'remux' ? 'Lossless Stream Copy' : 'H.264 + AAC'}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 8. Video to GIF Converter
export function VideoToGifTool() {
  const state = useConverterState();
  const [startSec, setStartSec] = useState(0);
  const [clipDuration, setClipDuration] = useState(5);
  const [fps, setFps] = useState(12);
  const [width, setWidth] = useState(480);

  useEffect(() => {
    if (state.probe && state.probe.duration > 0) {
      setStartSec(0);
      setClipDuration(Math.min(6, Math.max(1, Number(state.probe.duration.toFixed(1)))));
    }
  }, [state.probe]);

  const handleCreateGif = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}.gif`;
    const filter = `fps=${fps},scale=${width}:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse`;

    const args = [
      '-ss',
      String(startSec),
      '-t',
      String(clipDuration),
      '-i',
      inputName,
      '-vf',
      filter,
      '-loop',
      '0',
      outputName,
    ];

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'image/gif',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size, mediaType: 'image' });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'GIF creation failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={200}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
              {state.previewUrl && (
                <video
                  src={state.previewUrl}
                  controls
                  playsInline
                  className="w-full max-h-[260px] object-contain"
                />
              )}
              <div className="bg-white dark:bg-[#181428] px-4 py-3 border-t border-[#EAE7F2] dark:border-[#2B2542] text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {state.file.name}
                {state.probe ? ` · Duration: ${formatDuration(state.probe.duration, true)}` : ''}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gif-start" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                    Start Time (sec)
                  </label>
                  <input
                    id="gif-start"
                    type="number"
                    min={0}
                    max={Math.max(0, (state.probe?.duration || 60) - 0.5)}
                    step={0.5}
                    value={startSec}
                    disabled={state.isProcessing}
                    onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                </div>
                <div>
                  <label htmlFor="gif-dur" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                    GIF Length (sec)
                  </label>
                  <input
                    id="gif-dur"
                    type="number"
                    min={0.5}
                    max={20}
                    step={0.5}
                    value={clipDuration}
                    disabled={state.isProcessing}
                    onChange={(e) => setClipDuration(Math.min(20, Math.max(0.5, Number(e.target.value) || 1)))}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gif-fps" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                    Frame Rate ({fps} FPS)
                  </label>
                  <input
                    id="gif-fps"
                    type="range"
                    min={6}
                    max={20}
                    value={fps}
                    disabled={state.isProcessing}
                    onChange={(e) => setFps(Number(e.target.value))}
                    className="rvb-slider w-full mt-2"
                  />
                </div>
                <div>
                  <label htmlFor="gif-width" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                    Output Width
                  </label>
                  <select
                    id="gif-width"
                    value={width}
                    disabled={state.isProcessing}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  >
                    <option value={320}>320 px (Lightweight)</option>
                    <option value={480}>480 px (Standard Web)</option>
                    <option value={640}>640 px (High Detail)</option>
                    <option value={720}>720 px (HD GIF)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleCreateGif}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.45)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Clapperboard className="h-4 w-4" />
                  {state.isProcessing ? 'Generating GIF…' : 'Create Animated GIF'}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              mediaType="image"
              onReset={state.reset}
              extraMeta={`${width}px · ${fps} FPS · Custom Palette`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 9. Video to MP3 Converter
export function VideoToMp3Tool() {
  const state = useConverterState();
  const [bitrate, setBitrate] = useState<'128k' | '192k' | '256k' | '320k'>('192k');

  const handleExtract = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}.mp3`;

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args: ['-i', inputName, '-vn', '-c:a', 'libmp3lame', '-b:a', bitrate, outputName],
        outputFileName: outputName,
        outputMimeType: 'audio/mpeg',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size, mediaType: 'audio' });
    } catch (err) {
      state.setError(
        err instanceof Error
          ? err.message
          : 'Audio extraction failed. Make sure the uploaded video contains an audio stream.'
      );
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV', 'AVI']}
          maxFileSizeMB={300}
          label="Drop a video file to extract its MP3 audio track"
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{state.file.name}</p>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {formatBytes(state.file.size)}
                {state.probe ? ` · Duration ${formatDuration(state.probe.duration)}` : ''}
              </p>
            </div>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Change file
            </button>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
              MP3 Audio Bitrate
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { val: '128k', note: 'Voice / Compact' },
                  { val: '192k', note: 'Balanced' },
                  { val: '256k', note: 'High Quality' },
                  { val: '320k', note: 'Studio MP3' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  disabled={state.isProcessing}
                  onClick={() => setBitrate(opt.val)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    bitrate === opt.val
                      ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                      : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                  }`}
                >
                  <span className="block font-mono text-sm font-bold">{opt.val}</span>
                  <span className="block text-xs opacity-75">{opt.note}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleExtract}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Music className="h-4 w-4" />
              {state.isProcessing ? 'Extracting MP3…' : 'Extract MP3 Audio'}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              mediaType="audio"
              onReset={state.reset}
              extraMeta={`MP3 ${bitrate}`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 10. Video to WebM Converter
export function VideoToWebmTool() {
  const state = useConverterState();
  const [bitrate, setBitrate] = useState<'800k' | '1400k' | '2200k'>('1400k');
  const [maxWidth, setMaxWidth] = useState<'original' | '1280' | '854'>('original');

  const handleConvert = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}.webm`;

    const args = ['-i', inputName];
    if (maxWidth !== 'original') {
      args.push('-vf', `scale='min(${maxWidth},iw)':-2`);
    }
    args.push(
      '-c:v',
      'libvpx',
      '-b:v',
      bitrate,
      '-deadline',
      'realtime',
      '-cpu-used',
      '4',
      '-c:a',
      'libvorbis',
      '-q:a',
      '4',
      outputName
    );

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/webm',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size, mediaType: 'video' });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'WebM conversion failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'MKV', 'AVI']}
          maxFileSizeMB={250}
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{state.file.name}</p>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {formatBytes(state.file.size)}
              </p>
            </div>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Change file
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="webm-br" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                VP8 Target Bitrate
              </label>
              <select
                id="webm-br"
                value={bitrate}
                disabled={state.isProcessing}
                onChange={(e) => setBitrate(e.target.value as typeof bitrate)}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="800k">800 kbps (Compact Web)</option>
                <option value="1400k">1400 kbps (Balanced HTML5)</option>
                <option value="2200k">2200 kbps (High Clarity)</option>
              </select>
            </div>
            <div>
              <label htmlFor="webm-w" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                Max Width
              </label>
              <select
                id="webm-w"
                value={maxWidth}
                disabled={state.isProcessing}
                onChange={(e) => setMaxWidth(e.target.value as typeof maxWidth)}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="original">Keep original width</option>
                <option value="1280">Limit to 1280 px (720p)</option>
                <option value="854">Limit to 854 px (480p)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-4 w-4" />
              {state.isProcessing ? 'Encoding WebM…' : 'Convert to WebM'}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`WebM VP8 · ${bitrate}`}
            />
          )}
        </div>
      )}
    </div>
  );
}
