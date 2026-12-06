export interface VideoProbeInfo {
  fileName: string;
  fileSize: number;
  mimeType: string;
  lastModified: number;
  width: number;
  height: number;
  duration: number;
  aspectRatioLabel: string;
  aspectRatioDecimal: number;
  orientation: 'Landscape' | 'Portrait' | 'Square';
  resolutionTier: string;
  estimatedBitrateKbps: number;
  megapixelsPerFrame: number;
}

export interface ContainerBoxInfo {
  containerType: string;
  majorBrand?: string;
  compatibleBrands?: string[];
  topLevelBoxes?: string[];
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const k = 1024;
  const dm = Math.max(0, decimals);
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function formatDuration(seconds: number, includeMs = false): string {
  if (!Number.isFinite(seconds) || seconds < 0) return includeMs ? '00:00.0' : '00:00';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds % 1) * 10);

  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  const base = hrs > 0 ? `${String(hrs).padStart(2, '0')}:${mm}:${ss}` : `${mm}:${ss}`;
  return includeMs ? `${base}.${tenths}` : base;
}

export function formatSmpteTimecode(totalSeconds: number, fps: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0 || fps <= 0) return '00:00:00:00';
  const nominalFps = Math.round(fps);
  const totalFrames = Math.round(totalSeconds * fps);
  const frames = totalFrames % nominalFps;
  const totalWholeSeconds = Math.floor(totalFrames / nominalFps);
  const secs = totalWholeSeconds % 60;
  const mins = Math.floor(totalWholeSeconds / 60) % 60;
  const hrs = Math.floor(totalWholeSeconds / 3600);
  return [hrs, mins, secs, frames].map((v) => String(v).padStart(2, '0')).join(':');
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function getAspectRatioLabel(width: number, height: number): string {
  if (!width || !height) return 'Unknown';
  const ratio = width / height;
  const known: [number, string][] = [
    [16 / 9, '16:9'],
    [9 / 16, '9:16'],
    [4 / 3, '4:3'],
    [3 / 4, '3:4'],
    [4 / 5, '4:5'],
    [5 / 4, '5:4'],
    [1, '1:1'],
    [21 / 9, '21:9'],
    [2.39, '2.39:1'],
    [1.85, '1.85:1'],
    [1.9, '1.90:1 (DCI)'],
  ];
  for (const [val, label] of known) {
    if (Math.abs(ratio - val) < 0.015) return label;
  }
  const divisor = gcd(width, height);
  return `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
}

export function classifyResolutionTier(width: number, height: number): string {
  const shortSide = Math.min(width, height);
  const longSide = Math.max(width, height);
  if (longSide >= 7680 || shortSide >= 4320) return '8K UHD (4320p)';
  if (longSide >= 3840 || shortSide >= 2160) return '4K UHD (2160p)';
  if (longSide >= 2560 || shortSide >= 1440) return 'QHD / 2K (1440p)';
  if (longSide >= 1920 || shortSide >= 1080) return 'Full HD (1080p)';
  if (longSide >= 1280 || shortSide >= 720) return 'HD (720p)';
  if (shortSide >= 480) return 'Standard Definition (480p)';
  if (shortSide >= 360) return 'Low Definition (360p)';
  return 'Sub-SD (<360p)';
}

export function makeEven(n: number, min = 2): number {
  const rounded = Math.max(min, Math.round(n));
  return rounded % 2 === 0 ? rounded : rounded - 1 >= min ? rounded - 1 : rounded + 1;
}

export function getFileExtension(fileName: string): string {
  const parts = fileName.split('.');
  return parts.length > 1 ? parts.pop()!.toLowerCase() : 'mp4';
}

export function stripExtension(fileName: string): string {
  const lastDot = fileName.lastIndexOf('.');
  return lastDot > 0 ? fileName.slice(0, lastDot) : fileName;
}

export function validateVideoFile(
  file: File,
  allowedExtensions?: string[],
  maxSizeMB = 300
): string | null {
  const ext = getFileExtension(file.name).toUpperCase();
  const isVideoMime = file.type.startsWith('video/');
  const knownVideoExts = ['MP4', 'M4V', 'MOV', 'QT', 'WEBM', 'MKV', 'AVI', 'OGV', 'WMV', 'FLV', '3GP'];

  if (!isVideoMime && !knownVideoExts.includes(ext)) {
    return `Unsupported file type "${file.name}". Please upload a valid video file.`;
  }

  if (allowedExtensions && allowedExtensions.length > 0) {
    const upperAllowed = allowedExtensions.map((e) => e.toUpperCase());
    if (!upperAllowed.includes(ext) && upperAllowed.length <= 3) {
      return `This tool works best with ${upperAllowed.join(', ')} files. You selected .${ext.toLowerCase()}.`;
    }
  }

  const maxBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `File is ${formatBytes(file.size)}, which exceeds the browser processing safety limit of ${maxSizeMB} MB for this tool.`;
  }

  if (file.size === 0) {
    return 'The selected file is empty (0 bytes). Please choose a valid video file.';
  }

  return null;
}

export async function probeVideoFile(file: File): Promise<VideoProbeInfo> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const metadata = await new Promise<{ width: number; height: number; duration: number }>(
      (resolve, reject) => {
        const video = document.createElement('video');
        video.preload = 'metadata';
        video.muted = true;
        video.playsInline = true;

        const timeout = window.setTimeout(() => {
          cleanup();
          reject(
            new Error(
              'Timed out reading video metadata. Your browser may not natively decode this container (e.g., MKV or AVI), though FFmpeg conversion may still work.'
            )
          );
        }, 8000);

        const cleanup = () => {
          window.clearTimeout(timeout);
          video.onloadedmetadata = null;
          video.onerror = null;
          video.removeAttribute('src');
          video.load();
        };

        video.onloadedmetadata = () => {
          const result = {
            width: video.videoWidth || 0,
            height: video.videoHeight || 0,
            duration: Number.isFinite(video.duration) ? video.duration : 0,
          };
          cleanup();
          resolve(result);
        };

        video.onerror = () => {
          cleanup();
          reject(
            new Error(
              'This browser could not natively preview the video codec. You can still convert or inspect its container header.'
            )
          );
        };

        video.src = objectUrl;
      }
    );

    const { width, height, duration } = metadata;
    const orientation: VideoProbeInfo['orientation'] =
      width > height ? 'Landscape' : height > width ? 'Portrait' : 'Square';
    const estimatedBitrateKbps =
      duration > 0 ? Math.round((file.size * 8) / duration / 1000) : 0;

    return {
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || `video/${getFileExtension(file.name)}`,
      lastModified: file.lastModified,
      width,
      height,
      duration,
      aspectRatioLabel: getAspectRatioLabel(width, height),
      aspectRatioDecimal: height > 0 ? Number((width / height).toFixed(3)) : 0,
      orientation,
      resolutionTier: classifyResolutionTier(width, height),
      estimatedBitrateKbps,
      megapixelsPerFrame: Number(((width * height) / 1_000_000).toFixed(2)),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function inspectContainerHeader(file: File): Promise<ContainerBoxInfo> {
  const slice = file.slice(0, Math.min(file.size, 256 * 1024));
  const buffer = await slice.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  if (bytes.length >= 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    const ascii = new TextDecoder('ascii', { fatal: false }).decode(bytes.slice(0, 64));
    const isWebm = ascii.toLowerCase().includes('webm');
    return {
      containerType: isWebm ? 'WebM (EBML / Matroska)' : 'Matroska (MKV / EBML)',
      majorBrand: isWebm ? 'webm' : 'matroska',
    };
  }

  if (bytes.length >= 12) {
    const riff = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
    const form = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
    if (riff === 'RIFF' && form === 'AVI ') {
      return {
        containerType: 'AVI (RIFF Container)',
        majorBrand: 'AVI ',
      };
    }
  }

  if (bytes.length >= 12) {
    const firstBoxType = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
    if (firstBoxType === 'ftyp' || firstBoxType === 'moov' || firstBoxType === 'mdat' || firstBoxType === 'wide') {
      let majorBrand: string | undefined;
      const compatibleBrands: string[] = [];
      const topLevelBoxes: string[] = [];

      let offset = 0;
      let guard = 0;
      while (offset + 8 <= bytes.length && guard < 24) {
        guard++;
        const size = view.getUint32(offset, false);
        const type = String.fromCharCode(
          bytes[offset + 4],
          bytes[offset + 5],
          bytes[offset + 6],
          bytes[offset + 7]
        );
        if (!/^[\x20-\x7E]{4}$/.test(type)) break;
        topLevelBoxes.push(type);

        if (type === 'ftyp' && offset + 16 <= bytes.length) {
          majorBrand = String.fromCharCode(
            bytes[offset + 8],
            bytes[offset + 9],
            bytes[offset + 10],
            bytes[offset + 11]
          ).trim();
          const boxEnd = Math.min(offset + size, bytes.length);
          for (let b = offset + 16; b + 4 <= boxEnd; b += 4) {
            const brand = String.fromCharCode(bytes[b], bytes[b + 1], bytes[b + 2], bytes[b + 3]).trim();
            if (brand && !compatibleBrands.includes(brand)) compatibleBrands.push(brand);
          }
        }

        if (size < 8) break;
        offset += size;
      }

      const isQuickTime = majorBrand === 'qt' || getFileExtension(file.name) === 'mov';
      return {
        containerType: isQuickTime ? 'Apple QuickTime (MOV)' : 'ISO Base Media (MP4)',
        majorBrand,
        compatibleBrands: compatibleBrands.length ? compatibleBrands : undefined,
        topLevelBoxes: topLevelBoxes.length ? topLevelBoxes : undefined,
      };
    }
  }

  return {
    containerType: `${getFileExtension(file.name).toUpperCase()} Video Container`,
  };
}
