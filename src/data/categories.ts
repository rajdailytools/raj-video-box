export type CategorySlug =
  | 'video-editing-tools'
  | 'video-compressor-tools'
  | 'video-converter-tools'
  | 'video-download-utilities'
  | 'thumbnail-cover-tools'
  | 'subtitle-caption-tools'
  | 'audio-and-video-tools'
  | 'video-effects-filters'
  | 'screen-recording-tools'
  | 'video-resize-aspect-ratio'
  | 'video-speed-tools'
  | 'gif-animation-tools'
  | 'video-metadata-information'
  | 'ai-video-creator-tools'
  | 'social-media-video-tools';

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  gradientClass: string;
  glowShadow: string;
  accentHex: string;
  secondaryHex: string;
  borderGlow: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'video-editing-tools',
    name: 'Video Editing Tools',
    shortName: 'Editing',
    description:
      'Trim, cut, merge, crop, rotate, and adjust clips cleanly directly in your web browser.',
    seoTitle: 'Video Editing Tools – Trim, Cut, Merge & Crop Online | RajVideoBox',
    seoDescription:
      'Edit videos directly in your browser with local FFmpeg processing: trim, cut, merge, crop, rotate, and extract still frames.',
    gradientClass: 'from-[#9333EA] via-[#A855F7] to-[#EC4899]',
    glowShadow: '0 14px 34px -8px rgba(168, 85, 247, 0.55)',
    accentHex: '#A855F7',
    secondaryHex: '#EC4899',
    borderGlow: 'rgba(192, 132, 252, 0.85)',
  },
  {
    slug: 'video-compressor-tools',
    name: 'Video Compressor Tools',
    shortName: 'Compressor',
    description:
      'Shrink large MP4, MOV, and WebM files for Discord, WhatsApp, email, and faster web playback.',
    seoTitle: 'Video Compressor Tools – Reduce Video File Size Online | RajVideoBox',
    seoDescription:
      'Compress MP4, MOV, and WebM videos, target exact MB file sizes, estimate multi-codec savings, and calculate bitrates in your browser.',
    gradientClass: 'from-[#0284C7] via-[#0EA5E9] to-[#22D3EE]',
    glowShadow: '0 14px 34px -8px rgba(14, 165, 233, 0.55)',
    accentHex: '#0EA5E9',
    secondaryHex: '#22D3EE',
    borderGlow: 'rgba(56, 189, 248, 0.85)',
  },
  {
    slug: 'video-converter-tools',
    name: 'Video Converter Tools',
    shortName: 'Converter',
    description:
      'Convert footage between MP4, MOV, WebM, MKV, AVI, animated GIF, and MP3 audio formats.',
    seoTitle: 'Video Converter Tools – MP4, MOV, WebM, GIF & MP3 | RajVideoBox',
    seoDescription:
      'Transcode video and audio formats locally in your browser with zero remote uploads.',
    gradientClass: 'from-[#6D28D9] via-[#7C3AED] to-[#C026D3]',
    glowShadow: '0 14px 34px -8px rgba(124, 58, 237, 0.6)',
    accentHex: '#7C3AED',
    secondaryHex: '#C026D3',
    borderGlow: 'rgba(167, 139, 250, 0.9)',
  },
  {
    slug: 'video-download-utilities',
    name: 'Video Download & Utilities',
    shortName: 'Utilities',
    description:
      'Inspect, organize, and estimate local user-owned video files with fast browser utilities.',
    seoTitle: 'Video Download & File Utilities – Local Browser Tools | RajVideoBox',
    seoDescription:
      'Organize local video libraries, inspect container metadata, estimate compression sizes, and export clean file manifests.',
    gradientClass: 'from-[#DB2777] via-[#EC4899] to-[#F43F5E]',
    glowShadow: '0 14px 34px -8px rgba(236, 72, 153, 0.5)',
    accentHex: '#EC4899',
    secondaryHex: '#F43F5E',
    borderGlow: 'rgba(244, 114, 182, 0.85)',
  },
  {
    slug: 'thumbnail-cover-tools',
    name: 'Thumbnail & Cover Tools',
    shortName: 'Thumbnails',
    description:
      'Extract crisp video frames, design custom YouTube thumbnails, and resize covers to exact specs.',
    seoTitle: 'Thumbnail & Cover Tools – Maker, Extractor & Resizer | RajVideoBox',
    seoDescription:
      'Create high-impact video thumbnails, extract crisp frames, and resize cover images for YouTube, Reels, and TikTok.',
    gradientClass: 'from-[#2563EB] via-[#3B82F6] to-[#06B6D4]',
    glowShadow: '0 14px 34px -8px rgba(59, 130, 246, 0.52)',
    accentHex: '#3B82F6',
    secondaryHex: '#06B6D4',
    borderGlow: 'rgba(96, 165, 250, 0.85)',
  },
  {
    slug: 'subtitle-caption-tools',
    name: 'Subtitle & Caption Tools',
    shortName: 'Subtitles',
    description:
      'Edit SRT/VTT timestamps, merge subtitle tracks, and format transcripts into clean timed captions.',
    seoTitle: 'Subtitle & Caption Tools – SRT Editor, Merger & Formatter | RajVideoBox',
    seoDescription:
      'Edit, sync, merge, and generate clean SRT and WebVTT subtitles directly in your browser.',
    gradientClass: 'from-[#9333EA] via-[#C026D3] to-[#F472B6]',
    glowShadow: '0 14px 34px -8px rgba(192, 38, 211, 0.52)',
    accentHex: '#C026D3',
    secondaryHex: '#F472B6',
    borderGlow: 'rgba(232, 121, 249, 0.85)',
  },
  {
    slug: 'audio-and-video-tools',
    name: 'Audio & Video Tools',
    shortName: 'Audio',
    description:
      'Extract MP3 audio tracks, mute clips losslessly, adjust speed, and check playlist runtimes.',
    seoTitle: 'Audio & Video Tools – Extract MP3, Mute & Duration Check | RajVideoBox',
    seoDescription:
      'Extract clean MP3 audio, strip unwanted soundtracks losslessly, and check total media durations locally.',
    gradientClass: 'from-[#0D9488] via-[#06B6D4] to-[#0EA5E9]',
    glowShadow: '0 14px 34px -8px rgba(6, 182, 212, 0.52)',
    accentHex: '#06B6D4',
    secondaryHex: '#0D9488',
    borderGlow: 'rgba(34, 211, 238, 0.85)',
  },
  {
    slug: 'video-effects-filters',
    name: 'Video Effects & Filters',
    shortName: 'Effects',
    description:
      'Tune brightness, contrast, saturation, color warmth, grayscale, and export filtered video or stills.',
    seoTitle: 'Video Effects & Filters – Brightness, Contrast & Color | RajVideoBox',
    seoDescription:
      'Preview and apply brightness, contrast, saturation, grayscale, and sepia adjustments to videos in your browser.',
    gradientClass: 'from-[#7C3AED] via-[#8B5CF6] to-[#06B6D4]',
    glowShadow: '0 14px 34px -8px rgba(139, 92, 246, 0.52)',
    accentHex: '#8B5CF6',
    secondaryHex: '#06B6D4',
    borderGlow: 'rgba(167, 139, 250, 0.85)',
  },
  {
    slug: 'screen-recording-tools',
    name: 'Screen Recording Tools',
    shortName: 'Recording',
    description:
      'Capture your screen, application window, or webcam directly from your browser with instant download.',
    seoTitle: 'Screen & Webcam Recording Tools – Local Browser Capture | RajVideoBox',
    seoDescription:
      'Record your screen or webcam privately in your browser using native MediaRecorder APIs and save WebM files locally.',
    gradientClass: 'from-[#E11D48] via-[#F43F5E] to-[#FB7185]',
    glowShadow: '0 14px 34px -8px rgba(244, 63, 94, 0.5)',
    accentHex: '#F43F5E',
    secondaryHex: '#FB7185',
    borderGlow: 'rgba(251, 113, 133, 0.85)',
  },
  {
    slug: 'video-resize-aspect-ratio',
    name: 'Video Resize & Aspect Ratio',
    shortName: 'Resize',
    description:
      'Scale dimensions, crop frames, and calculate exact pixel ratios for widescreen, vertical, and square video.',
    seoTitle: 'Video Resize & Aspect Ratio Tools – Exact Dimensions | RajVideoBox',
    seoDescription:
      'Resize, crop, and calculate aspect ratios for YouTube, Instagram Reels, TikTok, and custom video frames.',
    gradientClass: 'from-[#4F46E5] via-[#6366F1] to-[#0EA5E9]',
    glowShadow: '0 14px 34px -8px rgba(99, 102, 241, 0.52)',
    accentHex: '#6366F1',
    secondaryHex: '#0EA5E9',
    borderGlow: 'rgba(129, 140, 248, 0.85)',
  },
  {
    slug: 'video-speed-tools',
    name: 'Video Speed Tools',
    shortName: 'Speed',
    description:
      'Create smooth slow-motion clips, speed up timelapses, and calculate shooting frame rates.',
    seoTitle: 'Video Speed Tools – Speed Changer & Slow-Motion Calculator | RajVideoBox',
    seoDescription:
      'Change video playback speed (0.25× to 4×), plan slow-motion FPS captures, and calculate frame durations.',
    gradientClass: 'from-[#EA580C] via-[#F59E0B] to-[#FACC15]',
    glowShadow: '0 14px 34px -8px rgba(245, 158, 11, 0.5)',
    accentHex: '#F59E0B',
    secondaryHex: '#EA580C',
    borderGlow: 'rgba(251, 191, 36, 0.85)',
  },
  {
    slug: 'gif-animation-tools',
    name: 'GIF & Animation Tools',
    shortName: 'GIFs',
    description:
      'Turn video highlights into looping GIFs, shrink oversized animations, and extract individual frames.',
    seoTitle: 'GIF & Animation Tools – Video to GIF, Resize & Extract | RajVideoBox',
    seoDescription:
      'Convert MP4/MOV clips into animated GIFs, resize GIF dimensions and FPS, and extract PNG frames locally.',
    gradientClass: 'from-[#7E22CE] via-[#9333EA] to-[#0EA5E9]',
    glowShadow: '0 14px 34px -8px rgba(147, 51, 234, 0.52)',
    accentHex: '#9333EA',
    secondaryHex: '#0EA5E9',
    borderGlow: 'rgba(192, 132, 252, 0.85)',
  },
  {
    slug: 'video-metadata-information',
    name: 'Video Metadata & Information',
    shortName: 'Metadata',
    description:
      'Read container headers, native resolution tiers, bitrates, frame rates, and clip runtimes instantly.',
    seoTitle: 'Video Metadata & Information Tools – Inspect Video Specs | RajVideoBox',
    seoDescription:
      'Check video metadata, resolution tiers, HD/4K readiness, SMPTE frame rates, and exact durations in your browser.',
    gradientClass: 'from-[#0369A1] via-[#0284C7] to-[#0D9488]',
    glowShadow: '0 14px 34px -8px rgba(2, 132, 199, 0.5)',
    accentHex: '#0284C7',
    secondaryHex: '#0D9488',
    borderGlow: 'rgba(56, 189, 248, 0.85)',
  },
  {
    slug: 'ai-video-creator-tools',
    name: 'AI Video & Creator Tools',
    shortName: 'Creator',
    description:
      'Structured script builders, chaptered description planners, and title length testers for video creators.',
    seoTitle: 'Creator Video Tools – Script & Title Description Builders | RajVideoBox',
    seoDescription:
      'Plan YouTube, Reels, and TikTok scripts, preview title lengths, and generate chaptered video descriptions locally.',
    gradientClass: 'from-[#6D28D9] via-[#9333EA] to-[#06B6D4]',
    glowShadow: '0 14px 34px -8px rgba(147, 51, 234, 0.55)',
    accentHex: '#9333EA',
    secondaryHex: '#06B6D4',
    borderGlow: 'rgba(34, 211, 238, 0.85)',
  },
  {
    slug: 'social-media-video-tools',
    name: 'Social Media Video Tools',
    shortName: 'Social Media',
    description:
      'Format videos to exact YouTube 16:9, Shorts, Instagram Reels 9:16, Feed 4:5, and TikTok specs.',
    seoTitle: 'Social Media Video Tools – YouTube, Instagram & TikTok | RajVideoBox',
    seoDescription:
      'Resize, check, and optimize videos for YouTube, Instagram Reels, Stories, and TikTok directly in your browser.',
    gradientClass: 'from-[#EC4899] via-[#9333EA] to-[#3B82F6]',
    glowShadow: '0 14px 34px -8px rgba(236, 72, 153, 0.5)',
    accentHex: '#EC4899',
    secondaryHex: '#3B82F6',
    borderGlow: 'rgba(244, 114, 182, 0.85)',
  },
];

// Backward-compatible legacy category slug map so earlier indexed URLs never 404
export const LEGACY_CATEGORY_ALIASES: Record<string, CategorySlug> = {
  'video-compressors': 'video-compressor-tools',
  'video-converters': 'video-converter-tools',
  'video-editors': 'video-editing-tools',
  'video-resizers': 'video-resize-aspect-ratio',
  'video-utilities': 'video-metadata-information',
  'video-information-tools': 'video-metadata-information',
};

export function resolveCategorySlug(slug: string): CategorySlug | undefined {
  if (CATEGORIES.some((c) => c.slug === slug)) return slug as CategorySlug;
  return LEGACY_CATEGORY_ALIASES[slug];
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  const resolved = resolveCategorySlug(slug);
  return resolved ? CATEGORIES.find((c) => c.slug === resolved) : undefined;
}
