import { AlertTriangle, Minimize2, Play, RotateCcw } from 'lucide-react';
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
}

function useVideoSelection() {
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

// 1. Video Compressor
export function VideoCompressorTool() {
  const state = useVideoSelection();
  const [crf, setCrf] = useState(28);
  const [maxHeight, setMaxHeight] = useState<'original' | '1080' | '720' | '480'>('original');

  const handleCompress = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-compressed.mp4`;

    const args = ['-i', inputName];
    if (maxHeight !== 'original') {
      args.push('-vf', `scale=-2:'min(${maxHeight},ih)'`);
    }
    args.push(
      '-c:v',
      'libx264',
      '-crf',
      String(crf),
      '-preset',
      'veryfast',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-movflags',
      '+faststart',
      outputName
    );

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Compression failed.');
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
                  className="w-full max-h-[280px] object-contain"
                />
              )}
              <div className="bg-white dark:bg-[#181428] px-4 py-3 border-t border-[#EAE7F2] dark:border-[#2B2542] flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#171426] dark:text-[#F4F2FA] truncate">
                  {state.file.name}
                </span>
                <span className="font-mono text-[#77738A] dark:text-[#A7A2BD] shrink-0 tabular-nums">
                  {formatBytes(state.file.size)}
                  {state.probe ? ` · ${state.probe.width}×${state.probe.height}` : ''}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
                  Compression Preset
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'High Quality', value: 23, sub: 'CRF 23' },
                    { label: 'Balanced', value: 28, sub: 'CRF 28' },
                    { label: 'Small File', value: 33, sub: 'CRF 33' },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      disabled={state.isProcessing}
                      onClick={() => setCrf(preset.value)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        crf === preset.value
                          ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                          : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/40'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{preset.label}</span>
                      <span className="block font-mono text-xs opacity-75">{preset.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="vc-crf" className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    Quality Level (CRF)
                  </label>
                  <span className="font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC] tabular-nums">
                    CRF {crf}
                  </span>
                </div>
                <input
                  id="vc-crf"
                  type="range"
                  min={18}
                  max={38}
                  value={crf}
                  disabled={state.isProcessing}
                  onChange={(e) => setCrf(Number(e.target.value))}
                  className="rvb-slider w-full"
                />
                <div className="flex justify-between text-xs text-[#77738A] dark:text-[#A7A2BD] mt-1">
                  <span>18 · Near lossless</span>
                  <span>28 · Balanced</span>
                  <span>38 · Smallest size</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="vc-scale"
                  className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2"
                >
                  Maximum Output Height
                </label>
                <select
                  id="vc-scale"
                  value={maxHeight}
                  disabled={state.isProcessing}
                  onChange={(e) => setMaxHeight(e.target.value as typeof maxHeight)}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] focus:border-[#7C3AED] focus:outline-none"
                >
                  <option value="original">Keep original resolution</option>
                  <option value="1080">Limit to 1080p (Full HD)</option>
                  <option value="720">Limit to 720p (HD — strong savings)</option>
                  <option value="480">Limit to 480p (SD — smallest size)</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleCompress}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Minimize2 className="h-4 w-4" />
                  {state.isProcessing ? 'Compressing…' : 'Compress Video'}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  Choose Another File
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
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`H.264 CRF ${crf}`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 2. MP4 Compressor
export function Mp4CompressorTool() {
  const state = useVideoSelection();
  const [crf, setCrf] = useState(27);
  const [audioBitrate, setAudioBitrate] = useState('128k');
  const [muteAudio, setMuteAudio] = useState(false);

  const handleCompress = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-optimized.mp4`;

    const args = [
      '-i',
      inputName,
      '-c:v',
      'libx264',
      '-crf',
      String(crf),
      '-preset',
      'veryfast',
      '-pix_fmt',
      'yuv420p',
      ...(muteAudio ? ['-an'] : ['-c:a', 'aac', '-b:a', audioBitrate]),
      '-movflags',
      '+faststart',
      outputName,
    ];

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'MP4 compression failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'M4V', 'MOV']}
          maxFileSizeMB={300}
          label="Drop your MP4 video here or click to browse"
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
                  className="w-full max-h-[280px] object-contain"
                />
              )}
              <div className="bg-white dark:bg-[#181428] px-4 py-3 border-t border-[#EAE7F2] dark:border-[#2B2542] flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#171426] dark:text-[#F4F2FA] truncate">
                  {state.file.name}
                </span>
                <span className="font-mono text-[#77738A] dark:text-[#A7A2BD] shrink-0 tabular-nums">
                  {formatBytes(state.file.size)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="mp4-crf" className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    H.264 Visual Quality (CRF)
                  </label>
                  <span className="font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC] tabular-nums">
                    CRF {crf}
                  </span>
                </div>
                <input
                  id="mp4-crf"
                  type="range"
                  min={20}
                  max={36}
                  value={crf}
                  disabled={state.isProcessing}
                  onChange={(e) => setCrf(Number(e.target.value))}
                  className="rvb-slider w-full"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mp4-audio"
                    className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2"
                  >
                    AAC Audio Bitrate
                  </label>
                  <select
                    id="mp4-audio"
                    value={audioBitrate}
                    disabled={state.isProcessing || muteAudio}
                    onChange={(e) => setAudioBitrate(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] disabled:opacity-50"
                  >
                    <option value="64k">64 kbps (Voice / Compact)</option>
                    <option value="96k">96 kbps (Light Stereo)</option>
                    <option value="128k">128 kbps (Standard Stereo)</option>
                    <option value="192k">192 kbps (High Fidelity)</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="flex w-full items-center gap-3 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={muteAudio}
                      disabled={state.isProcessing}
                      onChange={(e) => setMuteAudio(e.target.checked)}
                      className="h-4 w-4 accent-[#7C3AED]"
                    />
                    <span className="text-sm font-medium text-[#171426] dark:text-[#F4F2FA]">
                      Remove audio track
                    </span>
                  </label>
                </div>
              </div>

              <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">
                Web streaming optimization (<span className="font-mono">+faststart</span>) is enabled
                automatically so your MP4 begins playback immediately on websites and mobile apps.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleCompress}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4" />
                  {state.isProcessing ? 'Optimizing MP4…' : 'Compress MP4'}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 cursor-pointer whitespace-nowrap"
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
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={muteAudio ? 'Silent Faststart MP4' : `Faststart MP4 · ${audioBitrate} AAC`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 3. Video Size Reducer (Target MB)
export function VideoSizeReducerTool() {
  const state = useVideoSelection();
  const [targetMB, setTargetMB] = useState(8);
  const [downscale, setDownscale] = useState<'auto' | '720' | '480' | '360'>('auto');

  const durationSec = state.probe?.duration && state.probe.duration > 0 ? state.probe.duration : 0;
  const audioKbps = targetMB <= 8 ? 64 : 96;
  const totalBudgetKbps =
    durationSec > 0 ? Math.floor(((targetMB * 0.94 * 1024 * 1024 * 8) / durationSec) / 1000) : 0;
  const videoBitrateKbps = Math.max(120, totalBudgetKbps - audioKbps);
  const isVeryLowBitrate = durationSec > 0 && videoBitrateKbps < 450;

  const handleReduce = async () => {
    if (!state.file) return;
    if (durationSec <= 0) {
      state.setError(
        'Could not detect video duration to calculate target bitrate. Please use the standard Video Compressor for this file.'
      );
      return;
    }

    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-${targetMB}mb.mp4`;

    const args = ['-i', inputName];
    const effectiveHeight =
      downscale === 'auto'
        ? videoBitrateKbps < 500
          ? '480'
          : videoBitrateKbps < 1200
            ? '720'
            : null
        : downscale;

    if (effectiveHeight) {
      args.push('-vf', `scale=-2:'min(${effectiveHeight},ih)'`);
    }

    args.push(
      '-c:v',
      'libx264',
      '-b:v',
      `${videoBitrateKbps}k`,
      '-maxrate',
      `${Math.round(videoBitrateKbps * 1.15)}k`,
      '-bufsize',
      `${Math.round(videoBitrateKbps * 2)}k`,
      '-preset',
      'veryfast',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      `${audioKbps}k`,
      '-movflags',
      '+faststart',
      outputName
    );

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Size reduction failed.');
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
                  className="w-full max-h-[280px] object-contain"
                />
              )}
              <div className="bg-white dark:bg-[#181428] px-4 py-3 border-t border-[#EAE7F2] dark:border-[#2B2542] text-xs space-y-1">
                <p className="font-medium text-[#171426] dark:text-[#F4F2FA] truncate">
                  {state.file.name}
                </p>
                <p className="font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  {formatBytes(state.file.size)}
                  {state.probe
                    ? ` · ${formatDuration(state.probe.duration)} · ${state.probe.width}×${state.probe.height}`
                    : ''}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
                  Platform Target Presets
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: '8 MB', sub: 'Discord' },
                    { label: '16 MB', sub: 'WhatsApp' },
                    { label: '25 MB', sub: 'Email' },
                    { label: '50 MB', sub: 'Web Upload' },
                  ].map((p) => {
                    const val = parseInt(p.label, 10);
                    return (
                      <button
                        key={p.label}
                        type="button"
                        disabled={state.isProcessing}
                        onClick={() => setTargetMB(val)}
                        className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                          targetMB === val
                            ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                            : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                        }`}
                      >
                        <span className="block font-mono text-sm font-bold">{p.label}</span>
                        <span className="block text-xs opacity-75">{p.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="vsr-mb"
                    className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2"
                  >
                    Custom Target Size (MB)
                  </label>
                  <input
                    id="vsr-mb"
                    type="number"
                    min={1}
                    max={250}
                    step={1}
                    value={targetMB}
                    disabled={state.isProcessing}
                    onChange={(e) => setTargetMB(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA] focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vsr-res"
                    className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2"
                  >
                    Resolution Scaling
                  </label>
                  <select
                    id="vsr-res"
                    value={downscale}
                    disabled={state.isProcessing}
                    onChange={(e) => setDownscale(e.target.value as typeof downscale)}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
                  >
                    <option value="auto">Smart Auto (scales down when bitrate is tight)</option>
                    <option value="720">Force 720p max height</option>
                    <option value="480">Force 480p max height</option>
                    <option value="360">Force 360p max height</option>
                  </select>
                </div>
              </div>

              {durationSec > 0 && (
                <div className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-4 py-3 text-xs font-mono text-[#171426] dark:text-[#F4F2FA] flex flex-wrap gap-x-6 gap-y-1 tabular-nums">
                  <span>Video Bitrate Budget: {videoBitrateKbps.toLocaleString()} kbps</span>
                  <span>Audio: {audioKbps} kbps AAC</span>
                  <span>Safety Margin: 6%</span>
                </div>
              )}

              {isVeryLowBitrate && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#FACC15]/50 bg-[#FACC15]/12 px-3.5 py-2.5 text-xs text-[#854D0E] dark:text-[#FDE047]">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Target size requires a very low bitrate ({videoBitrateKbps} kbps). Keeping Smart Auto
                    or 480p/360p downscaling is strongly recommended for watchable output.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleReduce}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Minimize2 className="h-4 w-4" />
                  {state.isProcessing ? 'Reducing Size…' : `Reduce to ~${targetMB} MB`}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 cursor-pointer whitespace-nowrap"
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
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`Target ${targetMB} MB`}
            />
          )}
        </div>
      )}
    </div>
  );
}
