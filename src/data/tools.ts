import { CategorySlug } from './categories';
import { NEW_TOOLS } from './newTools';

export type ProcessingEngine = 'ffmpeg' | 'native-browser' | 'calculator';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  inputSummary: string;
  outputSummary: string;
  notes: string;
}

export interface VideoToolMeta {
  slug: string;
  name: string;
  shortDescription: string;
  categorySlug: CategorySlug;
  categories: CategorySlug[];
  icon: string;
  popular?: boolean;
  isNew?: boolean;
  engine: ProcessingEngine;
  supportedFormats?: string[];
  maxFileSizeMB?: number;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  howToUse: string[];
  howItWorks: string;
  example: ToolExample;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

const EXISTING_TOOLS: VideoToolMeta[] = [
  // VIDEO COMPRESSION TOOLS (1–4)
  {
    slug: 'video-compressor',
    name: 'Video Compressor',
    shortDescription: 'Reduce video file sizes cleanly in your browser using CRF quality control and optional downscaling.',
    categorySlug: 'video-compressor-tools',
    categories: ['video-compressor-tools'],
    icon: 'Minimize2',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV', 'AVI'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Compressor – Compress Videos Online in Browser | RajVideoBox',
    seoDescription:
      'Compress MP4, MOV, WebM, and MKV videos right inside your browser with adjustable H.264 quality presets and zero external uploads.',
    keywords: ['compress video', 'shrink video', 'reduce video size', 'h264 crf', 'browser video compressor'],
    howToUse: [
      'Drop or choose a video file (MP4, MOV, WebM, MKV, or AVI up to 300 MB).',
      'Select a compression preset (Balanced, Small File, or High Quality) or adjust the CRF slider directly.',
      'Optionally downscale the output height to 1080p, 720p, or 480p for even stronger size reduction.',
      'Click Compress Video, preview the compressed result alongside size savings, and download.',
    ],
    howItWorks:
      'RajVideoBox loads FFmpeg compiled to WebAssembly directly into your browser memory. Your video is re-encoded locally using H.264 Constant Rate Factor (CRF) compression with AAC audio and faststart web metadata—no video frames ever leave your device.',
    example: {
      title: '1080p Product Demo Clip',
      inputSummary: '48.6 MB · 1920×1080 · 42 sec MP4',
      outputSummary: '14.2 MB · 1920×1080 · Balanced CRF 28 (~71% smaller)',
      notes: 'Preserves crisp UI text while fitting comfortably inside email and chat attachment caps.',
    },
    faqs: [
      {
        question: 'Does RajVideoBox upload my private videos to a server?',
        answer:
          'No. Compression runs locally inside your browser tab via WebAssembly. Your file stays on your device from start to finish.',
      },
      {
        question: 'What CRF value should I pick?',
        answer:
          'CRF 23 keeps near-original visual quality with moderate savings, CRF 28 is ideal for web sharing, and CRF 32–34 maximizes size reduction when attachment limits are tight.',
      },
      {
        question: 'Why is there a 300 MB file size guideline?',
        answer:
          'Web browsers allocate limited per-tab RAM for WebAssembly processing. Staying under 300 MB prevents browser tabs from running out of memory during encoding.',
      },
    ],
    relatedSlugs: ['mp4-compressor', 'video-size-reducer', 'video-bitrate-calculator'],
  },
  {
    slug: 'mp4-compressor',
    name: 'MP4 Compressor',
    shortDescription: 'Optimize MP4 recordings with H.264 faststart streaming flags, CRF tuning, and AAC audio control.',
    categorySlug: 'video-compressor-tools',
    categories: ['video-compressor-tools'],
    icon: 'FileVideo',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'M4V', 'MOV'],
    maxFileSizeMB: 300,
    seoTitle: 'MP4 Compressor – Shrink MP4 Videos for Web & Sharing | RajVideoBox',
    seoDescription:
      'Compress MP4 videos locally with H.264 faststart web optimization, custom audio bitrates, and instant size comparison.',
    keywords: ['mp4 compressor', 'compress mp4', 'optimize mp4', 'faststart mp4', 'smaller mp4'],
    howToUse: [
      'Upload an MP4 video from your computer or mobile device.',
      'Choose a visual quality target (CRF 20 to 35) and desired AAC audio bitrate (64k–192k).',
      'Toggle Remove Audio if you are preparing a silent background hero video.',
      'Run compression, review the percentage saved, preview playback, and download your optimized MP4.',
    ],
    howItWorks:
      'The MP4 Compressor re-encodes video streams using libx264 with yuv420p pixel compatibility and moves the MP4 moov atom to the beginning of the file (-movflags +faststart) so browsers start playback immediately.',
    example: {
      title: 'Website Hero Loop MP4',
      inputSummary: '22.4 MB · 1080p · 15 sec with audio',
      outputSummary: '4.1 MB · 720p · Silent faststart MP4 (~82% smaller)',
      notes: 'Removing unused audio and enabling faststart makes web embeds load far faster.',
    },
    faqs: [
      {
        question: 'What does faststart optimization do for MP4 files?',
        answer:
          'It places file index metadata at the front of the MP4 container so web players can begin streaming immediately instead of downloading the entire file first.',
      },
      {
        question: 'Will my compressed MP4 play on iPhone, Android, and Windows?',
        answer:
          'Yes. Output files use the universally supported H.264 yuv420p color format and AAC audio.',
      },
    ],
    relatedSlugs: ['video-compressor', 'video-size-reducer', 'mov-to-mp4'],
  },
  {
    slug: 'video-size-reducer',
    name: 'Video Size Reducer',
    shortDescription: 'Hit an exact target file size in megabytes for Discord (8 MB), WhatsApp (16 MB), or email (25 MB).',
    categorySlug: 'video-compressor-tools',
    categories: ['video-compressor-tools'],
    icon: 'HardDrive',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV', 'AVI'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Size Reducer – Compress Video to Target MB Online | RajVideoBox',
    seoDescription:
      'Reduce any video to an exact target size in MB (8 MB, 16 MB, 25 MB, or custom) using automatic bitrate targeting in your browser.',
    keywords: ['video size reducer', 'compress video to 8mb', 'compress video to 25mb', 'target mb video', 'whatsapp video compressor'],
    howToUse: [
      'Upload your video file so RajVideoBox can read its exact duration and dimensions.',
      'Pick a quick platform cap (8 MB Discord, 16 MB WhatsApp, 25 MB Gmail, 50 MB) or enter any custom MB target.',
      'Check the automatically calculated video bitrate budget displayed before encoding.',
      'Click Reduce Video Size and download the resulting MP4.',
    ],
    howItWorks:
      'Once your video metadata loads, the tool computes the exact video bitrate budget using (Target Bytes × 8 ÷ Duration) minus audio bitrate and a container safety margin, then encodes locally with FFmpeg.wasm.',
    example: {
      title: 'Phone Clip for Email Attachment',
      inputSummary: '64.0 MB · 50 sec · 1080p MOV',
      outputSummary: '21.8 MB · Targeted for 24 MB Email cap',
      notes: 'Automatically chooses an appropriate video bitrate (~3.4 Mbps) so the export fits safely below 25 MB.',
    },
    faqs: [
      {
        question: 'Why might the output file be slightly smaller than my target MB?',
        answer:
          'We reserve a 6% safety margin for MP4 container overhead and bitrate fluctuations so your file stays reliably under strict upload caps.',
      },
      {
        question: 'What happens if I set a very tiny target for a long video?',
        answer:
          'If the calculated bitrate drops very low, the tool warns you and recommends downscaling resolution to 480p or 360p to preserve clarity.',
      },
    ],
    relatedSlugs: ['video-bitrate-calculator', 'video-compressor', 'mp4-compressor'],
  },
  {
    slug: 'video-bitrate-calculator',
    name: 'Video Bitrate Calculator',
    shortDescription: 'Calculate exact video bitrate, bits-per-pixel, and encoding settings for any target file size and duration.',
    categorySlug: 'video-compressor-tools',
    categories: ['video-compressor-tools', 'video-metadata-information'],
    icon: 'Calculator',
    engine: 'calculator',
    seoTitle: 'Video Bitrate Calculator – Target Size & BPP Estimator | RajVideoBox',
    seoDescription:
      'Calculate ideal video bitrate in kbps and Mbps for any duration, target file size, audio track, and resolution with ready-to-use FFmpeg flags.',
    keywords: ['video bitrate calculator', 'calculate bitrate', 'bits per pixel', 'target filesize bitrate', 'streaming bitrate'],
    howToUse: [
      'Enter your target output file size in MB or GB.',
      'Provide the video runtime in hours, minutes, and seconds.',
      'Select your audio bitrate, resolution, and frame rate to evaluate visual quality density (bits per pixel).',
      'Copy the computed summary or generated FFmpeg command directly for your workflow.',
    ],
    howItWorks:
      'Total available bits are calculated from your target size minus a configurable container overhead percentage (default 2%). Subtracting the audio stream bitrate yields the exact video bitrate budget and its bits-per-pixel efficiency.',
    example: {
      title: '10-Minute 1080p Course Lesson under 500 MB',
      inputSummary: 'Target: 500 MB · Duration: 00:10:00 · Audio: 128 kbps · 1080p @ 30fps',
      outputSummary: 'Video Bitrate: 6,541 kbps (6.54 Mbps) · 0.105 BPP (High Clarity)',
      notes: 'Comfortably above the 0.08 BPP threshold recommended for clean 1080p H.264 encoding.',
    },
    faqs: [
      {
        question: 'What is a good Bits Per Pixel (BPP) score for H.264 video?',
        answer:
          'For modern H.264 encoding, 0.07 to 0.12 BPP delivers crisp quality for talking-head and screen footage, while fast-motion sports or gaming benefits from 0.12 to 0.20 BPP.',
      },
      {
        question: 'Does container overhead really matter?',
        answer:
          'Yes. MP4, MKV, and MOV containers add roughly 1.5%–3% structural metadata on top of raw audio and video streams.',
      },
    ],
    relatedSlugs: ['video-size-reducer', 'video-duration-calculator', 'video-frame-rate-calculator'],
  },

  // VIDEO CONVERTER TOOLS (5–10)
  {
    slug: 'video-converter',
    name: 'Video Format Converter',
    shortDescription: 'Convert videos between MP4, WebM, MOV, MKV, and AVI directly inside your web browser.',
    categorySlug: 'video-converter-tools',
    categories: ['video-converter-tools'],
    icon: 'RefreshCw',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV', 'AVI', 'OGV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Format Converter – Convert MP4, MOV, WebM & MKV | RajVideoBox',
    seoDescription:
      'Convert videos between MP4, WebM, MOV, MKV, and AVI formats directly in your browser using FFmpeg.wasm with private local processing.',
    keywords: ['video format converter', 'convert video online', 'mp4 converter', 'webm converter', 'mkv to mp4'],
    howToUse: [
      'Drop or pick your source video file (MP4, MOV, WebM, MKV, or AVI).',
      'Choose your desired output container format (MP4, WebM, MOV, MKV, or AVI).',
      'Select a quality level (High, Balanced, or Compact) and start conversion.',
      'Preview browser-playable outputs directly and download the converted file.',
    ],
    howItWorks:
      'Using FFmpeg compiled for WebAssembly, the converter decodes your source container and re-encodes video and audio streams into standards-compliant codecs tailored for the chosen target format.',
    example: {
      title: 'OBS MKV Recording to MP4',
      inputSummary: '35.2 MB · Matroska (.mkv) screen recording',
      outputSummary: '31.0 MB · H.264 + AAC (.mp4) ready for video editors',
      notes: 'Eliminates MKV import errors in common desktop and mobile editing apps.',
    },
    faqs: [
      {
        question: 'Why does WebM take slightly longer to encode than MP4?',
        answer:
          'VP8 WebM compression is computationally heavier in single-threaded WebAssembly than H.264 veryfast presets.',
      },
      {
        question: 'Can every converted format preview inside the browser?',
        answer:
          'MP4 and WebM preview natively across modern browsers. Formats like MKV or AVI can still be converted and downloaded immediately even when a browser lacks built-in playback.',
      },
    ],
    relatedSlugs: ['mov-to-mp4', 'mp4-to-mov', 'video-to-webm'],
  },
  {
    slug: 'mp4-to-mov',
    name: 'MP4 to MOV Converter',
    shortDescription: 'Convert MP4 clips to Apple QuickTime MOV format with fast stream-copy or full re-encoding.',
    categorySlug: 'video-converter-tools',
    categories: ['video-converter-tools'],
    icon: 'ArrowRightLeft',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'M4V'],
    maxFileSizeMB: 300,
    seoTitle: 'MP4 to MOV Converter – Fast Lossless QuickTime Conversion | RajVideoBox',
    seoDescription:
      'Convert MP4 to QuickTime MOV locally in your browser with instant lossless remuxing or full H.264 re-encoding.',
    keywords: ['mp4 to mov', 'convert mp4 to mov', 'quicktime converter', 'lossless mp4 to mov'],
    howToUse: [
      'Select or drop an MP4 video file.',
      'Choose Fast Lossless Remux (re-wraps streams in seconds with zero quality loss) or Re-encode for maximum QuickTime compatibility.',
      'Click Convert to MOV and save the resulting .mov file.',
    ],
    howItWorks:
      'Because MP4 and QuickTime MOV share the ISO Base Media File Format lineage, Fast Remux copies the existing H.264/AAC bitstreams directly into a QuickTime container without generational quality loss.',
    example: {
      title: 'Camera MP4 for Final Cut Pro Workflow',
      inputSummary: '40.0 MB · H.264 MP4',
      outputSummary: '40.1 MB · QuickTime MOV (Lossless Remux in ~2 seconds)',
      notes: 'Retains 100% original video clarity because frames are not re-compressed.',
    },
    faqs: [
      {
        question: 'When should I choose Re-encode instead of Fast Lossless Remux?',
        answer:
          'Use Re-encode if your MP4 uses an uncommon codec (such as AV1 or VP9) that older QuickTime players do not decode natively.',
      },
    ],
    relatedSlugs: ['mov-to-mp4', 'video-converter', 'video-compressor'],
  },
  {
    slug: 'mov-to-mp4',
    name: 'MOV to MP4 Converter',
    shortDescription: 'Convert iPhone and macOS QuickTime MOV recordings into universally compatible MP4 files.',
    categorySlug: 'video-converter-tools',
    categories: ['video-converter-tools'],
    icon: 'Film',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MOV', 'QT'],
    maxFileSizeMB: 300,
    seoTitle: 'MOV to MP4 Converter – Convert QuickTime MOV Online | RajVideoBox',
    seoDescription:
      'Convert Apple QuickTime MOV files to universally playable H.264 MP4 videos right in your browser without uploading files.',
    keywords: ['mov to mp4', 'convert mov to mp4', 'iphone video to mp4', 'quicktime to mp4'],
    howToUse: [
      'Upload your QuickTime .mov clip from iPhone, iPad, or Mac.',
      'Select Compatible H.264 Re-encode (recommended for HEVC/ProRes MOVs) or Fast Lossless Remux.',
      'Click Convert to MP4, preview the playable result, and download.',
    ],
    howItWorks:
      'FFmpeg.wasm reads QuickTime tracks and writes an H.264 + AAC MP4 with yuv420p pixel formatting and faststart metadata so Windows, Android, smart TVs, and web portals play it reliably.',
    example: {
      title: 'iPhone Screen Recording (.mov)',
      inputSummary: '28.5 MB · QuickTime MOV',
      outputSummary: '16.4 MB · H.264 MP4 (Universal playback)',
      notes: 'Solves playback issues when sharing Apple clips with Windows or Android colleagues.',
    },
    faqs: [
      {
        question: 'Why won’t some MOV files play on Windows or Android?',
        answer:
          'Apple devices often record MOV containers with HEVC (H.265) or ProRes codecs. Re-encoding to H.264 MP4 guarantees universal compatibility.',
      },
    ],
    relatedSlugs: ['mp4-to-mov', 'video-converter', 'mp4-compressor'],
  },
  {
    slug: 'video-to-gif',
    name: 'Video to GIF Converter',
    shortDescription: 'Create crisp, smooth animated GIFs from video clips using two-pass custom color palettes.',
    categorySlug: 'video-converter-tools',
    categories: ['video-converter-tools', 'gif-animation-tools', 'social-media-video-tools'],
    icon: 'Clapperboard',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 200,
    seoTitle: 'Video to GIF Converter – High-Quality Browser GIF Maker | RajVideoBox',
    seoDescription:
      'Convert MP4, MOV, or WebM clips into crisp animated GIFs with custom start/end trim, FPS, width, and palette optimization.',
    keywords: ['video to gif', 'mp4 to gif', 'gif maker', 'convert clip to gif', 'animated gif creator'],
    howToUse: [
      'Upload a video clip and inspect its duration in the live preview.',
      'Set your Start Time and Clip Length (keep GIFs between 2–10 seconds for best file size).',
      'Pick output Frame Rate (10–20 FPS) and Width (320px–640px).',
      'Generate your animated GIF, preview the live loop, and download.',
    ],
    howItWorks:
      'Instead of dithering with a generic 256-color table, this tool generates a custom per-clip palette via FFmpeg palettegen and paletteuse filters (Lanczos scaling) for noticeably cleaner gradients and text.',
    example: {
      title: 'UI Micro-Interaction Demo GIF',
      inputSummary: '5 sec excerpt from 1080p MP4',
      outputSummary: '1.8 MB · 480px wide · 12 FPS · Custom 256-color palette',
      notes: 'Ideal for GitHub READMEs, product docs, and newsletters.',
    },
    faqs: [
      {
        question: 'How do I keep animated GIF file sizes small?',
        answer:
          'Limit duration to 3–6 seconds, choose 10–12 FPS, and set width to 480px or smaller. Higher widths and frame rates increase GIF byte size rapidly.',
      },
    ],
    relatedSlugs: ['video-trimmer', 'video-thumbnail-extractor', 'video-to-webm'],
  },
  {
    slug: 'video-to-mp3',
    name: 'Video to MP3 Converter',
    shortDescription: 'Extract clean MP3 audio from lectures, podcasts, interviews, and music videos locally.',
    categorySlug: 'audio-and-video-tools',
    categories: ['audio-and-video-tools', 'video-converter-tools'],
    icon: 'Music',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV', 'AVI'],
    maxFileSizeMB: 300,
    seoTitle: 'Video to MP3 Converter – Extract Audio from Video Online | RajVideoBox',
    seoDescription:
      'Extract high-quality 128k–320k MP3 audio tracks from MP4, MOV, WebM, and MKV videos directly in your browser.',
    keywords: ['video to mp3', 'extract audio from video', 'mp4 to mp3', 'convert video to audio'],
    howToUse: [
      'Upload any video containing an audio track.',
      'Choose your MP3 bitrate: 128 kbps (voice/compact), 192 kbps (balanced), 256 kbps, or 320 kbps (maximum fidelity).',
      'Click Extract MP3 Audio, listen in the built-in audio player, and download your .mp3 file.',
    ],
    howItWorks:
      'FFmpeg.wasm discards the video stream (-vn) and encodes the audio stream with LAME MP3 (libmp3lame) directly in browser memory—fast and completely private.',
    example: {
      title: '45-Minute Webinar Recording',
      inputSummary: '185 MB · MP4 video recording',
      outputSummary: '41.2 MB · 128 kbps MP3 audio track',
      notes: 'Makes talks and meetings easy to listen to offline on any audio player.',
    },
    faqs: [
      {
        question: 'What if my video does not contain an audio track?',
        answer:
          'If the uploaded file is silent with no audio stream, FFmpeg will detect the missing audio track and display a clear error instead of generating a corrupt empty file.',
      },
    ],
    relatedSlugs: ['video-speed-changer', 'video-converter', 'video-trimmer'],
  },
  {
    slug: 'video-to-webm',
    name: 'Video to WebM Converter',
    shortDescription: 'Convert videos into lightweight, open-standard WebM format optimized for HTML5 websites.',
    categorySlug: 'video-converter-tools',
    categories: ['video-converter-tools'],
    icon: 'Globe',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'MKV', 'AVI'],
    maxFileSizeMB: 250,
    seoTitle: 'Video to WebM Converter – Create HTML5 WebM Videos | RajVideoBox',
    seoDescription:
      'Convert MP4, MOV, and MKV videos to lightweight VP8 WebM format for fast HTML5 web playback right in your browser.',
    keywords: ['video to webm', 'mp4 to webm', 'html5 webm converter', 'vp8 webm'],
    howToUse: [
      'Upload your source video file.',
      'Select target WebM quality (Compact, Balanced, or High) and optional max width.',
      'Click Convert to WebM, preview in the browser player, and download.',
    ],
    howItWorks:
      'The converter encodes your video into the open WebM container using VP8 video and Vorbis audio inside WebAssembly, producing royalty-free files ready for HTML5 video tags.',
    example: {
      title: 'Documentation Walkthrough Clip',
      inputSummary: '14.5 MB · 1080p MP4',
      outputSummary: '6.9 MB · 720p WebM',
      notes: 'Great for pairing alongside MP4 in HTML5 multi-source video embeds.',
    },
    faqs: [
      {
        question: 'Why do web developers use WebM alongside MP4?',
        answer:
          'WebM is an open, royalty-free format with strong compression efficiency in Chrome, Firefox, Edge, and modern Safari.',
      },
    ],
    relatedSlugs: ['video-converter', 'mp4-compressor', 'video-to-gif'],
  },

  // VIDEO EDITING TOOLS (11–17)
  {
    slug: 'video-trimmer',
    name: 'Video Trimmer',
    shortDescription: 'Trim the start and end of any video with live preview scrubbers and precise timestamp controls.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools'],
    icon: 'Scissors',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Trimmer – Trim & Shorten Videos Online Free | RajVideoBox',
    seoDescription:
      'Trim unwanted intros and outros from MP4, MOV, and WebM videos in your browser with frame-accurate or instant lossless modes.',
    keywords: ['video trimmer', 'trim video online', 'shorten video', 'trim mp4', 'clip video'],
    howToUse: [
      'Drop a video file to load it into the interactive preview player.',
      'Drag the Start and End trim sliders or type exact timestamps in seconds.',
      'Choose Frame-Accurate Re-encode for pinpoint precision or Fast Stream Copy for instant keyframe trimming.',
      'Click Trim Video, verify the trimmed clip, and download.',
    ],
    howItWorks:
      'Your selected in-point and out-point are passed to FFmpeg.wasm (-ss and -to). Accurate mode re-encodes the exact frame range cleanly, while Fast Copy splices directly on nearest keyframes with zero re-encoding.',
    example: {
      title: 'Trimming Dead Air from a Screen Recording',
      inputSummary: '01:45 full recording',
      outputSummary: '00:52 clean walkthrough (00:12 → 01:04)',
      notes: 'Removes setup pauses before sharing with teammates or uploading.',
    },
    faqs: [
      {
        question: 'What is the difference between Accurate and Fast Copy trimming?',
        answer:
          'Fast Copy finishes in a second without re-encoding but snaps to the nearest video keyframe. Accurate mode re-encodes the clip so your exact start and end timestamps are respected.',
      },
    ],
    relatedSlugs: ['video-cutter', 'video-merger', 'video-to-gif'],
  },
  {
    slug: 'video-cutter',
    name: 'Video Cutter',
    shortDescription: 'Remove an unwanted middle section from a video or extract a clean standalone segment.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools'],
    icon: 'Slice',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Cutter – Cut Out Middle Segments Online | RajVideoBox',
    seoDescription:
      'Cut out mistakes, pauses, or interruptions from the middle of a video and automatically join the remaining parts in your browser.',
    keywords: ['video cutter', 'cut middle of video', 'remove section from video', 'split video'],
    howToUse: [
      'Upload your video file and review the timeline.',
      'Choose Remove Middle Segment (deletes the marked zone and stitches before + after seamlessly) or Keep Selected Segment.',
      'Set the Cut Start and Cut End markers using the timeline controls.',
      'Click Cut Video and download the seamless result.',
    ],
    howItWorks:
      'When removing a middle section, FFmpeg.wasm builds a filtergraph that trims part 1 (0 to cut start) and part 2 (cut end to duration), resets timestamps, and concatenates both audio and video seamlessly.',
    example: {
      title: 'Removing an Interruption from a Tutorial',
      inputSummary: '03:00 video with a 20-second mistake at 01:10–01:30',
      outputSummary: '02:40 seamless video with the mistake cleanly excised',
      notes: 'Saves opening a heavy desktop editor for a single mid-clip removal.',
    },
    faqs: [
      {
        question: 'Will audio stay in sync after cutting out a middle section?',
        answer:
          'Yes. Both video (setpts=PTS-STARTPTS) and audio (asetpts=PTS-STARTPTS) timelines are resynchronized during concatenation.',
      },
    ],
    relatedSlugs: ['video-trimmer', 'video-merger', 'video-speed-changer'],
  },
  {
    slug: 'video-merger',
    name: 'Video Merger',
    shortDescription: 'Combine multiple video clips in order into a single continuous MP4 file right in your browser.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools'],
    icon: 'Layers',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Merger – Combine Multiple Video Clips Online | RajVideoBox',
    seoDescription:
      'Merge and join 2 to 6 video clips in sequence into a single standardized MP4 file locally in your browser.',
    keywords: ['video merger', 'merge videos online', 'join videos', 'combine mp4 clips', 'concatenate videos'],
    howToUse: [
      'Add two or more video files using the multi-file dropzone.',
      'Reorder clips using the Up and Down controls until the sequence matches your story.',
      'Choose a shared output resolution (e.g., 1280×720 or 1920×1080) so mixed clips normalize cleanly without distortion.',
      'Click Merge Videos, preview the combined video, and download.',
    ],
    howItWorks:
      'Clips of differing dimensions or aspect ratios are normalized via scale + pad filters to a unified canvas and frame rate, then concatenated in sequence inside FFmpeg.wasm.',
    example: {
      title: 'Intro + Main Recording + Outro',
      inputSummary: '3 clips (5s intro + 40s demo + 4s outro)',
      outputSummary: 'Single 49s 1080p MP4 file',
      notes: 'Normalizes mismatched phone and webcam clips cleanly into one seamless stream.',
    },
    faqs: [
      {
        question: 'Can I merge clips that have different resolutions?',
        answer:
          'Yes. Selecting a target canvas resolution scales and letterboxes each clip proportionally so every scene merges smoothly.',
      },
      {
        question: 'What if one clip has no audio while another does?',
        answer:
          'You can toggle Include Audio or Mute Output. If merging mixed silent and narrated clips, enabling Mute Output prevents audio stream mismatches.',
      },
    ],
    relatedSlugs: ['video-trimmer', 'video-cutter', 'youtube-video-resizer'],
  },
  {
    slug: 'video-cropper',
    name: 'Video Cropper',
    shortDescription: 'Crop video frames visually with aspect-ratio presets and exact X, Y, width, and height controls.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools', 'video-resize-aspect-ratio'],
    icon: 'Crop',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Cropper – Crop Video Dimensions Visually Online | RajVideoBox',
    seoDescription:
      'Crop MP4, MOV, and WebM videos to 16:9, 9:16, 1:1, 4:5, or custom pixel coordinates with a live frame overlay in your browser.',
    keywords: ['video cropper', 'crop video online', 'crop mp4', 'remove black bars video'],
    howToUse: [
      'Upload a video to inspect its native dimensions and live preview.',
      'Pick a preset aspect ratio (Free, 16:9, 9:16, 1:1, 4:5, 4:3) or adjust the crop box width, height, X, and Y offsets.',
      'Verify the highlighted active region directly on the preview frame.',
      'Click Crop Video and download the cropped MP4.',
    ],
    howItWorks:
      'Your selected rectangle is rounded to even pixel boundaries required by H.264 chroma subsampling and applied through FFmpeg crop=w:h:x:y video filter.',
    example: {
      title: 'Cropping a Widescreen Clip to Square 1:1',
      inputSummary: '1920×1080 landscape clip',
      outputSummary: '1080×1080 centered square MP4 (X: 420, Y: 0)',
      notes: 'Removes excess side margins while keeping the main subject centered.',
    },
    faqs: [
      {
        question: 'Why are crop dimensions rounded to even numbers?',
        answer:
          'H.264 yuv420p encoding requires even pixel widths and heights. Rounding automatically prevents encoder errors.',
      },
    ],
    relatedSlugs: ['instagram-video-resizer', 'tiktok-video-resizer', 'video-aspect-ratio-calculator'],
  },
  {
    slug: 'video-rotator',
    name: 'Video Rotator',
    shortDescription: 'Fix sideways or upside-down clips by rotating 90°, 180°, 270°, or flipping horizontally and vertically.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools'],
    icon: 'RotateCw',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Video Rotator – Rotate & Flip Videos 90°, 180°, 270° | RajVideoBox',
    seoDescription:
      'Rotate sideways videos 90° clockwise, 90° counter-clockwise, 180°, or mirror horizontally and vertically directly in your browser.',
    keywords: ['video rotator', 'rotate video online', 'flip video', 'fix sideways video', 'mirror video'],
    howToUse: [
      'Upload your video file.',
      'Click Rotate 90° CW, 180°, 270° CCW, or toggle Horizontal / Vertical Flip while watching the live orientation preview.',
      'Click Apply Rotation to permanently bake the orientation into the video stream, then download.',
    ],
    howItWorks:
      'Instead of relying on container metadata flags that some players ignore, FFmpeg.wasm physically transforms pixel rows via transpose, hflip, and vflip filters so the video plays upright everywhere.',
    example: {
      title: 'Fixing a Sideways Mobile Recording',
      inputSummary: '1920×1080 rotated sideways clip',
      outputSummary: '1080×1920 upright portrait MP4 (90° CW)',
      notes: 'Permanently fixes orientation across desktop players, TVs, and social apps.',
    },
    faqs: [
      {
        question: 'Does rotating affect audio quality?',
        answer:
          'No. The original audio stream is preserved cleanly while only the video frames are rotated.',
      },
    ],
    relatedSlugs: ['video-cropper', 'tiktok-video-resizer', 'video-resolution-checker'],
  },
  {
    slug: 'video-speed-changer',
    name: 'Video Speed Changer',
    shortDescription: 'Create smooth slow-motion (0.25x–0.75x) or fast timelapse clips (1.25x–4x) with synchronized audio.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools', 'video-speed-tools', 'audio-and-video-tools'],
    icon: 'Gauge',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 250,
    seoTitle: 'Video Speed Changer – Slow Motion & Fast Forward Online | RajVideoBox',
    seoDescription:
      'Speed up or slow down videos from 0.25x to 4x in your browser with synchronized audio tempo adjustment or mute option.',
    keywords: ['video speed changer', 'speed up video', 'slow motion video online', 'timelapse maker'],
    howToUse: [
      'Upload a video clip and check its original runtime.',
      'Select a playback speed multiplier from 0.25x (4× slower) up to 4x (4× faster).',
      'Choose whether to adjust audio tempo in sync or mute audio for silent timelapses.',
      'Click Change Speed, preview the new pacing, and download.',
    ],
    howItWorks:
      'Video frame presentation timestamps are scaled using FFmpeg setpts filter (setpts=(1/speed)*PTS), while audio uses chained atempo filters so pitch stays natural instead of sounding warped.',
    example: {
      title: '2× Fast Product Walkthrough',
      inputSummary: '01:20 recording at 1.0×',
      outputSummary: '00:40 crisp 2.0× clip with pitch-preserved voice',
      notes: 'Speeds up repetitive software steps cleanly.',
    },
    faqs: [
      {
        question: 'How does audio work at 0.25x or 4x speed?',
        answer:
          'FFmpeg atempo handles 0.5×–2.0× per stage, so RajVideoBox automatically chains two filters (e.g., atempo=0.5,atempo=0.5 for 0.25× or atempo=2.0,atempo=2.0 for 4×).',
      },
    ],
    relatedSlugs: ['video-duration-calculator', 'video-frame-rate-calculator', 'video-to-mp3'],
  },
  {
    slug: 'video-thumbnail-extractor',
    name: 'Video Thumbnail Extractor',
    shortDescription: 'Capture sharp PNG, JPEG, or WebP still frames at any timestamp or generate a multi-frame storyboard.',
    categorySlug: 'video-editing-tools',
    categories: ['video-editing-tools', 'thumbnail-cover-tools', 'video-metadata-information'],
    icon: 'Image',
    popular: true,
    engine: 'native-browser',
    supportedFormats: ['MP4', 'WebM', 'MOV', 'OGV'],
    maxFileSizeMB: 1024,
    seoTitle: 'Video Thumbnail Extractor – Capture High-Res Frames Online | RajVideoBox',
    seoDescription:
      'Extract full-resolution PNG, JPG, or WebP thumbnails from any video timestamp instantly using native HTML5 Canvas with zero upload.',
    keywords: ['video thumbnail extractor', 'capture video frame', 'video to jpg', 'youtube thumbnail from video'],
    howToUse: [
      'Load any browser-playable video file (instant—no WASM download required).',
      'Scrub to the exact moment you want using the timeline slider or nudge forward/backward by 0.1s.',
      'Select PNG (lossless), JPEG, or WebP format and click Capture Current Frame, or generate an 8-frame storyboard automatically.',
      'Download individual thumbnails at full native video resolution.',
    ],
    howItWorks:
      'This tool runs purely on native HTML5 Video and 2D Canvas APIs. Seeking to your timestamp draws the exact decoded video frame at its full native pixel width and height onto an offscreen canvas for instant export.',
    example: {
      title: 'YouTube Cover Frame from 4K Footage',
      inputSummary: '3840×2160 MP4 interview',
      outputSummary: '3840×2160 crisp PNG still captured at 00:01:14.3',
      notes: 'Works instantaneously even on large local files since frames are decoded on demand.',
    },
    faqs: [
      {
        question: 'Does this tool reduce the resolution of extracted thumbnails?',
        answer:
          'No. Every frame is exported at the exact native pixel dimensions of your video (e.g., 1920×1080 or 3840×2160).',
      },
    ],
    relatedSlugs: ['video-resolution-checker', 'video-metadata-viewer', 'youtube-video-resizer'],
  },

  // SOCIAL MEDIA VIDEO TOOLS (18–21)
  {
    slug: 'youtube-video-resizer',
    name: 'YouTube Video Resizer',
    shortDescription: 'Resize videos to YouTube 4K, 1080p, 720p (16:9), or YouTube Shorts (9:16) with smart crop or pad.',
    categorySlug: 'social-media-video-tools',
    categories: ['social-media-video-tools', 'video-resize-aspect-ratio'],
    icon: 'Youtube',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'YouTube Video Resizer – 16:9 HD, 4K & Shorts Resizer | RajVideoBox',
    seoDescription:
      'Resize and reframe videos for YouTube 1080p, 720p, 4K landscape, or 1080×1920 YouTube Shorts directly in your browser.',
    keywords: ['youtube video resizer', 'resize video for youtube', 'youtube shorts resizer', '1080p video resizer'],
    howToUse: [
      'Upload your source video clip.',
      'Pick a YouTube format preset: Full HD 1080p (1920×1080), HD 720p (1280×720), YouTube Shorts (1080×1920), or 4K UHD (3840×2160).',
      'Choose how mismatched aspect ratios should fit: Pad with background color (keeps full frame) or Center Crop (fills screen edge-to-edge).',
      'Click Resize for YouTube and download your ready-to-upload MP4.',
    ],
    howItWorks:
      'FFmpeg.wasm applies proportional Lanczos scaling paired with either exact center cropping or centered letterbox/pillarbox padding to produce standard YouTube-compliant MP4 streams.',
    example: {
      title: 'Vertical Phone Clip to YouTube 16:9',
      inputSummary: '1080×1920 vertical clip',
      outputSummary: '1920×1080 Full HD MP4 with deep dark studio pillarboxes',
      notes: 'Prevents awkward player cropping when combining portrait footage into a standard YouTube upload.',
    },
    faqs: [
      {
        question: 'Which resolution is best for YouTube Shorts?',
        answer:
          'YouTube Shorts performs best with vertical 9:16 video at 1080×1920 pixels in MP4 (H.264 + AAC).',
      },
    ],
    relatedSlugs: ['instagram-video-resizer', 'tiktok-video-resizer', 'video-aspect-ratio-calculator'],
  },
  {
    slug: 'instagram-video-resizer',
    name: 'Instagram Video Resizer',
    shortDescription: 'Format videos for Instagram Reels (9:16), Feed Portrait (4:5), Square (1:1), and Landscape posts.',
    categorySlug: 'social-media-video-tools',
    categories: ['social-media-video-tools', 'video-resize-aspect-ratio'],
    icon: 'Instagram',
    popular: true,
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'Instagram Video Resizer – Reels, Stories & Feed 4:5 | RajVideoBox',
    seoDescription:
      'Resize videos for Instagram Reels (1080×1920), Portrait Feed (1080×1350), and Square (1080×1080) with crop or pad options in your browser.',
    keywords: ['instagram video resizer', 'resize video for reels', 'instagram 4:5 video', 'square video converter'],
    howToUse: [
      'Upload your video file.',
      'Choose an Instagram preset: Reels / Stories (1080×1920), Portrait Feed (1080×1350), Square (1080×1080), or Landscape (1080×566).',
      'Select Center Crop to fill the frame or Pad with Color to preserve the entire original scene.',
      'Export and download your Instagram-ready MP4.',
    ],
    howItWorks:
      'The resizer computes exact FFmpeg scale/crop or scale/pad filterchains to hit Instagram recommended 1080px width targets without stretching subjects.',
    example: {
      title: '16:9 Product Clip to Instagram Feed 4:5',
      inputSummary: '1920×1080 widescreen promo',
      outputSummary: '1080×1350 (4:5) center-cropped MP4',
      notes: '4:5 portrait occupies noticeably more vertical feed space on mobile screens than 16:9.',
    },
    faqs: [
      {
        question: 'Why choose 4:5 (1080×1350) for Instagram Feed posts?',
        answer:
          '4:5 is the tallest aspect ratio allowed in the standard Instagram Feed, giving your video maximum visual presence without cropping it to Reels.',
      },
    ],
    relatedSlugs: ['tiktok-video-resizer', 'youtube-video-resizer', 'video-cropper'],
  },
  {
    slug: 'tiktok-video-resizer',
    name: 'TikTok Video Resizer',
    shortDescription: 'Convert landscape or square clips into full-screen 9:16 vertical videos ready for TikTok.',
    categorySlug: 'social-media-video-tools',
    categories: ['social-media-video-tools', 'video-resize-aspect-ratio'],
    icon: 'Smartphone',
    engine: 'ffmpeg',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV'],
    maxFileSizeMB: 300,
    seoTitle: 'TikTok Video Resizer – 9:16 Vertical Video Converter | RajVideoBox',
    seoDescription:
      'Resize any video to TikTok vertical 1080×1920 or 720×1280 (9:16) specification using smart center crop or color padding locally.',
    keywords: ['tiktok video resizer', 'resize video for tiktok', '9:16 vertical video', 'landscape to vertical video'],
    howToUse: [
      'Upload your landscape, square, or vertical video clip.',
      'Choose TikTok Full HD (1080×1920) or Compact HD (720×1280).',
      'Select Center Crop Fill for full-screen immersion or Fit with Background Padding to preserve widescreen footage.',
      'Process locally and download your vertical MP4.',
    ],
    howItWorks:
      'FFmpeg.wasm transforms your footage to an exact 9:16 vertical H.264 MP4 frame with faststart streaming enabled and synchronized AAC audio.',
    example: {
      title: 'YouTube Clip Repurposed for TikTok',
      inputSummary: '1920×1080 (16:9) highlight',
      outputSummary: '1080×1920 (9:16) vertical MP4 ready to post',
      notes: 'Lets creators repurpose horizontal footage into vertical shorts quickly.',
    },
    faqs: [
      {
        question: 'Will my video get stretched when converting 16:9 to 9:16?',
        answer:
          'Never by default. Both Center Crop and Fit with Padding preserve your exact pixel proportions unless you explicitly select Stretch.',
      },
    ],
    relatedSlugs: ['instagram-video-resizer', 'youtube-video-resizer', 'video-cropper'],
  },
  {
    slug: 'video-aspect-ratio-calculator',
    name: 'Video Aspect Ratio Calculator',
    shortDescription: 'Compute simplified ratios, scale dimensions proportionally, and preview cinema & social frames.',
    categorySlug: 'social-media-video-tools',
    categories: ['social-media-video-tools', 'video-resize-aspect-ratio', 'video-metadata-information'],
    icon: 'Ratio',
    engine: 'calculator',
    seoTitle: 'Video Aspect Ratio Calculator – Dimensions & Scaling | RajVideoBox',
    seoDescription:
      'Calculate exact video aspect ratios (16:9, 9:16, 4:5, 21:9), scale pixel widths/heights proportionally, and inspect letterbox areas.',
    keywords: ['video aspect ratio calculator', 'aspect ratio scaler', '16:9 dimensions', '9:16 calculator'],
    howToUse: [
      'Enter any source width and height in pixels (or click a standard preset such as 1920×1080 or 1080×1350).',
      'Read the simplified integer ratio (via GCD), decimal ratio (e.g., 1.78:1), and orientation immediately.',
      'Type a new target width or height in the Proportional Scaler to calculate the matching dimension without distortion.',
      'Copy the formatted dimensions and ratio summary with one click.',
    ],
    howItWorks:
      'The calculator finds the greatest common divisor (GCD) of width and height to simplify exact ratios, then locks that ratio to compute distortion-free scaled resolutions and even-pixel codec recommendations.',
    example: {
      title: 'Scaling 4K DCI Down to 1280px Width',
      inputSummary: '4096×2160 (1.90:1 DCI 4K)',
      outputSummary: '1280×675 → Codec-safe even size: 1280×676',
      notes: 'Highlights when an odd pixel height should be nudged by 1px for H.264 compatibility.',
    },
    faqs: [
      {
        question: 'Why does the calculator show a Codec-Safe Even Dimension?',
        answer:
          'Most video codecs including H.264 and H.265 use 4:2:0 chroma subsampling, which requires both width and height to be divisible by 2.',
      },
    ],
    relatedSlugs: ['video-cropper', 'video-resolution-checker', 'youtube-video-resizer'],
  },

  // VIDEO UTILITY & INFORMATION TOOLS (22–25)
  {
    slug: 'video-metadata-viewer',
    name: 'Video Metadata Viewer',
    shortDescription: 'Inspect file specs, container atoms, dimensions, duration, aspect ratio, and estimated bitrate locally.',
    categorySlug: 'video-metadata-information',
    categories: ['video-metadata-information'],
    icon: 'FileSearch',
    popular: true,
    engine: 'native-browser',
    supportedFormats: ['MP4', 'MOV', 'WebM', 'MKV', 'OGV', 'AVI'],
    maxFileSizeMB: 2048,
    seoTitle: 'Video Metadata Viewer – Inspect Video Specs Locally | RajVideoBox',
    seoDescription:
      'View video file metadata, container brands, dimensions, duration, aspect ratio, and average bitrate locally without uploading files.',
    keywords: ['video metadata viewer', 'inspect video file', 'video info checker', 'mp4 metadata', 'codec inspector'],
    howToUse: [
      'Drop any local video file into the inspection zone (reads headers instantly without uploading).',
      'Review core technical specifications: resolution, duration, aspect ratio, average overall bitrate, file size, MIME type, and container signatures.',
      'Inspect detected MP4/QuickTime binary container brands and top-level boxes where available.',
      'Copy the complete technical report as plain text or JSON.',
    ],
    howItWorks:
      'RajVideoBox combines native browser media decoding metadata with a fast client-side binary header reader that inspects the first 256 KB of MP4/MOV/WebM files for container brands (ftyp) and box structure.',
    example: {
      title: 'Inspecting an Unknown Client Deliverable',
      inputSummary: 'campaign_final.mov (142.8 MB)',
      outputSummary: '3840×2160 · 16:9 · 00:00:54.2 · ~21.08 Mbps · QuickTime (qt)',
      notes: 'Verifies whether a delivery matches client specs before publishing.',
    },
    faqs: [
      {
        question: 'Can this tool inspect large 2 GB video files quickly?',
        answer:
          'Yes. It reads only the media metadata and initial binary container header bytes locally rather than loading the entire file into memory.',
      },
    ],
    relatedSlugs: ['video-resolution-checker', 'video-thumbnail-extractor', 'video-bitrate-calculator'],
  },
  {
    slug: 'video-duration-calculator',
    name: 'Video Duration Calculator',
    shortDescription: 'Sum or subtract multiple clip lengths, calculate total runtime, and preview speed-adjusted watch time.',
    categorySlug: 'video-metadata-information',
    categories: ['video-metadata-information'],
    icon: 'Clock',
    engine: 'calculator',
    seoTitle: 'Video Duration Calculator – Add Clip Lengths & Watch Time | RajVideoBox',
    seoDescription:
      'Add or subtract multiple video durations in HH:MM:SS, compute total playlist length, and check watch time at 1.25x, 1.5x, or 2x speed.',
    keywords: ['video duration calculator', 'add video lengths', 'playlist length calculator', 'watch time at 1.5x'],
    howToUse: [
      'Add each video clip or chapter with its label and hours, minutes, and seconds (or switch an entry to subtract).',
      'Check the live total runtime in HH:MM:SS, total seconds, total minutes, and frame count at your chosen FPS.',
      'Compare playback time at 0.75×, 1.25×, 1.5×, 1.75×, and 2× speeds to see exact minutes saved.',
      'Copy the full breakdown summary to your clipboard.',
    ],
    howItWorks:
      'Every clip entry is converted to exact total seconds, summed (or subtracted), and formatted back into normalized timecode plus speed-adjusted runtime projections.',
    example: {
      title: '5-Lesson Video Course Module',
      inputSummary: '06:15 + 09:42 + 11:08 + 07:30 + 05:25',
      outputSummary: 'Total: 00:40:00 (2,400 sec) · At 1.5×: 00:26:40 (13m 20s saved)',
      notes: 'Useful for course creators, YouTube playlists, and broadcast run-of-show timing.',
    },
    faqs: [
      {
        question: 'Can I subtract an intro or commercial break from my total?',
        answer:
          'Yes. Toggle any row between Add (+) and Subtract (−) to calculate net active runtime.',
      },
    ],
    relatedSlugs: ['video-frame-rate-calculator', 'video-bitrate-calculator', 'video-speed-changer'],
  },
  {
    slug: 'video-frame-rate-calculator',
    name: 'Video Frame Rate Calculator',
    shortDescription: 'Convert frames to SMPTE timecode, calculate duration at any FPS, and plan slow-motion ratios.',
    categorySlug: 'video-metadata-information',
    categories: ['video-metadata-information'],
    icon: 'Activity',
    engine: 'calculator',
    seoTitle: 'Video Frame Rate Calculator – FPS, Timecode & Slow-Mo | RajVideoBox',
    seoDescription:
      'Convert between frame counts, seconds, and SMPTE timecode across 23.976–240 fps, and calculate slow-motion clip duration.',
    keywords: ['video frame rate calculator', 'fps to timecode', 'frames to seconds', 'slow motion fps calculator'],
    howToUse: [
      'Select your timeline frame rate (23.976, 24, 25, 29.97, 30, 50, 60, 120, or 240 fps).',
      'Switch between Frames → Duration & Timecode, Duration → Total Frames, or Slow-Motion Planner.',
      'In Slow-Motion Planner, enter your camera shooting FPS (e.g., 120 fps), timeline FPS (e.g., 24 fps), and recorded clip length.',
      'Copy the calculated timecode, frame count, or slow-motion playback percentage.',
    ],
    howItWorks:
      'Uses exact rational frame timing (e.g., 24000/1001 for 23.976 fps and 30000/1001 for 29.97 fps) to compute SMPTE timecode, frame totals, and slow-motion stretch factors.',
    example: {
      title: '120 fps B-Roll on a 24 fps Cinema Timeline',
      inputSummary: '8 seconds shot at 120 fps · Export timeline: 24 fps',
      outputSummary: '20% playback speed (5.0× slower) · Final duration: 00:00:40:00 (960 frames)',
      notes: 'Tells editors the exact speed percentage to type into their timeline.',
    },
    faqs: [
      {
        question: 'What is the difference between 24 fps and 23.976 fps?',
        answer:
          '24 fps is exact cinema film rate, whereas 23.976 fps (24000/1001) is the NTSC broadcast-compatible rate used by most digital cameras.',
      },
    ],
    relatedSlugs: ['video-duration-calculator', 'video-speed-changer', 'video-bitrate-calculator'],
  },
  {
    slug: 'video-resolution-checker',
    name: 'Video Resolution Checker',
    shortDescription: 'Check exact pixel dimensions, HD/Full HD/4K quality tier, orientation, and social platform readiness.',
    categorySlug: 'video-metadata-information',
    categories: ['video-metadata-information'],
    icon: 'MonitorCheck',
    engine: 'native-browser',
    supportedFormats: ['MP4', 'WebM', 'MOV', 'OGV'],
    maxFileSizeMB: 2048,
    seoTitle: 'Video Resolution Checker – Verify HD, 1080p & 4K Online | RajVideoBox',
    seoDescription:
      'Instantly check the exact width, height, megapixel frame size, HD/4K classification, and platform readiness of any video locally.',
    keywords: ['video resolution checker', 'check video resolution', 'is my video 4k', 'check video dimensions'],
    howToUse: [
      'Drop or choose a video file from your device.',
      'View its exact native width × height, quality classification (SD, HD 720p, Full HD 1080p, QHD 1440p, 4K UHD, or 8K), and pixel count immediately.',
      'Check the Platform Readiness Matrix for YouTube, Instagram Reels, Instagram Feed, TikTok, and LinkedIn.',
      'Copy the resolution report or jump directly to the matching resizer tool if adjustments are needed.',
    ],
    howItWorks:
      'The browser decodes only the video header via an in-memory HTML5 video element to read natural videoWidth and videoHeight immediately—with zero file uploads and instant results.',
    example: {
      title: 'Checking Smartphone Export Quality',
      inputSummary: 'vacation_clip.mp4',
      outputSummary: '3840 × 2160 · 4K UHD (8.29 MP/frame) · 16:9 Landscape · Ready for YouTube 4K',
      notes: 'Quickly confirms whether a messaging app downscaled your footage before you publish it.',
    },
    faqs: [
      {
        question: 'Does checking resolution re-encode or alter my file?',
        answer:
          'No. It is strictly read-only and finishes in a fraction of a second inside your browser.',
      },
    ],
    relatedSlugs: ['video-metadata-viewer', 'video-aspect-ratio-calculator', 'youtube-video-resizer'],
  },
];

export const TOOLS: VideoToolMeta[] = [...EXISTING_TOOLS, ...NEW_TOOLS];

export function getToolBySlug(slug: string): VideoToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): VideoToolMeta[] {
  return TOOLS.filter((t) => t.categories.includes(categorySlug));
}

export function getPopularTools(): VideoToolMeta[] {
  return TOOLS.filter((t) => t.popular);
}

export function getNewTools(): VideoToolMeta[] {
  return TOOLS.filter((t) => t.isNew);
}

export function getFeaturedTools(): VideoToolMeta[] {
  const order = ['video-trimmer', 'video-merger', 'video-to-gif', 'youtube-video-resizer'];
  return order
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is VideoToolMeta => Boolean(t));
}
