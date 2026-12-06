export type CategorySlug =
  | 'video-compressors'
  | 'video-converters'
  | 'video-editors'
  | 'video-resizers'
  | 'video-utilities'
  | 'social-media-video-tools'
  | 'audio-and-video-tools'
  | 'video-information-tools';

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  icon: string;
  accentColor: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'video-compressors',
    name: 'Video Compressors',
    shortName: 'Compressors',
    description:
      'Shrink large video files for email, messaging, and web uploads while preserving visual clarity.',
    seoTitle: 'Video Compressor Tools – Shrink Videos Online | RajVideoBox',
    seoDescription:
      'Compress MP4, MOV, and WebM videos, target exact MB file sizes, and calculate bitrates right inside your browser.',
    icon: 'Minimize2',
    accentColor: '#7C3AED',
  },
  {
    slug: 'video-converters',
    name: 'Video Converters',
    shortName: 'Converters',
    description:
      'Transcode clips between MP4, MOV, WebM, GIF, and MP3 with transparent browser-based encoding.',
    seoTitle: 'Online Video Converters – MP4, MOV, WebM & GIF | RajVideoBox',
    seoDescription:
      'Convert videos between MP4, MOV, WebM, animated GIF, and MP3 audio directly in your browser with no external uploads.',
    icon: 'RefreshCw',
    accentColor: '#A855F7',
  },
  {
    slug: 'video-editors',
    name: 'Video Editors',
    shortName: 'Editors',
    description:
      'Trim, cut, merge, crop, rotate, change playback speed, and extract high-resolution still frames.',
    seoTitle: 'Online Video Editors – Trim, Cut, Merge & Crop | RajVideoBox',
    seoDescription:
      'Edit videos directly in your browser: trim clips, cut segments, merge recordings, crop frames, rotate orientation, and adjust speed.',
    icon: 'Scissors',
    accentColor: '#F43F5E',
  },
  {
    slug: 'video-resizers',
    name: 'Video Resizers',
    shortName: 'Resizers',
    description:
      'Reframe and scale video dimensions cleanly for widescreen, vertical, square, and custom canvases.',
    seoTitle: 'Video Resizer & Cropping Tools Online | RajVideoBox',
    seoDescription:
      'Resize, crop, and calculate aspect ratios for YouTube, Instagram, TikTok, and custom video dimensions directly in your browser.',
    icon: 'Maximize2',
    accentColor: '#7C3AED',
  },
  {
    slug: 'video-utilities',
    name: 'Video Utilities',
    shortName: 'Utilities',
    description:
      'Precision calculators and inspection utilities for bitrates, durations, frame rates, and technical specs.',
    seoTitle: 'Video Calculators & Utility Tools | RajVideoBox',
    seoDescription:
      'Calculate video bitrates, total clip durations, SMPTE frame rates, and aspect ratios with instant browser utilities.',
    icon: 'Sliders',
    accentColor: '#A855F7',
  },
  {
    slug: 'social-media-video-tools',
    name: 'Social Media Video Tools',
    shortName: 'Social Media',
    description:
      'Format clips to exact YouTube, Instagram Reels, Stories, Feed, and TikTok pixel specifications.',
    seoTitle: 'Social Media Video Tools – YouTube, Reels & TikTok | RajVideoBox',
    seoDescription:
      'Resize and reframe videos for YouTube 16:9, YouTube Shorts, Instagram Reels, Feed 4:5, and TikTok 9:16 in your browser.',
    icon: 'Share2',
    accentColor: '#F43F5E',
  },
  {
    slug: 'audio-and-video-tools',
    name: 'Audio and Video Tools',
    shortName: 'Audio & Video',
    description:
      'Extract clean MP3 audio tracks, adjust playback tempo, and manage soundtrack speed across clips.',
    seoTitle: 'Audio & Video Tools – Extract MP3 & Adjust Speed | RajVideoBox',
    seoDescription:
      'Extract MP3 audio from videos, change audio-video playback speed, and optimize media tracks locally in your browser.',
    icon: 'Music',
    accentColor: '#7C3AED',
  },
  {
    slug: 'video-information-tools',
    name: 'Video Information Tools',
    shortName: 'Video Info',
    description:
      'Inspect native resolution, container metadata, pixel dimensions, aspect ratios, and platform readiness.',
    seoTitle: 'Video Information & Inspection Tools | RajVideoBox',
    seoDescription:
      'Inspect video file metadata, check exact pixel resolutions, verify HD/4K tiers, and extract still thumbnails locally.',
    icon: 'Info',
    accentColor: '#A855F7',
  },
];

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
