import { Check, Copy, Download, FileText, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { triggerDownload } from '../utils/ffmpegEngine';
import { formatBytes, formatDuration, probeVideoFile, VideoProbeInfo } from '../utils/videoHelpers';

function downloadText(content: string, fileName: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, fileName);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// 1. Video File Organizer
export function VideoFileOrganizerTool() {
  const [items, setItems] = useState<VideoProbeInfo[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'size' | 'duration' | 'pixels'>('size');
  const [prefix, setPrefix] = useState('clip');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setLoading(true);
    const probed: VideoProbeInfo[] = [];
    for (const file of files) {
      try {
        probed.push(await probeVideoFile(file));
      } catch {
        probed.push({
          fileName: file.name,
          fileSize: file.size,
          mimeType: file.type || 'video/unknown',
          lastModified: file.lastModified,
          width: 0,
          height: 0,
          duration: 0,
          aspectRatioLabel: 'Unknown',
          aspectRatioDecimal: 0,
          orientation: 'Square',
          resolutionTier: 'Metadata unavailable',
          estimatedBitrateKbps: 0,
          megapixelsPerFrame: 0,
        });
      }
    }
    setItems((prev) => [...prev, ...probed]);
    setLoading(false);
    e.target.value = '';
  };

  const sorted = useMemo(() => {
    return [...items].sort((a, b) => {
      if (sortBy === 'name') return a.fileName.localeCompare(b.fileName);
      if (sortBy === 'duration') return b.duration - a.duration;
      if (sortBy === 'pixels') return b.width * b.height - a.width * a.height;
      return b.fileSize - a.fileSize;
    });
  }, [items, sortBy]);

  const totalSize = useMemo(() => items.reduce((sum, x) => sum + x.fileSize, 0), [items]);
  const totalDuration = useMemo(() => items.reduce((sum, x) => sum + x.duration, 0), [items]);

  const exportCsv = () => {
    const rows = [
      'Original Name,Suggested Name,Size Bytes,Duration Sec,Width,Height,Ratio,Tier',
      ...sorted.map((item, idx) => {
        const ext = item.fileName.split('.').pop() || 'mp4';
        const suggested = `${prefix.trim() || 'clip'}_${String(idx + 1).padStart(2, '0')}_${item.width}x${item.height}.${ext}`;
        return `"${item.fileName.replace(/"/g, '""')}","${suggested}",${item.fileSize},${item.duration.toFixed(2)},${item.width},${item.height},"${item.aspectRatioLabel}","${item.resolutionTier}"`;
      }),
    ];
    downloadText(rows.join('\n'), 'rajvideobox-library-manifest.csv', 'text/csv;charset=utf-8');
  };

  const exportJson = () => {
    downloadText(JSON.stringify(sorted, null, 2), 'rajvideobox-library-manifest.json', 'application/json');
  };

  const copyRenamePlan = () => {
    const lines = sorted.map((item, idx) => {
      const ext = item.fileName.split('.').pop() || 'mp4';
      return `${item.fileName}  ->  ${prefix.trim() || 'clip'}_${String(idx + 1).padStart(2, '0')}_${item.width}x${item.height}.${ext}`;
    });
    navigator.clipboard?.writeText(lines.join('\n'));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C7D2FE] dark:border-[#243B5E] bg-[#F1F7FC] dark:bg-[#0B1638] px-6 py-10 text-center cursor-pointer hover:border-[#9333EA] transition-colors">
        <input type="file" multiple accept="video/*" onChange={handleFiles} className="hidden" />
        <Upload className="h-8 w-8 text-[#9333EA] dark:text-[#06B6D4] mb-3" />
        <span className="text-base font-bold text-[#101B3D] dark:text-white">
          {loading ? 'Reading local video metadata…' : 'Select multiple local video files to organize'}
        </span>
        <span className="text-xs text-[#5B688A] dark:text-[#9AB0D1] mt-1">
          User-owned local files only · 100% browser-side inspection · No server uploads
        </span>
      </label>

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-mono tabular-nums text-[#101B3D] dark:text-white">
              {items.length} videos · {formatBytes(totalSize)} · {formatDuration(totalDuration)} total
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                placeholder="Prefix"
                aria-label="Filename prefix"
                className="w-28 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-white dark:bg-[#071A2D] px-3 py-2 text-xs text-[#101B3D] dark:text-white"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-white dark:bg-[#071A2D] px-3 py-2 text-xs text-[#101B3D] dark:text-white"
              >
                <option value="size">Sort by Size</option>
                <option value="duration">Sort by Duration</option>
                <option value="pixels">Sort by Resolution</option>
                <option value="name">Sort by Name</option>
              </select>
              <button type="button" onClick={copyRenamePlan} className="inline-flex items-center gap-1.5 rounded-xl bg-[#9333EA] px-3 py-2 text-xs font-semibold text-white cursor-pointer">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Names'}
              </button>
              <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
                <Download className="h-3.5 w-3.5" /> CSV
              </button>
              <button type="button" onClick={exportJson} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
                <Download className="h-3.5 w-3.5" /> JSON
              </button>
              <button type="button" onClick={() => setItems([])} className="inline-flex items-center gap-1 rounded-xl border border-[#F43F5E]/40 px-3 py-2 text-xs font-semibold text-[#E11D48] dark:text-[#FDA4AF] cursor-pointer">
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F1F7FC] dark:bg-[#071A2D] text-[#5B688A] dark:text-[#9AB0D1]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Original File</th>
                  <th className="px-4 py-3 font-semibold">Suggested Name</th>
                  <th className="px-4 py-3 font-semibold">Resolution</th>
                  <th className="px-4 py-3 font-semibold">Duration</th>
                  <th className="px-4 py-3 font-semibold">Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEF7] dark:divide-[#1E3456] font-mono tabular-nums text-[#101B3D] dark:text-white">
                {sorted.map((item, idx) => {
                  const ext = item.fileName.split('.').pop() || 'mp4';
                  const suggested = `${prefix.trim() || 'clip'}_${String(idx + 1).padStart(2, '0')}_${item.width}x${item.height}.${ext}`;
                  return (
                    <tr key={`${item.fileName}-${idx}`}>
                      <td className="px-4 py-3 font-sans max-w-[200px] truncate">{item.fileName}</td>
                      <td className="px-4 py-3 text-[#7C3AED] dark:text-[#22D3EE]">{suggested}</td>
                      <td className="px-4 py-3">{item.width ? `${item.width}×${item.height}` : '—'}</td>
                      <td className="px-4 py-3">{formatDuration(item.duration)}</td>
                      <td className="px-4 py-3">{formatBytes(item.fileSize)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// 2. Video Compression Estimator
export function VideoCompressionEstimatorTool() {
  const [sizeMB, setSizeMB] = useState(250);
  const [durationSec, setDurationSec] = useState(180);
  const [tier, setTier] = useState<'archive' | 'high' | 'balanced' | 'compact'>('balanced');

  const tiers = {
    archive: { label: 'Archive (CRF 18)', factor: 0.65 },
    high: { label: 'High Quality (CRF 23)', factor: 0.38 },
    balanced: { label: 'Balanced Web (CRF 28)', factor: 0.22 },
    compact: { label: 'Small Share (CRF 32)', factor: 0.12 },
  };

  const codecs = [
    { name: 'H.264 (MP4)', ratio: 1.0, note: 'Widest device compatibility' },
    { name: 'H.265 / HEVC', ratio: 0.62, note: '~38% smaller than H.264' },
    { name: 'VP9 (WebM)', ratio: 0.68, note: 'Great for web streaming' },
    { name: 'AV1 (WebM/MP4)', ratio: 0.48, note: 'Best compression efficiency' },
  ];

  const baseMB = Math.max(0.5, sizeMB * tiers[tier].factor);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Original Size (MB)</span>
          <input
            type="number"
            min={1}
            value={sizeMB}
            onChange={(e) => setSizeMB(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 font-mono text-sm text-[#101B3D] dark:text-white"
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Duration (Seconds)</span>
          <input
            type="number"
            min={1}
            value={durationSec}
            onChange={(e) => setDurationSec(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 font-mono text-sm text-[#101B3D] dark:text-white"
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Quality Target</span>
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as typeof tier)}
            className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white"
          >
            {Object.entries(tiers).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {codecs.map((codec) => {
          const estMB = Math.max(0.2, baseMB * codec.ratio);
          const estKbps = Math.round((estMB * 1024 * 8) / Math.max(1, durationSec));
          const savedPct = Math.max(0, Math.round(((sizeMB - estMB) / sizeMB) * 100));
          return (
            <div key={codec.name} className="rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-5 space-y-2">
              <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#22D3EE]">{codec.name}</p>
              <p className="font-mono text-2xl font-extrabold text-[#101B3D] dark:text-white tabular-nums">
                ~{estMB.toFixed(1)} MB
              </p>
              <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
                ~{savedPct}% smaller · {estKbps} kbps
              </p>
              <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">{codec.note}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6EEF7] dark:border-[#1E3456]">
        <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">
          Estimates assume standard motion complexity. Ready to shrink your video locally?
        </p>
        <Link
          to="/tools/video-compressor"
          className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Open Video Compressor →
        </Link>
      </div>
    </div>
  );
}

// 3. Video Thumbnail Maker (Real HTML5 Canvas Designer)
export function VideoThumbnailMakerTool() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preset, setPreset] = useState<'yt' | 'vertical' | 'square'>('yt');
  const [headline, setHeadline] = useState('5 PRO VIDEO\nEDITING TIPS');
  const [subtitle, setSubtitle] = useState('Fast Browser Workflow · 4K Ready');
  const [badge, setBadge] = useState('NEW GUIDE');
  const [accent, setAccent] = useState('#9333EA');
  const [bgImg, setBgImg] = useState<HTMLImageElement | null>(null);
  const [scrim, setScrim] = useState(48);

  const dims = preset === 'yt' ? { w: 1280, h: 720 } : preset === 'vertical' ? { w: 1080, h: 1920 } : { w: 1080, h: 1080 };

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setBgImg(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = dims.w;
    canvas.height = dims.h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, dims.w, dims.h);
    grad.addColorStop(0, '#071A2D');
    grad.addColorStop(0.55, '#1D1154');
    grad.addColorStop(1, accent);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dims.w, dims.h);

    // Optional uploaded image cover-fit
    if (bgImg) {
      const scale = Math.max(dims.w / bgImg.width, dims.h / bgImg.height);
      const sw = bgImg.width * scale;
      const sh = bgImg.height * scale;
      ctx.drawImage(bgImg, (dims.w - sw) / 2, (dims.h - sh) / 2, sw, sh);
    }

    // Readability scrim
    const scrimGrad = ctx.createLinearGradient(0, 0, dims.w * 0.9, dims.h);
    scrimGrad.addColorStop(0, `rgba(7,26,45,${Math.min(0.92, scrim / 100 + 0.15)})`);
    scrimGrad.addColorStop(1, `rgba(7,26,45,${Math.max(0.1, scrim / 100 - 0.15)})`);
    ctx.fillStyle = scrimGrad;
    ctx.fillRect(0, 0, dims.w, dims.h);

    // Glowing decorative orb
    const orb = ctx.createRadialGradient(dims.w * 0.85, dims.h * 0.18, 10, dims.w * 0.85, dims.h * 0.18, dims.w * 0.42);
    orb.addColorStop(0, 'rgba(6,182,212,0.45)');
    orb.addColorStop(1, 'rgba(6,182,212,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, dims.w, dims.h);

    const pad = Math.round(dims.w * 0.065);
    const fontScale = preset === 'vertical' ? 0.095 : 0.085;

    // Corner badge
    if (badge.trim()) {
      ctx.font = `800 ${Math.round(dims.w * 0.028)}px "Plus Jakarta Sans", sans-serif`;
      const tw = ctx.measureText(badge.trim()).width;
      const bx = pad;
      const by = Math.round(dims.h * (preset === 'vertical' ? 0.25 : 0.16));
      const bh = Math.round(dims.w * 0.055);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw + 44, bh, 14);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(badge.trim(), bx + 22, by + bh * 0.68);
    }

    // Headline lines
    const lines = headline.split('\n').slice(0, 4);
    const fontSize = Math.round(dims.w * fontScale);
    ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'top';
    let y = Math.round(dims.h * (preset === 'vertical' ? 0.34 : 0.30));
    for (const line of lines) {
      ctx.fillStyle = 'rgba(0,0,0,0.48)';
      ctx.fillText(line, pad + 5, y + 6);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(line, pad, y);
      y += Math.round(fontSize * 1.12);
    }

    if (subtitle.trim()) {
      ctx.font = `600 ${Math.round(dims.w * 0.032)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = '#E0F2FE';
      ctx.fillText(subtitle.trim(), pad, y + 18);
    }

    // Brand corner strip
    ctx.font = `700 ${Math.round(dims.w * 0.022)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText('RajVideoBox.online', pad, dims.h - Math.round(dims.h * 0.08));
  }, [dims.w, dims.h, headline, subtitle, badge, accent, bgImg, scrim, preset]);

  const exportImage = (format: 'png' | 'jpeg') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        triggerDownload(url, `rajvideobox-thumbnail-${dims.w}x${dims.h}.${format === 'jpeg' ? 'jpg' : 'png'}`);
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      `image/${format}`,
      0.92
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'yt', label: 'YouTube 16:9' },
            { id: 'vertical', label: 'Reels 9:16' },
            { id: 'square', label: 'Square 1:1' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset(p.id as typeof preset)}
              className={`rounded-xl px-2 py-2 text-xs font-semibold cursor-pointer ${
                preset === p.id
                  ? 'bg-[#9333EA] text-white'
                  : 'border border-[#D4E2F2] dark:border-[#1E3456] text-[#101B3D] dark:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Background Frame (optional)</span>
          <input type="file" accept="image/*" onChange={handleImage} className="w-full text-xs text-[#5B688A] dark:text-[#9AB0D1]" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Headline</span>
          <textarea rows={2} value={headline} onChange={(e) => setHeadline(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Subtitle</span>
          <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Badge Label</span>
            <input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Accent Color</span>
            <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-full h-10 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] cursor-pointer" />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Overlay Contrast ({scrim}%)</span>
          <input type="range" min={10} max={85} value={scrim} onChange={(e) => setScrim(Number(e.target.value))} className="w-full rvb-slider" />
        </label>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <button type="button" onClick={() => exportImage('png')} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">
            <Download className="h-4 w-4" /> Download PNG
          </button>
          <button type="button" onClick={() => exportImage('jpeg')} className="inline-flex items-center gap-2 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-5 py-2.5 text-sm font-semibold text-[#101B3D] dark:text-white cursor-pointer">
            <Download className="h-4 w-4" /> Download JPG
          </button>
        </div>
      </div>

      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#071A2D] p-4">
        <canvas ref={canvasRef} className="max-w-full max-h-[460px] h-auto w-auto rounded-xl shadow-xl" />
        <p className="mt-2 font-mono text-xs text-[#9AB0D1] tabular-nums">{dims.w} × {dims.h} px preview</p>
      </div>
    </div>
  );
}

// 4. Thumbnail Resizer
export function ThumbnailResizerTool() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState('thumbnail');
  const [width, setWidth] = useState(1280);
  const [height, setHeight] = useState(720);
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');
  const [format, setFormat] = useState<'jpeg' | 'png' | 'webp'>('jpeg');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setName(file.name.replace(/\.[^.]+$/, ''));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    if (!imgEl) return;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(64, width);
    canvas.height = Math.max(64, height);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#071A2D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const scale = fit === 'cover'
      ? Math.max(canvas.width / imgEl.width, canvas.height / imgEl.height)
      : Math.min(canvas.width / imgEl.width, canvas.height / imgEl.height);
    const dw = imgEl.width * scale;
    const dh = imgEl.height * scale;
    ctx.drawImage(imgEl, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);

    const next = canvas.toDataURL(`image/${format}`, 0.9);
    setPreviewUrl(next);
  }, [imgEl, width, height, fit, format]);

  return (
    <div className="space-y-6">
      <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C7D2FE] dark:border-[#243B5E] bg-[#F1F7FC] dark:bg-[#0B1638] px-6 py-8 text-center cursor-pointer hover:border-[#9333EA]">
        <input type="file" accept="image/*" onChange={onSelect} className="hidden" />
        <Upload className="h-7 w-7 text-[#0EA5E9] mb-2" />
        <span className="text-sm font-bold text-[#101B3D] dark:text-white">
          Upload thumbnail or cover image (JPG, PNG, WebP)
        </span>
      </label>

      <div className="flex flex-wrap gap-2">
        {[
          { label: 'YouTube (1280×720)', w: 1280, h: 720 },
          { label: 'Reels/TikTok (1080×1920)', w: 1080, h: 1920 },
          { label: 'Square (1080×1080)', w: 1080, h: 1080 },
          { label: 'Twitter/X (1200×675)', w: 1200, h: 675 },
        ].map((p) => (
          <button key={p.label} type="button" onClick={() => { setWidth(p.w); setHeight(p.h); }} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-2 text-xs font-semibold text-[#101B3D] dark:text-white hover:border-[#9333EA] cursor-pointer">
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Width (px)</span>
          <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value) || 1280)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 font-mono text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Height (px)</span>
          <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value) || 720)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 font-mono text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Fit Mode</span>
          <select value={fit} onChange={(e) => setFit(e.target.value as 'cover' | 'contain')} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white">
            <option value="cover">Crop to Fill (Cover)</option>
            <option value="contain">Pad Fit (Contain)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Format</span>
          <select value={format} onChange={(e) => setFormat(e.target.value as typeof format)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white">
            <option value="jpeg">JPG</option>
            <option value="png">PNG</option>
            <option value="webp">WebP</option>
          </select>
        </label>
      </div>

      {previewUrl && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#071A2D] p-4 flex justify-center">
            <img src={previewUrl} alt="Resized thumbnail preview" className="max-h-[380px] rounded-xl object-contain" />
          </div>
          <button type="button" onClick={() => triggerDownload(previewUrl, `${name}-${width}x${height}.${format === 'jpeg' ? 'jpg' : format}`)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">
            <Download className="h-4 w-4" /> Download Resized Thumbnail
          </button>
        </div>
      )}
    </div>
  );
}

// SRT helpers
interface SrtCue {
  id: number;
  startMs: number;
  endMs: number;
  text: string;
}

function parseTimestampMs(ts: string): number {
  const m = ts.trim().replace('.', ',').match(/^(\d{1,2}):(\d{2}):(\d{2}),(\d{1,3})$/);
  if (!m) return 0;
  return Number(m[1]) * 3600000 + Number(m[2]) * 60000 + Number(m[3]) * 1000 + Number(m[4].padEnd(3, '0'));
}

function formatTs(ms: number, vtt = false): string {
  const safe = Math.max(0, Math.round(ms));
  const h = Math.floor(safe / 3600000);
  const m = Math.floor((safe % 3600000) / 60000);
  const s = Math.floor((safe % 60000) / 1000);
  const rem = safe % 1000;
  const sep = vtt ? '.' : ',';
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}${sep}${String(rem).padStart(3, '0')}`;
}

function parseSrt(raw: string): SrtCue[] {
  const blocks = raw.replace(/\r\n/g, '\n').trim().split(/\n{2,}/);
  const cues: SrtCue[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trimEnd());
    const tsIdx = lines.findIndex((l) => l.includes('-->'));
    if (tsIdx === -1) continue;
    const [a, b] = lines[tsIdx].split('-->');
    cues.push({
      id: cues.length + 1,
      startMs: parseTimestampMs(a),
      endMs: parseTimestampMs(b),
      text: lines.slice(tsIdx + 1).join('\n').trim(),
    });
  }
  return cues;
}

function serializeSrt(cues: SrtCue[], vtt = false): string {
  const body = cues
    .map((c, idx) => `${vtt ? '' : `${idx + 1}\n`}${formatTs(c.startMs, vtt)} --> ${formatTs(c.endMs, vtt)}\n${c.text}`)
    .join('\n\n');
  return vtt ? `WEBVTT\n\n${body}` : body;
}

const SAMPLE_SRT = `1
00:00:00,000 --> 00:00:03,200
Welcome to RajVideoBox online video tools.

2
00:00:03,400 --> 00:00:06,800
Edit, shift, and export subtitles right in your browser.`;

// 5. SRT Subtitle Editor
export function SrtEditorTool() {
  const [cues, setCues] = useState<SrtCue[]>(() => parseSrt(SAMPLE_SRT));
  const [shiftMs, setShiftMs] = useState(500);

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCues(parseSrt(await file.text()));
  };

  const applyShift = (delta: number) => {
    setCues((prev) => prev.map((c) => ({ ...c, startMs: Math.max(0, c.startMs + delta), endMs: Math.max(0, c.endMs + delta) })));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Import .SRT/.VTT
            <input type="file" accept=".srt,.vtt,.txt" onChange={onFile} className="hidden" />
          </label>
          <input type="number" value={shiftMs} onChange={(e) => setShiftMs(Number(e.target.value) || 0)} className="w-24 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 font-mono text-xs text-[#101B3D] dark:text-white" />
          <button type="button" onClick={() => applyShift(shiftMs)} className="rounded-xl bg-[#0EA5E9] px-3 py-2 text-xs font-semibold text-white cursor-pointer">+{shiftMs} ms</button>
          <button type="button" onClick={() => applyShift(-shiftMs)} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">-{shiftMs} ms</button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setCues((p) => [...p, { id: p.length + 1, startMs: (p[p.length - 1]?.endMs || 0) + 200, endMs: (p[p.length - 1]?.endMs || 0) + 3200, text: 'New caption line' }])} className="inline-flex items-center gap-1 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
            <Plus className="h-3.5 w-3.5" /> Add Cue
          </button>
          <button type="button" onClick={() => downloadText(serializeSrt(cues, false), 'subtitles.srt')} className="inline-flex items-center gap-1.5 rounded-xl bg-[#9333EA] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer">
            <Download className="h-3.5 w-3.5" /> Export .SRT
          </button>
          <button type="button" onClick={() => downloadText(serializeSrt(cues, true), 'subtitles.vtt')} className="inline-flex items-center gap-1.5 rounded-xl border border-[#9333EA]/40 px-3.5 py-2 text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] cursor-pointer">
            <Download className="h-3.5 w-3.5" /> Export .VTT
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
        {cues.map((cue, idx) => (
          <div key={idx} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-bold text-[#9333EA] dark:text-[#22D3EE]">#{idx + 1}</span>
                <input
                  value={formatTs(cue.startMs)}
                  onChange={(e) => setCues((prev) => prev.map((c, i) => (i === idx ? { ...c, startMs: parseTimestampMs(e.target.value) } : c)))}
                  className="w-32 rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-2 py-1 text-[#101B3D] dark:text-white"
                />
                <span className="text-[#5B688A]">→</span>
                <input
                  value={formatTs(cue.endMs)}
                  onChange={(e) => setCues((prev) => prev.map((c, i) => (i === idx ? { ...c, endMs: parseTimestampMs(e.target.value) } : c)))}
                  className="w-32 rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-2 py-1 text-[#101B3D] dark:text-white"
                />
              </div>
              <button type="button" onClick={() => setCues((prev) => prev.filter((_, i) => i !== idx))} className="text-[#F43F5E] hover:opacity-80 cursor-pointer" aria-label="Remove cue">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={cue.text}
              onChange={(e) => setCues((prev) => prev.map((c, i) => (i === idx ? { ...c, text: e.target.value } : c)))}
              className="w-full rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-3 py-2 text-sm text-[#101B3D] dark:text-white"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Subtitle Merger
export function SubtitleMergerTool() {
  const [partA, setPartA] = useState(SAMPLE_SRT);
  const [partB, setPartB] = useState(`1\n00:00:00,000 --> 00:00:03,500\nThis second subtitle track merges chronologically.`);
  const [offsetMs, setOffsetMs] = useState(7000);

  const merged = useMemo(() => {
    const a = parseSrt(partA);
    const b = parseSrt(partB).map((c) => ({ ...c, startMs: Math.max(0, c.startMs + offsetMs), endMs: Math.max(0, c.endMs + offsetMs) }));
    const combined = [...a, ...b].sort((x, y) => x.startMs - y.startMs);
    let overlaps = 0;
    for (let i = 1; i < combined.length; i++) {
      if (combined[i].startMs < combined[i - 1].endMs) overlaps++;
    }
    return { cues: combined, overlaps };
  }, [partA, partB, offsetMs]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Subtitle Track A (.SRT)</span>
          <textarea rows={7} value={partA} onChange={(e) => setPartA(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-3 font-mono text-xs text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Subtitle Track B (.SRT)</span>
          <textarea rows={7} value={partB} onChange={(e) => setPartB(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-3 font-mono text-xs text-[#101B3D] dark:text-white" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs font-semibold text-[#101B3D] dark:text-white">
          Shift Track B (ms):
          <input type="number" value={offsetMs} onChange={(e) => setOffsetMs(Number(e.target.value) || 0)} className="w-28 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 font-mono text-xs" />
        </label>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
            {merged.cues.length} merged cues · {merged.overlaps} overlap(s)
          </span>
          <button type="button" onClick={() => downloadText(serializeSrt(merged.cues, false), 'merged-subtitles.srt')} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">
            <Download className="h-4 w-4" /> Download Merged .SRT
          </button>
        </div>
      </div>
    </div>
  );
}

// 7. Caption Formatter
export function CaptionFormatterTool() {
  const [text, setText] = useState('Creating crisp captions keeps viewers watching longer. Paste your full spoken transcript here and convert it into evenly timed SRT or WebVTT cues in one click.');
  const [wpm, setWpm] = useState(150);
  const [maxChars, setMaxChars] = useState(42);

  const generated = useMemo(() => {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const cues: SrtCue[] = [];
    let current = '';
    const lines: string[] = [];
    for (const w of words) {
      if ((current + ' ' + w).trim().length > maxChars) {
        if (current) lines.push(current.trim());
        current = w;
      } else {
        current = (current + ' ' + w).trim();
      }
    }
    if (current) lines.push(current.trim());

    let cursorMs = 0;
    for (let i = 0; i < lines.length; i += 2) {
      const chunk = lines.slice(i, i + 2).join('\n');
      const chunkWords = chunk.split(/\s+/).filter(Boolean).length;
      const durMs = Math.max(1200, Math.round((chunkWords / Math.max(60, wpm)) * 60000));
      cues.push({ id: cues.length + 1, startMs: cursorMs, endMs: cursorMs + durMs, text: chunk });
      cursorMs += durMs + 120;
    }
    return { cues, totalSec: cursorMs / 1000 };
  }, [text, wpm, maxChars]);

  return (
    <div className="space-y-5">
      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-4 text-sm text-[#101B3D] dark:text-white" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#101B3D] dark:text-white">
          <label className="flex items-center gap-2">WPM: <input type="number" min={80} max={240} value={wpm} onChange={(e) => setWpm(Number(e.target.value) || 150)} className="w-20 rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-2 py-1 font-mono" /></label>
          <label className="flex items-center gap-2">Max chars/line: <input type="number" min={20} max={64} value={maxChars} onChange={(e) => setMaxChars(Number(e.target.value) || 42)} className="w-20 rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-2 py-1 font-mono" /></label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => downloadText(serializeSrt(generated.cues, false), 'captions.srt')} className="inline-flex items-center gap-1.5 rounded-xl bg-[#9333EA] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
            <Download className="h-3.5 w-3.5" /> Download .SRT
          </button>
          <button type="button" onClick={() => downloadText(serializeSrt(generated.cues, true), 'captions.vtt')} className="inline-flex items-center gap-1.5 rounded-xl border border-[#9333EA]/40 px-4 py-2 text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] cursor-pointer">
            <Download className="h-3.5 w-3.5" /> Download .VTT
          </button>
        </div>
      </div>
      <pre className="rounded-xl bg-[#071A2D] text-[#E0F2FE] p-4 font-mono text-xs overflow-x-auto max-h-60">
        {serializeSrt(generated.cues, false) || 'Paste transcript text above to preview formatted captions.'}
      </pre>
      <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
        {generated.cues.length} cues · Estimated runtime {formatDuration(generated.totalSec)}
      </p>
    </div>
  );
}

// 8. Slow Motion Calculator
export function SlowMotionCalculatorTool() {
  const [shootFps, setShootFps] = useState(120);
  const [timelineFps, setTimelineFps] = useState(24);
  const [clipSeconds, setClipSeconds] = useState(5);

  const speedPct = timelineFps > 0 && shootFps > 0 ? (timelineFps / shootFps) * 100 : 100;
  const slowdownFactor = timelineFps > 0 ? shootFps / timelineFps : 1;
  const outputSeconds = clipSeconds * slowdownFactor;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Camera Shoot FPS</span>
          <input type="number" min={12} max={1000} value={shootFps} onChange={(e) => setShootFps(Math.max(1, Number(e.target.value) || 60))} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 font-mono text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Timeline Playback FPS</span>
          <select value={timelineFps} onChange={(e) => setTimelineFps(Number(e.target.value))} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 font-mono text-sm text-[#101B3D] dark:text-white">
            <option value={24}>24 fps (Cinema)</option>
            <option value={25}>25 fps (PAL)</option>
            <option value={30}>30 fps (Web / NTSC)</option>
            <option value={50}>50 fps (PAL High)</option>
            <option value={60}>60 fps (Action)</option>
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Clip Length (Seconds)</span>
          <input type="number" min={1} value={clipSeconds} onChange={(e) => setClipSeconds(Math.max(0.5, Number(e.target.value) || 1))} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 font-mono text-sm text-[#101B3D] dark:text-white" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#F1F7FC] dark:bg-[#071A2D] border border-[#D4E2F2] dark:border-[#1E3456] p-5">
          <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Slowdown Speed</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-[#9333EA] dark:text-[#22D3EE] tabular-nums">{speedPct.toFixed(1)}%</p>
        </div>
        <div className="rounded-2xl bg-[#F1F7FC] dark:bg-[#071A2D] border border-[#D4E2F2] dark:border-[#1E3456] p-5">
          <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Slow-Mo Multiplier</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-[#101B3D] dark:text-white tabular-nums">{slowdownFactor.toFixed(2)}×</p>
        </div>
        <div className="rounded-2xl bg-[#F1F7FC] dark:bg-[#071A2D] border border-[#D4E2F2] dark:border-[#1E3456] p-5">
          <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Final Duration</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-[#0EA5E9] tabular-nums">{outputSeconds.toFixed(1)} s</p>
        </div>
      </div>
    </div>
  );
}

// 9. Video Script Builder (honest client-side template engine)
export function VideoScriptBuilderTool() {
  const [format, setFormat] = useState<'shorts' | 'tutorial' | 'promo'>('tutorial');
  const [topic, setTopic] = useState('Compress MP4 Videos Without Losing Quality');
  const [audience, setAudience] = useState('YouTubers and mobile creators');
  const [cta, setCta] = useState('Explore all browser video tools at RajVideoBox.online');
  const [wpm, setWpm] = useState(145);
  const [copied, setCopied] = useState(false);

  const script = useMemo(() => {
    if (format === 'shorts') {
      return `# Short-Form Script (60s Vertical)\nTopic: ${topic}\nAudience: ${audience}\n\n## [00:00 - 00:05] Hook\nStop wasting time with slow uploads — here is the fastest way to ${topic.toLowerCase()}.\n\n## [00:05 - 00:40] Core Steps\nStep 1: Open your clip right in your browser.\nStep 2: Choose balanced quality settings for crisp clarity.\nStep 3: Export and compare the file size instantly.\n\n## [00:40 - 00:55] Call To Action\n${cta}. Save this video so you have it ready on your next upload!`;
    }
    if (format === 'promo') {
      return `# Product / Service Video Script\nTopic: ${topic}\nAudience: ${audience}\n\n## [00:00 - 00:10] Opening Problem\nNeed a simpler way to handle ${topic.toLowerCase()}?\n\n## [00:10 - 00:35] Solution Walkthrough\nBuilt specifically for ${audience}, this workflow runs directly on your device with clear controls and fast output.\n\n## [00:35 - 00:50] Proof & Benefits\nFast previews, private local handling, and ready-to-share results across YouTube, Reels, and TikTok.\n\n## [00:50 - 01:00] CTA\n${cta}.`;
    }
    return `# YouTube Tutorial Script\nTopic: ${topic}\nTarget Audience: ${audience}\n\n## [00:00 - 00:20] Hook\nIn this video, I will show ${audience} exactly how to ${topic.toLowerCase()} step by step.\n\n## [00:20 - 01:00] Why This Matters\nLarge or wrongly formatted videos waste upload time and look blurry after social compression.\n\n## [01:00 - 03:30] Step-by-Step Walkthrough\n- Step 1: Prepare your source file and inspect native resolution.\n- Step 2: Apply recommended settings for clean output.\n- Step 3: Preview before exporting and verify playback.\n\n## [03:30 - 04:00] Quick Wrap-Up & CTA\n${cta}.`;
  }, [format, topic, audience, cta]);

  const wordCount = script.split(/\s+/).filter(Boolean).length;
  const estSeconds = Math.round((wordCount / Math.max(80, wpm)) * 60);

  return (
    <div className="space-y-5">
      <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1] rounded-xl bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 border border-[#D4E2F2] dark:border-[#1E3456]">
        Runs locally with structured creator templates (no external AI API calls required).
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Template Format</span>
          <select value={format} onChange={(e) => setFormat(e.target.value as typeof format)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white">
            <option value="tutorial">YouTube Tutorial</option>
            <option value="shorts">60s Shorts / Reels / TikTok</option>
            <option value="promo">Product / Service Walkthrough</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Speaking Pace (WPM)</span>
          <input type="number" min={90} max={220} value={wpm} onChange={(e) => setWpm(Number(e.target.value) || 145)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 font-mono text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1 sm:col-span-2">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Video Topic</span>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Target Audience</span>
          <input value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Call to Action</span>
          <input value={cta} onChange={(e) => setCta(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-3 py-2 text-sm text-[#101B3D] dark:text-white" />
        </label>
      </div>
      <textarea rows={10} readOnly value={script} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#071A2D] text-[#E0F2FE] p-4 font-mono text-xs leading-relaxed" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
          {wordCount} words · ~{formatDuration(estSeconds)} speaking estimate
        </span>
        <div className="flex gap-2">
          <button type="button" onClick={() => { navigator.clipboard?.writeText(script); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[#9333EA] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? 'Copied' : 'Copy Script'}
          </button>
          <button type="button" onClick={() => downloadText(script, 'video-script.md', 'text/markdown')} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
            <FileText className="h-3.5 w-3.5" /> Export .MD
          </button>
        </div>
      </div>
    </div>
  );
}

// 10. Video Title & Description Builder
export function VideoTitleDescriptionBuilderTool() {
  const [title, setTitle] = useState('How to Compress MP4 Videos in Your Browser (Fast & Private)');
  const [summary, setSummary] = useState('Learn how to shrink large MP4, MOV, and WebM recordings right in your browser without losing crisp visual quality.');
  const [chapters, setChapters] = useState('00:00 Intro\n00:35 Choosing the right CRF quality\n01:40 Comparing before & after file sizes\n02:15 Exporting & sharing');
  const [hashtags, setHashtags] = useState('#VideoEditing #MP4 #YouTubeTips #RajVideoBox');
  const [copied, setCopied] = useState(false);

  const formatted = `${summary.trim()}\n\nChapters:\n${chapters.trim()}\n\nTools: https://rajvideobox.online/\n\n${hashtags.trim()}`;
  const titleLen = title.length;
  const mobileTruncated = titleLen > 58;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#101B3D] dark:text-white">Video Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white" />
        <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
          {titleLen} / 100 chars · {mobileTruncated ? 'May truncate on narrow mobile (~58 chars)' : 'Fits cleanly on mobile & desktop'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Video Summary</span>
          <textarea rows={4} value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-3 text-sm text-[#101B3D] dark:text-white" />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Chapters (Start with 00:00)</span>
          <textarea rows={4} value={chapters} onChange={(e) => setChapters(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-3 font-mono text-xs text-[#101B3D] dark:text-white" />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-[#101B3D] dark:text-white">Hashtags</span>
        <input value={hashtags} onChange={(e) => setHashtags(e.target.value)} className="w-full rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-4 py-2 text-sm text-[#101B3D] dark:text-white" />
      </label>

      <pre className="rounded-xl bg-[#071A2D] text-[#E0F2FE] p-4 font-mono text-xs whitespace-pre-wrap">{formatted}</pre>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">{formatted.length} / 5000 description characters</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => { navigator.clipboard?.writeText(formatted); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? 'Copied' : 'Copy Description'}
          </button>
          <button type="button" onClick={() => downloadText(formatted, 'video-description.txt')} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
            <RotateCcw className="hidden" /><Download className="h-3.5 w-3.5" /> Download .TXT
          </button>
        </div>
      </div>
    </div>
  );
}
