import {
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Film,
  Grid,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorAlert } from '../components/ProcessingStatus';
import { VideoDropzone } from '../components/VideoDropzone';
import { triggerDownload } from '../utils/ffmpegEngine';
import {
  ContainerBoxInfo,
  formatBytes,
  formatDuration,
  inspectContainerHeader,
  probeVideoFile,
  stripExtension,
  VideoProbeInfo,
} from '../utils/videoHelpers';

// 17. Video Thumbnail Extractor (Instant Native HTML5 Video + Canvas)
interface CapturedFrame {
  id: string;
  timeSec: number;
  dataUrl: string;
  fileName: string;
  width: number;
  height: number;
}

export function VideoThumbnailExtractorTool() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [quality, setQuality] = useState(0.92);
  const [frames, setFrames] = useState<CapturedFrame[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelect = (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setFrames([]);
    setError(null);
    setCurrentTime(0);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setDuration(0);
    setCurrentTime(0);
    setFrames([]);
    setError(null);
  };

  const extFromMime = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp';

  const captureFromVideo = (vid: HTMLVideoElement, t: number): CapturedFrame => {
    const canvas = document.createElement('canvas');
    canvas.width = vid.videoWidth;
    canvas.height = vid.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is not available in this browser.');
    ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL(format, quality);
    const base = file ? stripExtension(file.name) : 'video';
    return {
      id: `${t}-${Date.now()}-${Math.random()}`,
      timeSec: t,
      dataUrl,
      fileName: `${base}-frame-${t.toFixed(1)}s.${extFromMime}`,
      width: canvas.width,
      height: canvas.height,
    };
  };

  const handleCaptureCurrent = () => {
    const vid = videoRef.current;
    if (!vid || !vid.videoWidth) {
      setError('Wait for the video frame to load before capturing.');
      return;
    }
    try {
      setError(null);
      const frame = captureFromVideo(vid, vid.currentTime);
      setFrames((prev) => [frame, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Frame capture failed.');
    }
  };

  const handleGenerateStoryboard = async () => {
    const vid = videoRef.current;
    if (!vid || !duration) return;
    setBusy(true);
    setError(null);
    vid.pause();

    try {
      const count = 6;
      const captured: CapturedFrame[] = [];
      for (let i = 0; i < count; i++) {
        const target = Math.min(duration - 0.05, (duration / (count + 1)) * (i + 1));
        await new Promise<void>((resolve, reject) => {
          const onSeeked = () => {
            vid.removeEventListener('seeked', onSeeked);
            vid.removeEventListener('error', onError);
            resolve();
          };
          const onError = () => {
            vid.removeEventListener('seeked', onSeeked);
            vid.removeEventListener('error', onError);
            reject(new Error('Could not seek video for storyboard extraction.'));
          };
          vid.addEventListener('seeked', onSeeked);
          vid.addEventListener('error', onError);
          vid.currentTime = Math.max(0, target);
        });
        captured.push(captureFromVideo(vid, target));
      }
      setFrames((prev) => [...captured, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Storyboard generation failed.');
    } finally {
      setBusy(false);
    }
  };

  const seekTo = (t: number) => {
    const clamped = Math.max(0, Math.min(duration, t));
    setCurrentTime(clamped);
    if (videoRef.current) videoRef.current.currentTime = clamped;
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={handleSelect}
          supportedFormats={['MP4', 'WebM', 'MOV', 'OGV']}
          maxFileSizeMB={1024}
          label="Drop a video to extract high-resolution still frames instantly"
        />
      ) : (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
            {previewUrl && (
              <video
                ref={videoRef}
                src={previewUrl}
                controls
                playsInline
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                className="mx-auto max-h-[380px] w-full object-contain"
              />
            )}
          </div>

          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
              <span>Current Timestamp: {formatDuration(currentTime, true)}</span>
              <span>Duration: {formatDuration(duration, true)}</span>
            </div>

            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.05}
              value={currentTime}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="rvb-slider w-full"
              aria-label="Seek video timestamp"
            />

            <div className="flex flex-wrap items-center gap-2">
              {[-1, -0.1, 0.1, 1].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => seekTo(currentTime + delta)}
                  className="rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-1.5 font-mono text-xs font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
                >
                  {delta > 0 ? `+${delta}s` : `${delta}s`}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label htmlFor="thumb-fmt" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                  Image Format
                </label>
                <select
                  id="thumb-fmt"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as typeof format)}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3.5 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
                >
                  <option value="image/png">PNG (Lossless full quality)</option>
                  <option value="image/jpeg">JPEG (Compact thumbnail)</option>
                  <option value="image/webp">WebP (Modern web format)</option>
                </select>
              </div>

              {format !== 'image/png' && (
                <div>
                  <label htmlFor="thumb-q" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                    Image Quality ({Math.round(quality * 100)}%)
                  </label>
                  <input
                    id="thumb-q"
                    type="range"
                    min={0.5}
                    max={1}
                    step={0.02}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="rvb-slider w-full mt-2.5"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={handleCaptureCurrent}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Camera className="h-4 w-4" />
                Capture Current Frame
              </button>
              <button
                type="button"
                disabled={busy || !duration}
                onClick={handleGenerateStoryboard}
                className="inline-flex items-center gap-2 rounded-xl border border-[#7C3AED]/40 bg-[#7C3AED]/8 dark:bg-[#7C3AED]/15 px-4 py-3 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:bg-[#7C3AED]/15 disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Grid className="h-4 w-4" />
                {busy ? 'Extracting 6 Frames…' : 'Auto-Extract 6 Frames'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>
          </div>

          <ErrorAlert error={error} />

          {frames.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#171426] dark:text-[#F4F2FA]">
                Captured Thumbnails ({frames.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {frames.map((frame) => (
                  <div
                    key={frame.id}
                    className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]"
                  >
                    <div className="bg-[#100D1B] aspect-video flex items-center justify-center overflow-hidden">
                      <img
                        src={frame.dataUrl}
                        alt={`Video frame at ${formatDuration(frame.timeSec, true)}`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                        <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                          {formatDuration(frame.timeSec, true)}
                        </p>
                        <p>
                          {frame.width} × {frame.height}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerDownload(frame.dataUrl, frame.fileName)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9] cursor-pointer shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Save
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 22. Video Metadata Viewer
export function VideoMetadataViewerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [probe, setProbe] = useState<VideoProbeInfo | null>(null);
  const [container, setContainer] = useState<ContainerBoxInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedMode, setCopiedMode] = useState<'text' | 'json' | null>(null);

  const handleSelect = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    setFile(selected);
    setError(null);
    setProbe(null);
    setContainer(null);

    try {
      const boxInfo = await inspectContainerHeader(selected);
      setContainer(boxInfo);
    } catch {
      setContainer(null);
    }

    try {
      const mediaInfo = await probeVideoFile(selected);
      setProbe(mediaInfo);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not decode video tracks natively in this browser; binary container header is shown below.'
      );
    }
  };

  const handleReset = () => {
    setFile(null);
    setProbe(null);
    setContainer(null);
    setError(null);
  };

  const buildReportObj = () => ({
    fileName: file?.name,
    fileSizeBytes: file?.size,
    fileSizeFormatted: file ? formatBytes(file.size) : undefined,
    mimeType: file?.type || 'unknown',
    lastModified: file ? new Date(file.lastModified).toISOString() : undefined,
    container: container?.containerType,
    majorBrand: container?.majorBrand,
    compatibleBrands: container?.compatibleBrands,
    topLevelBoxes: container?.topLevelBoxes,
    resolution: probe ? `${probe.width}x${probe.height}` : 'Unavailable in browser decoder',
    resolutionTier: probe?.resolutionTier,
    aspectRatio: probe?.aspectRatioLabel,
    orientation: probe?.orientation,
    durationSeconds: probe ? Number(probe.duration.toFixed(2)) : undefined,
    durationFormatted: probe ? formatDuration(probe.duration, true) : undefined,
    estimatedOverallBitrateKbps: probe?.estimatedBitrateKbps,
  });

  const handleCopy = async (mode: 'text' | 'json') => {
    const data = buildReportObj();
    const content =
      mode === 'json'
        ? JSON.stringify(data, null, 2)
        : Object.entries(data)
            .filter(([, v]) => v !== undefined)
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
            .join('\n');
    await navigator.clipboard.writeText(content);
    setCopiedMode(mode);
    window.setTimeout(() => setCopiedMode(null), 1800);
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={handleSelect}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV', 'OGV', 'AVI']}
          maxFileSizeMB={2048}
          label="Drop any video file to inspect its technical metadata instantly"
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC] shrink-0">
                <Film className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[#171426] dark:text-[#F4F2FA] truncate">{file.name}</p>
                <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  {formatBytes(file.size)} · {container?.containerType || file.type || 'Video File'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('text')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
              >
                {copiedMode === 'text' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedMode === 'text' ? 'Copied Text' : 'Copy Report'}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('json')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
              >
                {copiedMode === 'json' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedMode === 'json' ? 'Copied JSON' : 'Copy JSON'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-3.5 py-2 text-xs font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Inspect Another
              </button>
            </div>
          </div>

          <ErrorAlert error={error} />

          <div className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-[#EAE7F2] dark:divide-[#2B2542]">
                {[
                  ['File Name', file.name],
                  ['File Size', `${formatBytes(file.size)} (${file.size.toLocaleString()} bytes)`],
                  ['MIME Type', file.type || 'Not declared by OS'],
                  ['Container Format', container?.containerType || 'Unknown'],
                  ...(container?.majorBrand ? [['ISO Major Brand (ftyp)', container.majorBrand]] : []),
                  ...(container?.compatibleBrands
                    ? [['Compatible Brands', container.compatibleBrands.join(', ')]]
                    : []),
                  ...(container?.topLevelBoxes
                    ? [['Detected Header Boxes', container.topLevelBoxes.join(' → ')]]
                    : []),
                  ...(probe
                    ? [
                        ['Native Resolution', `${probe.width} × ${probe.height} px (${probe.resolutionTier})`],
                        ['Aspect Ratio', `${probe.aspectRatioLabel} (${probe.aspectRatioDecimal}:1)`],
                        ['Orientation', probe.orientation],
                        ['Duration', `${formatDuration(probe.duration, true)} (${probe.duration.toFixed(2)} sec)`],
                        [
                          'Estimated Avg Bitrate',
                          `${probe.estimatedBitrateKbps.toLocaleString()} kbps (${(probe.estimatedBitrateKbps / 1000).toFixed(2)} Mbps)`,
                        ],
                        ['Pixels per Frame', `${(probe.width * probe.height).toLocaleString()} px (${probe.megapixelsPerFrame} MP)`],
                      ]
                    : []),
                  ['Last Modified', new Date(file.lastModified).toLocaleString()],
                ].map(([label, value]) => (
                  <tr key={label} className="hover:bg-[#FAF9FF] dark:hover:bg-[#141022]/70">
                    <th className="w-48 sm:w-64 px-5 py-3 font-medium text-[#77738A] dark:text-[#A7A2BD]">
                      {label}
                    </th>
                    <td className="px-5 py-3 font-mono text-[#171426] dark:text-[#F4F2FA] break-all tabular-nums">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// 25. Video Resolution Checker
export function VideoResolutionCheckerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [probe, setProbe] = useState<VideoProbeInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSelect = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    setFile(selected);
    setError(null);
    setProbe(null);
    try {
      setProbe(await probeVideoFile(selected));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read video resolution.');
    }
  };

  const handleReset = () => {
    setFile(null);
    setProbe(null);
    setError(null);
  };

  const handleCopy = async () => {
    if (!probe) return;
    const summary = `${probe.fileName} — ${probe.width}x${probe.height} (${probe.resolutionTier}), ${probe.aspectRatioLabel} ${probe.orientation}, ${probe.megapixelsPerFrame} MP/frame, ${formatDuration(probe.duration)}`;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const checks = probe
    ? [
        {
          platform: 'YouTube Landscape (16:9)',
          ready: probe.width >= 1280 && probe.aspectRatioLabel === '16:9',
          detail:
            probe.width >= 1280 && probe.aspectRatioLabel === '16:9'
              ? `Ready (${probe.resolutionTier})`
              : `Source is ${probe.width}×${probe.height} (${probe.aspectRatioLabel})`,
          fixUrl: '/tools/youtube-video-resizer',
        },
        {
          platform: 'Instagram Reels & Stories (9:16)',
          ready: probe.height >= 1280 && probe.aspectRatioLabel === '9:16',
          detail:
            probe.height >= 1280 && probe.aspectRatioLabel === '9:16'
              ? 'Matches 9:16 vertical HD+'
              : `Reframe to 1080×1920 for full-screen Reels`,
          fixUrl: '/tools/instagram-video-resizer',
        },
        {
          platform: 'TikTok Vertical (9:16)',
          ready: probe.height >= 1280 && probe.aspectRatioLabel === '9:16',
          detail:
            probe.height >= 1280 && probe.aspectRatioLabel === '9:16'
              ? 'Matches vertical TikTok feed'
              : `Reframe to 1080×1920 for TikTok`,
          fixUrl: '/tools/tiktok-video-resizer',
        },
        {
          platform: '4K Ultra HD Master',
          ready: Math.max(probe.width, probe.height) >= 3840,
          detail:
            Math.max(probe.width, probe.height) >= 3840
              ? 'True 4K UHD pixel count'
              : `Below 4K (${probe.width}×${probe.height})`,
          fixUrl: null,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={handleSelect}
          supportedFormats={['MP4', 'WebM', 'MOV', 'OGV']}
          maxFileSizeMB={2048}
          label="Drop any video to check its exact pixel resolution and HD/4K tier"
        />
      ) : (
        <div className="space-y-6">
          <ErrorAlert error={error} />

          {probe && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Native Dimensions', value: `${probe.width} × ${probe.height}` },
                  { label: 'Quality Tier', value: probe.resolutionTier },
                  { label: 'Aspect & Orientation', value: `${probe.aspectRatioLabel} · ${probe.orientation}` },
                  { label: 'Frame Pixel Count', value: `${probe.megapixelsPerFrame} MP` },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4"
                  >
                    <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD]">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-mono text-lg font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#EAE7F2] dark:border-[#2B2542] flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                    Platform Readiness Check
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] px-3 py-1.5 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Summary'}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] px-3 py-1.5 text-xs font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>
                <div className="divide-y divide-[#EAE7F2] dark:divide-[#2B2542]">
                  {checks.map((item) => (
                    <div
                      key={item.platform}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        {item.ready ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[#F43F5E] shrink-0" />
                        )}
                        <span className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                          {item.platform}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 pl-6 sm:pl-0">
                        <span className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD]">
                          {item.detail}
                        </span>
                        {!item.ready && item.fixUrl && (
                          <Link
                            to={item.fixUrl}
                            className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap"
                          >
                            Resize now →
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
