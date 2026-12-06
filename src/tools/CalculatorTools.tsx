import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatDuration, formatSmpteTimecode, gcd, getAspectRatioLabel, makeEven } from '../utils/videoHelpers';

function useCopyText() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return { copied, copy };
}

// 4. Video Bitrate Calculator
export function VideoBitrateCalculatorTool() {
  const [targetSize, setTargetSize] = useState(100);
  const [unit, setUnit] = useState<'MB' | 'GB'>('MB');
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [audioKbps, setAudioKbps] = useState(128);
  const [overheadPct, setOverheadPct] = useState(2);
  const [resPreset, setResPreset] = useState('1920x1080');
  const [fps, setFps] = useState(30);
  const { copied, copy } = useCopyText();

  const totalSec = Math.max(1, hours * 3600 + minutes * 60 + seconds);
  const totalBytes = targetSize * (unit === 'GB' ? 1024 * 1024 * 1024 : 1024 * 1024);
  const usableBytes = totalBytes * (1 - overheadPct / 100);
  const totalKbps = (usableBytes * 8) / totalSec / 1000;
  const videoKbps = Math.max(0, Math.round(totalKbps - audioKbps));
  const videoMbps = videoKbps / 1000;

  const [w, h] = resPreset.split('x').map(Number);
  const bpp = w && h && fps ? (videoKbps * 1000) / (w * h * fps) : 0;

  const qualityNote =
    bpp >= 0.12
      ? 'High Clarity (great for fast motion & detail)'
      : bpp >= 0.07
        ? 'Balanced Web Quality (crisp H.264 standard)'
        : bpp >= 0.04
          ? 'Compact (best for low-motion screen/talking-head)'
          : 'Very Tight (consider lowering resolution or raising target size)';

  const ffmpegCmd = `ffmpeg -i input.mp4 -c:v libx264 -b:v ${videoKbps}k -maxrate ${Math.round(videoKbps * 1.15)}k -bufsize ${videoKbps * 2}k -c:a aac -b:a ${audioKbps}k -movflags +faststart output.mp4`;

  const reset = () => {
    setTargetSize(100);
    setUnit('MB');
    setHours(0);
    setMinutes(5);
    setSeconds(0);
    setAudioKbps(128);
    setOverheadPct(2);
    setResPreset('1920x1080');
    setFps(30);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label htmlFor="br-size" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Target File Size
              </label>
              <input
                id="br-size"
                type="number"
                min={1}
                value={targetSize}
                onChange={(e) => setTargetSize(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
            <div>
              <label htmlFor="br-unit" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Unit
              </label>
              <select
                id="br-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'MB' | 'GB')}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="MB">MB</option>
                <option value="GB">GB</option>
              </select>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
              Video Duration (Hours : Minutes : Seconds)
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Hours', val: hours, set: setHours },
                { label: 'Minutes', val: minutes, set: setMinutes },
                { label: 'Seconds', val: seconds, set: setSeconds },
              ].map((f) => (
                <div key={f.label}>
                  <input
                    type="number"
                    min={0}
                    max={f.label === 'Hours' ? 99 : 59}
                    value={f.val}
                    aria-label={f.label}
                    onChange={(e) => f.set(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                  <span className="mt-1 block text-[11px] text-[#77738A] dark:text-[#A7A2BD]">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="br-audio" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Audio Bitrate (kbps)
              </label>
              <select
                id="br-audio"
                value={audioKbps}
                onChange={(e) => setAudioKbps(Number(e.target.value))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value={0}>0 kbps (Silent)</option>
                <option value={64}>64 kbps</option>
                <option value={96}>96 kbps</option>
                <option value={128}>128 kbps</option>
                <option value={192}>192 kbps</option>
                <option value={320}>320 kbps</option>
              </select>
            </div>
            <div>
              <label htmlFor="br-ov" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Container Overhead (%)
              </label>
              <input
                id="br-ov"
                type="number"
                min={0}
                max={10}
                step={0.5}
                value={overheadPct}
                onChange={(e) => setOverheadPct(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="br-res" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Resolution (for BPP)
              </label>
              <select
                id="br-res"
                value={resPreset}
                onChange={(e) => setResPreset(e.target.value)}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="854x480">480p (854×480)</option>
                <option value="1280x720">720p (1280×720)</option>
                <option value="1920x1080">1080p (1920×1080)</option>
                <option value="2560x1440">1440p (2560×1440)</option>
                <option value="3840x2160">4K UHD (3840×2160)</option>
              </select>
            </div>
            <div>
              <label htmlFor="br-fps" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Frame Rate (FPS)
              </label>
              <select
                id="br-fps"
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                {[24, 25, 30, 50, 60].map((v) => (
                  <option key={v} value={v}>
                    {v} fps
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#7C3AED]/[0.07] via-transparent to-[#F43F5E]/[0.05] p-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD]">
                Recommended Video Bitrate
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                {videoKbps.toLocaleString()} <span className="text-base font-semibold text-[#7C3AED] dark:text-[#C084FC]">kbps</span>
              </p>
              <p className="font-mono text-sm text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                {videoMbps.toFixed(2)} Mbps · Total Stream: {Math.round(totalKbps).toLocaleString()} kbps
              </p>
            </div>

            <div className="pt-3 border-t border-[#EAE7F2] dark:border-[#2B2542] space-y-1">
              <p className="font-mono text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                Bits Per Pixel (BPP): {bpp.toFixed(3)}
              </p>
              <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">{qualityNote}</p>
            </div>

            <div className="pt-3 border-t border-[#EAE7F2] dark:border-[#2B2542] space-y-2">
              <p className="text-xs font-semibold text-[#171426] dark:text-[#F4F2FA]">
                Ready-to-Use FFmpeg Command
              </p>
              <pre className="overflow-x-auto rounded-xl bg-[#100D1B] p-3.5 font-mono text-xs text-[#E4DFFF] leading-relaxed">
                {ffmpegCmd}
              </pre>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  copy(
                    `Target: ${targetSize} ${unit} | Duration: ${formatDuration(totalSec)} | Video Bitrate: ${videoKbps} kbps (${videoMbps.toFixed(2)} Mbps) | Audio: ${audioKbps} kbps | BPP: ${bpp.toFixed(3)}\n${ffmpegCmd}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied Result' : 'Copy Result & Command'}
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-2.5 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 21. Video Aspect Ratio Calculator
export function VideoAspectRatioCalculatorTool() {
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [scaleWidth, setScaleWidth] = useState(1280);
  const { copied, copy } = useCopyText();

  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const divisor = gcd(safeW, safeH);
  const exactW = Math.round(safeW / divisor);
  const exactH = Math.round(safeH / divisor);
  const decimalRatio = safeW / safeH;
  const friendlyLabel = getAspectRatioLabel(safeW, safeH);

  const scaledHeightExact = scaleWidth / decimalRatio;
  const scaledHeightRounded = Math.max(1, Math.round(scaledHeightExact));
  const codecSafeW = makeEven(scaleWidth);
  const codecSafeH = makeEven(scaledHeightRounded);

  const presets = [
    { label: 'Full HD 16:9', w: 1920, h: 1080 },
    { label: 'Reels / TikTok 9:16', w: 1080, h: 1920 },
    { label: 'Instagram 4:5', w: 1080, h: 1350 },
    { label: 'Square 1:1', w: 1080, h: 1080 },
    { label: 'Ultrawide 21:9', w: 2560, h: 1080 },
    { label: 'Cinema 2.39:1', w: 3840, h: 1606 },
  ];

  const handleReset = () => {
    setWidth(1920);
    setHeight(1080);
    setScaleWidth(1280);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setWidth(p.w);
              setHeight(p.h);
              setScaleWidth(Math.min(1280, p.w));
            }}
            className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="ar-w" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Source Width (px)
              </label>
              <input
                id="ar-w"
                type="number"
                min={1}
                value={width}
                onChange={(e) => setWidth(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
            <div>
              <label htmlFor="ar-h" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Source Height (px)
              </label>
              <input
                id="ar-h"
                type="number"
                min={1}
                value={height}
                onChange={(e) => setHeight(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
              Proportional Resolution Scaler
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="ar-sw" className="block text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-1">
                  New Width (px)
                </label>
                <input
                  id="ar-sw"
                  type="number"
                  min={2}
                  value={scaleWidth}
                  onChange={(e) => setScaleWidth(Math.max(2, Number(e.target.value) || 2))}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
              <div>
                <label htmlFor="ar-sh" className="block text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-1">
                  Matching Height (px)
                </label>
                <input
                  id="ar-sh"
                  type="number"
                  min={2}
                  value={scaledHeightRounded}
                  onChange={(e) => {
                    const nh = Math.max(2, Number(e.target.value) || 2);
                    setScaleWidth(Math.max(2, Math.round(nh * decimalRatio)));
                  }}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
            </div>
            <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
              Codec-Safe Even Size (H.264/HEVC):{' '}
              <span className="font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                {codecSafeW} × {codecSafeH} px
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() =>
                copy(
                  `Source: ${safeW}x${safeH} | Aspect Ratio: ${friendlyLabel} (${exactW}:${exactH}, ${decimalRatio.toFixed(3)}:1) | Scaled: ${codecSafeW}x${codecSafeH}`
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied Dimensions' : 'Copy Result'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-2.5 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Simplified Ratio</p>
              <p className="font-mono text-2xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                {friendlyLabel}
              </p>
              <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                Exact GCD: {exactW}:{exactH}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Decimal Ratio</p>
              <p className="font-mono text-2xl font-extrabold text-[#7C3AED] dark:text-[#C084FC] tabular-nums">
                {decimalRatio.toFixed(2)}:1
              </p>
              <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">
                {safeW > safeH ? 'Landscape' : safeH > safeW ? 'Portrait' : 'Square'}
              </p>
            </div>
          </div>

          <div className="flex h-52 items-center justify-center rounded-xl bg-[#100D1B] p-5">
            <div
              className="flex flex-col items-center justify-center rounded-lg border-2 border-[#A855F7] bg-gradient-to-br from-[#7C3AED]/30 to-[#F43F5E]/25 text-white font-mono text-xs tabular-nums transition-all duration-200"
              style={{
                aspectRatio: `${safeW} / ${safeH}`,
                height: decimalRatio >= 1 ? 'auto' : '100%',
                width: decimalRatio >= 1 ? '100%' : 'auto',
                maxHeight: '100%',
                maxWidth: '100%',
              }}
            >
              <span className="font-bold">{friendlyLabel}</span>
              <span className="opacity-80">
                {safeW} × {safeH}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 23. Video Duration Calculator
interface DurationRow {
  id: string;
  label: string;
  op: 'add' | 'sub';
  h: number;
  m: number;
  s: number;
}

const DEFAULT_ROWS: DurationRow[] = [
  { id: '1', label: 'Intro & Hook', op: 'add', h: 0, m: 2, s: 15 },
  { id: '2', label: 'Main Walkthrough', op: 'add', h: 0, m: 12, s: 40 },
  { id: '3', label: 'Outro & Summary', op: 'add', h: 0, m: 1, s: 35 },
];

export function VideoDurationCalculatorTool() {
  const [rows, setRows] = useState<DurationRow[]>(DEFAULT_ROWS);
  const [fps, setFps] = useState(30);
  const { copied, copy } = useCopyText();

  const totalSeconds = Math.max(
    0,
    rows.reduce((acc, r) => {
      const sec = r.h * 3600 + r.m * 60 + r.s;
      return r.op === 'add' ? acc + sec : acc - sec;
    }, 0)
  );

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: String(Date.now()), label: `Clip ${prev.length + 1}`, op: 'add', h: 0, m: 3, s: 0 },
    ]);
  };

  const updateRow = (id: string, patch: Partial<DurationRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const speeds = [0.75, 1.25, 1.5, 1.75, 2];

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-12 gap-2.5 items-center rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-3"
          >
            <div className="col-span-3 sm:col-span-2">
              <select
                value={row.op}
                aria-label="Operation"
                onChange={(e) => updateRow(row.id, { op: e.target.value as 'add' | 'sub' })}
                className="w-full rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-2.5 py-2 font-mono text-xs font-bold text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="add">+ Add</option>
                <option value="sub">− Sub</option>
              </select>
            </div>
            <div className="col-span-9 sm:col-span-4">
              <input
                type="text"
                value={row.label}
                aria-label="Clip label"
                onChange={(e) => updateRow(row.id, { label: e.target.value })}
                className="w-full rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-2 text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
            <div className="col-span-10 sm:col-span-5 grid grid-cols-3 gap-2">
              {(['h', 'm', 's'] as const).map((field) => (
                <div key={field} className="relative">
                  <input
                    type="number"
                    min={0}
                    max={field === 'h' ? 99 : 59}
                    value={row[field]}
                    aria-label={field === 'h' ? 'Hours' : field === 'm' ? 'Minutes' : 'Seconds'}
                    onChange={(e) => updateRow(row.id, { [field]: Math.max(0, Number(e.target.value) || 0) })}
                    className="w-full rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] pl-2.5 pr-6 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[10px] text-[#77738A]">
                    {field}
                  </span>
                </div>
              ))}
            </div>
            <div className="col-span-2 sm:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                disabled={rows.length <= 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#F43F5E] hover:bg-[#F43F5E]/10 disabled:opacity-30 cursor-pointer"
                aria-label="Remove row"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Clip Row
          </button>
          <button
            type="button"
            onClick={() => setRows(DEFAULT_ROWS)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-2.5 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="dur-fps" className="font-medium text-[#77738A] dark:text-[#A7A2BD]">
            Frame Rate:
          </label>
          <select
            id="dur-fps"
            value={fps}
            onChange={(e) => setFps(Number(e.target.value))}
            className="rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-2.5 py-1.5 font-mono text-xs text-[#171426] dark:text-[#F4F2FA]"
          >
            {[24, 25, 30, 60].map((v) => (
              <option key={v} value={v}>
                {v} fps
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/[0.06] dark:bg-[#7C3AED]/15 p-5">
          <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD]">Total Runtime (HH:MM:SS)</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
            {formatDuration(totalSeconds)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5">
          <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD]">Total Seconds / Minutes</p>
          <p className="mt-1 font-mono text-xl font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
            {totalSeconds.toLocaleString()} sec
          </p>
          <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
            {(totalSeconds / 60).toFixed(2)} minutes
          </p>
        </div>
        <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5">
          <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD]">Total Frames @ {fps} FPS</p>
          <p className="mt-1 font-mono text-xl font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
            {Math.round(totalSeconds * fps).toLocaleString()}
          </p>
          <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
            SMPTE: {formatSmpteTimecode(totalSeconds, fps)}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#EAE7F2] dark:border-[#2B2542] flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
            Watch Time at Different Playback Speeds
          </h3>
          <button
            type="button"
            onClick={() =>
              copy(
                `Total Runtime: ${formatDuration(totalSeconds)} (${totalSeconds}s, ${Math.round(totalSeconds * fps)} frames @ ${fps}fps)\nAt 1.25x: ${formatDuration(totalSeconds / 1.25)}\nAt 1.5x: ${formatDuration(totalSeconds / 1.5)}\nAt 2x: ${formatDuration(totalSeconds / 2)}`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] px-3 py-1.5 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE7F2] dark:divide-[#2B2542]">
          {speeds.map((sp) => {
            const adj = totalSeconds / sp;
            const saved = totalSeconds - adj;
            return (
              <div key={sp} className="p-4 text-center">
                <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC]">{sp}× Speed</p>
                <p className="mt-1 font-mono text-base font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                  {formatDuration(adj)}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  {saved >= 0 ? `Saves ${formatDuration(saved)}` : `+${formatDuration(Math.abs(saved))}`}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 24. Video Frame Rate Calculator
const FPS_OPTIONS = [
  { label: '23.976 fps (NTSC Film)', value: 24000 / 1001 },
  { label: '24 fps (Cinema)', value: 24 },
  { label: '25 fps (PAL)', value: 25 },
  { label: '29.97 fps (NTSC Video)', value: 30000 / 1001 },
  { label: '30 fps (Standard Web)', value: 30 },
  { label: '50 fps (PAL Smooth)', value: 50 },
  { label: '59.94 fps (NTSC Smooth)', value: 60000 / 1001 },
  { label: '60 fps (High Motion)', value: 60 },
  { label: '120 fps (Slow-Mo Capture)', value: 120 },
  { label: '240 fps (Super Slow-Mo)', value: 240 },
];

export function VideoFrameRateCalculatorTool() {
  const [tab, setTab] = useState<'frames-to-time' | 'time-to-frames' | 'slowmo'>('frames-to-time');
  const [fps, setFps] = useState(24);
  const [frameCount, setFrameCount] = useState(720);
  const [durationSec, setDurationSec] = useState(30);
  const [shootFps, setShootFps] = useState(120);
  const [timelineFps, setTimelineFps] = useState(24);
  const [recordedSec, setRecordedSec] = useState(8);
  const { copied, copy } = useCopyText();

  const secondsFromFrames = frameCount / fps;
  const framesFromSeconds = Math.round(durationSec * fps);

  const slowFactor = shootFps / timelineFps;
  const speedPct = (timelineFps / shootFps) * 100;
  const finalSlowSec = recordedSec * slowFactor;
  const totalCapturedFrames = Math.round(recordedSec * shootFps);

  const copyCurrentResult = () => {
    if (tab === 'frames-to-time') {
      copy(`${frameCount} frames @ ${fps.toFixed(3)} fps = ${secondsFromFrames.toFixed(2)}s (SMPTE ${formatSmpteTimecode(secondsFromFrames, fps)})`);
    } else if (tab === 'time-to-frames') {
      copy(`${durationSec}s @ ${fps.toFixed(3)} fps = ${framesFromSeconds} frames (SMPTE ${formatSmpteTimecode(durationSec, fps)})`);
    } else {
      copy(`Shot ${recordedSec}s @ ${shootFps}fps on ${timelineFps}fps timeline = ${speedPct.toFixed(1)}% speed (${slowFactor.toFixed(2)}x slower), final runtime ${formatDuration(finalSlowSec, true)} (${totalCapturedFrames} frames)`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-[#FAF9FF] dark:bg-[#141022] border border-[#EAE7F2] dark:border-[#2B2542]">
        {[
          { id: 'frames-to-time', label: 'Frames → Timecode' },
          { id: 'time-to-frames', label: 'Duration → Frames' },
          { id: 'slowmo', label: 'Slow-Motion Planner' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`flex-1 min-w-[140px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? 'bg-white dark:bg-[#181428] text-[#7C3AED] dark:text-[#C084FC] shadow-sm'
                : 'text-[#77738A] dark:text-[#A7A2BD] hover:text-[#171426] dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab !== 'slowmo' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <div>
              <label htmlFor="fps-sel" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Frame Rate (FPS)
              </label>
              <select
                id="fps-sel"
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                {FPS_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {tab === 'frames-to-time' ? (
              <div>
                <label htmlFor="fps-fc" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                  Total Frame Count
                </label>
                <input
                  id="fps-fc"
                  type="number"
                  min={0}
                  value={frameCount}
                  onChange={(e) => setFrameCount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
            ) : (
              <div>
                <label htmlFor="fps-dur" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                  Duration (seconds)
                </label>
                <input
                  id="fps-dur"
                  type="number"
                  min={0}
                  step={0.1}
                  value={durationSec}
                  onChange={(e) => setDurationSec(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/[0.06] dark:bg-[#7C3AED]/15 p-6 space-y-4">
            {tab === 'frames-to-time' ? (
              <>
                <div>
                  <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">SMPTE Timecode (HH:MM:SS:FF)</p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                    {formatSmpteTimecode(secondsFromFrames, fps)}
                  </p>
                </div>
                <p className="font-mono text-sm text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  Exact Duration: {secondsFromFrames.toFixed(3)} sec · Frame Duration: {(1000 / fps).toFixed(2)} ms
                </p>
              </>
            ) : (
              <>
                <div>
                  <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Total Frames</p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                    {framesFromSeconds.toLocaleString()} <span className="text-base font-semibold text-[#7C3AED] dark:text-[#C084FC]">frames</span>
                  </p>
                </div>
                <p className="font-mono text-sm text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  SMPTE Timecode: {formatSmpteTimecode(durationSec, fps)} · {(1000 / fps).toFixed(2)} ms/frame
                </p>
              </>
            )}
            <button
              type="button"
              onClick={copyCurrentResult}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy Result'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <div>
              <label htmlFor="sm-shoot" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Camera Shooting Frame Rate
              </label>
              <select
                id="sm-shoot"
                value={shootFps}
                onChange={(e) => setShootFps(Number(e.target.value))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                {[30, 50, 60, 100, 120, 240].map((v) => (
                  <option key={v} value={v}>
                    {v} fps
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sm-tl" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Editing Timeline Frame Rate
              </label>
              <select
                id="sm-tl"
                value={timelineFps}
                onChange={(e) => setTimelineFps(Number(e.target.value))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                {[24, 25, 30, 60].map((v) => (
                  <option key={v} value={v}>
                    {v} fps
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sm-rec" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Recorded Real-Time Clip Length (sec)
              </label>
              <input
                id="sm-rec"
                type="number"
                min={0.5}
                step={0.5}
                value={recordedSec}
                onChange={(e) => setRecordedSec(Math.max(0.5, Number(e.target.value) || 0.5))}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/[0.06] dark:bg-[#7C3AED]/15 p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">NLE Speed Setting</p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-[#7C3AED] dark:text-[#C084FC] tabular-nums">
                  {speedPct.toFixed(1)}%
                </p>
                <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  {slowFactor.toFixed(2)}× slower
                </p>
              </div>
              <div>
                <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Final Slowed Runtime</p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                  {formatDuration(finalSlowSec, true)}
                </p>
                <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                  {totalCapturedFrames.toLocaleString()} total frames
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={copyCurrentResult}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied Plan' : 'Copy Slow-Mo Plan'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
