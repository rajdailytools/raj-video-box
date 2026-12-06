import { Maximize2, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ErrorAlert, MediaResultPanel, ProcessingProgress } from '../components/ProcessingStatus';
import { VideoDropzone } from '../components/VideoDropzone';
import { FfmpegProgressInfo, runFfmpegJob } from '../utils/ffmpegEngine';
import {
  formatBytes,
  getFileExtension,
  probeVideoFile,
  stripExtension,
  VideoProbeInfo,
} from '../utils/videoHelpers';

export interface SocialPreset {
  id: string;
  label: string;
  ratio: string;
  width: number;
  height: number;
  note: string;
}

const YOUTUBE_PRESETS: SocialPreset[] = [
  { id: 'yt-1080', label: 'YouTube Full HD', ratio: '16:9', width: 1920, height: 1080, note: 'Standard landscape upload' },
  { id: 'yt-720', label: 'YouTube HD', ratio: '16:9', width: 1280, height: 720, note: 'Fast upload HD' },
  { id: 'yt-shorts', label: 'YouTube Shorts', ratio: '9:16', width: 1080, height: 1920, note: 'Vertical mobile feed' },
  { id: 'yt-4k', label: 'YouTube 4K UHD', ratio: '16:9', width: 3840, height: 2160, note: 'Ultra HD master' },
];

const INSTAGRAM_PRESETS: SocialPreset[] = [
  { id: 'ig-reels', label: 'Reels & Stories', ratio: '9:16', width: 1080, height: 1920, note: 'Full-screen vertical' },
  { id: 'ig-portrait', label: 'Feed Portrait', ratio: '4:5', width: 1080, height: 1350, note: 'Maximum feed height' },
  { id: 'ig-square', label: 'Feed Square', ratio: '1:1', width: 1080, height: 1080, note: 'Classic grid square' },
  { id: 'ig-landscape', label: 'Feed Landscape', ratio: '1.91:1', width: 1080, height: 566, note: 'Horizontal post' },
];

const TIKTOK_PRESETS: SocialPreset[] = [
  { id: 'tt-fhd', label: 'TikTok Full HD', ratio: '9:16', width: 1080, height: 1920, note: 'Recommended standard' },
  { id: 'tt-hd', label: 'TikTok Compact HD', ratio: '9:16', width: 720, height: 1280, note: 'Faster export & upload' },
];

function SocialVideoResizerBase({
  platformName,
  presets,
}: {
  platformName: string;
  presets: SocialPreset[];
}) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [probe, setProbe] = useState<VideoProbeInfo | null>(null);
  const [presetId, setPresetId] = useState(presets[0].id);
  const [fitMode, setFitMode] = useState<'pad' | 'crop' | 'stretch'>('pad');
  const [padColor, setPadColor] = useState('#100D1B');
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{ url: string; fileName: string; size: number } | null>(null);

  const activePreset = presets.find((p) => p.id === presetId) || presets[0];

  useEffect(() => {
    setPresetId(presets[0].id);
  }, [presets]);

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

  const handleSelect = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (output?.url) URL.revokeObjectURL(output.url);

    setFile(selected);
    setOutput(null);
    setError(null);
    setPreviewUrl(URL.createObjectURL(selected));
    try {
      setProbe(await probeVideoFile(selected));
    } catch {
      setProbe(null);
    }
  };

  const handleReset = () => {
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

  const handleResize = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    if (output?.url) {
      URL.revokeObjectURL(output.url);
      setOutput(null);
    }

    const ext = getFileExtension(file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(file.name)}-${activePreset.id}.mp4`;
    const { width, height } = activePreset;
    const cleanHex = padColor.replace('#', '');

    let vf = '';
    if (fitMode === 'pad') {
      vf = `scale=${width}:${height}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=0x${cleanHex},setsar=1`;
    } else if (fitMode === 'crop') {
      vf = `scale=${width}:${height}:force_original_aspect_ratio=increase:flags=lanczos,crop=${width}:${height},setsar=1`;
    } else {
      vf = `scale=${width}:${height}:flags=lanczos,setsar=1`;
    }

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file }],
        args: [
          '-i',
          inputName,
          '-vf',
          vf,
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
          '-movflags',
          '+faststart',
          outputName,
        ],
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: setProgress,
      });
      setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Resizing failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={handleSelect}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
          label={`Drop a video to resize for ${platformName}`}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Live Aspect Frame Preview */}
            <div className="lg:col-span-5 space-y-3">
              <div
                className="relative mx-auto overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] flex items-center justify-center"
                style={{
                  backgroundColor: fitMode === 'pad' ? padColor : '#100D1B',
                  aspectRatio: `${activePreset.width} / ${activePreset.height}`,
                  maxHeight: '360px',
                }}
              >
                {previewUrl && (
                  <video
                    src={previewUrl}
                    controls
                    playsInline
                    className={`w-full h-full ${
                      fitMode === 'crop'
                        ? 'object-cover'
                        : fitMode === 'stretch'
                          ? 'object-fill'
                          : 'object-contain'
                    }`}
                  />
                )}
              </div>
              <p className="text-center font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                Target Canvas: {activePreset.width} × {activePreset.height} ({activePreset.ratio})
                {probe ? ` · Source: ${probe.width}×${probe.height}` : ''}
              </p>
            </div>

            {/* Presets & Fit Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
                  {platformName} Size Preset
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={isProcessing}
                      onClick={() => setPresetId(preset.id)}
                      className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                        presetId === preset.id
                          ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                          : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] hover:border-[#7C3AED]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                          {preset.label}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                          {preset.ratio}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                        {preset.width} × {preset.height} · {preset.note}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
                  Aspect Ratio Fit Mode
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'pad', label: 'Fit & Pad' },
                      { id: 'crop', label: 'Center Crop' },
                      { id: 'stretch', label: 'Stretch' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      disabled={isProcessing}
                      onClick={() => setFitMode(m.id)}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        fitMode === m.id
                          ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                          : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {fitMode === 'pad' && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-[#171426] dark:text-[#F4F2FA]">
                    Padding Color:
                  </span>
                  {['#000000', '#100D1B', '#1F1B2E', '#FFFFFF'].map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setPadColor(hex)}
                      className={`h-8 w-8 rounded-lg border-2 cursor-pointer ${
                        padColor === hex ? 'border-[#7C3AED] scale-110' : 'border-[#EAE7F2] dark:border-[#2B2542]'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Set padding color ${hex}`}
                    />
                  ))}
                  <input
                    type="color"
                    value={padColor}
                    onChange={(e) => setPadColor(e.target.value)}
                    aria-label="Custom padding color"
                    className="h-8 w-10 rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-transparent cursor-pointer"
                  />
                  <span className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD]">
                    {padColor.toUpperCase()}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleResize}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="h-4 w-4" />
                  {isProcessing
                    ? 'Resizing Video…'
                    : `Resize to ${activePreset.width}×${activePreset.height}`}
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD]">
                Input: {file.name} ({formatBytes(file.size)})
              </p>
            </div>
          </div>

          <ProcessingProgress progress={progress} isProcessing={isProcessing} />
          <ErrorAlert error={error} />

          {output && (
            <MediaResultPanel
              url={output.url}
              fileName={output.fileName}
              outputSize={output.size}
              originalSize={file.size}
              mediaType="video"
              onReset={handleReset}
              extraMeta={`${activePreset.width}×${activePreset.height} (${activePreset.ratio})`}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function YoutubeVideoResizerTool() {
  return <SocialVideoResizerBase platformName="YouTube" presets={YOUTUBE_PRESETS} />;
}

export function InstagramVideoResizerTool() {
  return <SocialVideoResizerBase platformName="Instagram" presets={INSTAGRAM_PRESETS} />;
}

export function TiktokVideoResizerTool() {
  return <SocialVideoResizerBase platformName="TikTok" presets={TIKTOK_PRESETS} />;
}
