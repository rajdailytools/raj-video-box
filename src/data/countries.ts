import { CategorySlug } from './categories';

export interface CountryInfo {
  slug: string;
  name: string;
  code: string;
  standardBroadcast: string;
  recommendedFps: string;
  popularPlatforms: string[];
  description: string;
  regionNote: string;
  featuredCategories: CategorySlug[];
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryInfo[] = [
  {
    slug: 'india',
    name: 'India',
    code: 'IN',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 30 fps / 60 fps',
    popularPlatforms: ['YouTube', 'Instagram Reels', 'YouTube Shorts', 'WhatsApp'],
    description:
      'Browser-based video tools used by Indian creators, educators, agencies, and businesses to compress clips for WhatsApp, resize Reels, and prepare YouTube uploads.',
    regionNote:
      'All RajVideoBox tools run directly in your browser with no remote upload wait times, ideal for sharing compact 16 MB WhatsApp clips and crisp 1080p YouTube lessons.',
    featuredCategories: [
      'video-compressor-tools',
      'video-editing-tools',
      'social-media-video-tools',
      'thumbnail-cover-tools',
    ],
    seoTitle: 'Online Video Tools for India – Compress, Edit & Resize | RajVideoBox',
    seoDescription:
      'Free browser-based video tools accessible across India for YouTube, Instagram Reels, WhatsApp compression, editing, and thumbnail creation.',
  },
  {
    slug: 'usa',
    name: 'USA',
    code: 'US',
    standardBroadcast: 'NTSC (29.97 / 59.94 fps)',
    recommendedFps: '24 fps / 30 fps / 60 fps',
    popularPlatforms: ['YouTube', 'TikTok', 'Instagram Reels', 'Discord'],
    description:
      'Fast, private client-side video editing, compression, conversion, and caption utilities tailored to standard 30fps and 60fps creator workflows across the United States.',
    regionNote:
      'All tools run locally inside modern browsers with exact presets for 8 MB Discord clips, 16:9 YouTube masters, and vertical 9:16 TikTok/Reels videos.',
    featuredCategories: [
      'video-editing-tools',
      'video-converter-tools',
      'subtitle-caption-tools',
      'ai-video-creator-tools',
    ],
    seoTitle: 'Online Video Tools for USA – Edit, Convert & Compress | RajVideoBox',
    seoDescription:
      'Browser-based video tools for US creators and teams: compress for Discord, trim clips, edit SRT captions, and resize for YouTube and TikTok.',
  },
  {
    slug: 'uk',
    name: 'UK',
    code: 'GB',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 50 fps',
    popularPlatforms: ['YouTube', 'TikTok', 'Instagram', 'LinkedIn'],
    description:
      'Privacy-first browser video tools for creators, marketers, and production teams in the United Kingdom requiring local processing and accurate PAL frame-rate calculations.',
    regionNote:
      'Because video files remain in your local browser tab, UK agencies and editors can inspect, crop, mute, and compress client clips without cloud storage transfers.',
    featuredCategories: [
      'video-editing-tools',
      'video-metadata-information',
      'video-compressor-tools',
      'audio-and-video-tools',
    ],
    seoTitle: 'Online Video Tools for UK – Private Browser Editing | RajVideoBox',
    seoDescription:
      'Free local-first online video editors, converters, compressors, and subtitle utilities accessible in the United Kingdom.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    code: 'CA',
    standardBroadcast: 'NTSC (29.97 / 59.94 fps)',
    recommendedFps: '24 fps / 30 fps / 60 fps',
    popularPlatforms: ['YouTube', 'Instagram Reels', 'TikTok', 'Vimeo'],
    description:
      'Browser-based video compression, resizing, GIF conversion, and caption workflows supporting Canadian creators, classrooms, and remote businesses.',
    regionNote:
      'Works directly on desktop and mobile browsers without software installs—useful for bilingual SRT caption prep and fast social video delivery.',
    featuredCategories: [
      'subtitle-caption-tools',
      'video-resize-aspect-ratio',
      'gif-animation-tools',
      'screen-recording-tools',
    ],
    seoTitle: 'Online Video Tools for Canada – Trim, Resize & Captions | RajVideoBox',
    seoDescription:
      'Free browser video tools accessible in Canada for resizing, editing, SRT subtitle formatting, and screen recording.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    code: 'AU',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 30 fps / 50 fps',
    popularPlatforms: ['YouTube', 'Instagram Reels', 'TikTok', 'Facebook'],
    description:
      'Zero-upload browser video tools helping Australian creators, freelancers, and small businesses trim, optimize, and format video content quickly.',
    regionNote:
      'Local WebAssembly execution eliminates slow international server uploads when compressing or transcoding large MP4 and MOV recordings.',
    featuredCategories: [
      'video-compressor-tools',
      'video-converter-tools',
      'social-media-video-tools',
      'thumbnail-cover-tools',
    ],
    seoTitle: 'Online Video Tools for Australia – Fast Local Processing | RajVideoBox',
    seoDescription:
      'Compress, convert, trim, and resize videos directly in your browser across Australia with no file upload queues.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    code: 'DE',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 50 fps',
    popularPlatforms: ['YouTube', 'Instagram', 'TikTok', 'LinkedIn'],
    description:
      'Local-first online video utilities well-suited for privacy-conscious creators, editors, and companies in Germany.',
    regionNote:
      'Video processing runs strictly client-side in your browser using FFmpeg.wasm and native Canvas APIs—personal footage is not stored on remote servers.',
    featuredCategories: [
      'video-metadata-information',
      'video-compressor-tools',
      'video-converter-tools',
      'audio-and-video-tools',
    ],
    seoTitle: 'Online Video Tools for Germany – Private Local Tools | RajVideoBox',
    seoDescription:
      'Edit, compress, convert, and inspect videos locally inside your browser in Germany with zero external video storage.',
  },
  {
    slug: 'france',
    name: 'France',
    code: 'FR',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 24 fps / 50 fps',
    popularPlatforms: ['YouTube', 'TikTok', 'Instagram Reels', 'X'],
    description:
      'Creative video editing, thumbnail design, filter tuning, and subtitle editing tools accessible in the browser for creators in France.',
    regionNote:
      'Supports 24fps cinema and 25fps European broadcast timing calculations alongside SRT/VTT caption formatting and GIF exports.',
    featuredCategories: [
      'video-editing-tools',
      'video-effects-filters',
      'subtitle-caption-tools',
      'thumbnail-cover-tools',
    ],
    seoTitle: 'Online Video Tools for France – Edit, Filter & Subtitles | RajVideoBox',
    seoDescription:
      'Free browser video tools accessible in France for trimming, color adjustments, thumbnails, and SRT subtitles.',
  },
  {
    slug: 'uae',
    name: 'UAE',
    code: 'AE',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 30 fps / 60 fps',
    popularPlatforms: ['Instagram Reels', 'TikTok', 'YouTube', 'WhatsApp'],
    description:
      'Polished social video resizing, compression, and thumbnail creation tools for content creators, real estate marketers, and agencies in the UAE.',
    regionNote:
      'Quickly prepare crisp 9:16 vertical Reels, compress high-bitrate 4K phone clips for WhatsApp sharing, and design thumbnails in your browser.',
    featuredCategories: [
      'social-media-video-tools',
      'video-compressor-tools',
      'thumbnail-cover-tools',
      'video-resize-aspect-ratio',
    ],
    seoTitle: 'Online Video Tools for UAE – Reels, TikTok & Compression | RajVideoBox',
    seoDescription:
      'Browser-based video tools accessible in the UAE for Instagram Reels, TikTok resizing, compression, and editing.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    code: 'SG',
    standardBroadcast: 'PAL (25 / 50 fps)',
    recommendedFps: '25 fps / 30 fps / 60 fps',
    popularPlatforms: ['YouTube', 'TikTok', 'Instagram Reels', 'LinkedIn'],
    description:
      'High-efficiency browser video converters, screen recorders, and creator utilities for digital teams and creators across Singapore.',
    regionNote:
      'Instant calculators, file organizers, and browser-native MediaRecorder tools streamline product demos, training clips, and social launches.',
    featuredCategories: [
      'screen-recording-tools',
      'video-download-utilities',
      'video-converter-tools',
      'ai-video-creator-tools',
    ],
    seoTitle: 'Online Video Tools for Singapore – Record, Convert & Edit | RajVideoBox',
    seoDescription:
      'Free browser-based video tools accessible in Singapore for screen recording, format conversion, compression, and creator planning.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    code: 'JP',
    standardBroadcast: 'NTSC (29.97 / 59.94 fps)',
    recommendedFps: '29.97 fps / 30 fps / 60 fps',
    popularPlatforms: ['YouTube', 'TikTok', 'X', 'Instagram'],
    description:
      'Precision frame-rate calculators, GIF converters, speed editors, and browser video tools supporting creators and developers in Japan.',
    regionNote:
      'Works directly with 29.97/60fps NTSC timing calculations, animated GIF creation, and fast MP4/WebM browser conversion.',
    featuredCategories: [
      'gif-animation-tools',
      'video-speed-tools',
      'video-metadata-information',
      'video-converter-tools',
    ],
    seoTitle: 'Online Video Tools for Japan – GIF, FPS & Video Converter | RajVideoBox',
    seoDescription:
      'Browser-based video tools accessible in Japan for animated GIFs, slow-motion FPS math, format conversion, and editing.',
  },
];

export function getCountryBySlug(slug: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
