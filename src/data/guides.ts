export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface VideoGuide {
  slug: string;
  title: string;
  shortDescription: string;
  topic: 'Editing' | 'Formats & Quality' | 'Optimization' | 'Publishing';
  readTime: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  sections: GuideSection[];
  relatedToolSlugs: string[];
}

export const VIDEO_GUIDES: VideoGuide[] = [
  {
    slug: 'video-editing-basics',
    title: 'Video Editing Basics',
    shortDescription:
      'Learn the core workflow of trimming, cutting, sequencing, audio cleanup, and exporting clean videos without heavy software.',
    topic: 'Editing',
    readTime: '6 min read',
    seoTitle: 'Video Editing Basics – Complete Beginner Guide | RajVideoBox',
    seoDescription:
      'Understand the essential stages of video editing: cutting dead air, sequencing clips, balancing audio, framing, and exporting clean web-ready videos.',
    intro:
      'Good editing removes friction between your message and your viewer. Whether you are preparing a tutorial, product walkthrough, or short social clip, following a repeatable sequence keeps your edits tight and predictable.',
    sections: [
      {
        heading: '1. Start With a Rough Cut',
        paragraphs: [
          'Review your raw clips once from start to finish and remove unusable takes, long pauses, and accidental camera shakes before worrying about polish.',
          'Tight pacing makes more difference than complex transitions. A clear straight cut keeps attention focused on what is happening on screen.',
        ],
        bullets: [
          'Trim silent gaps at the beginning and end of each clip.',
          'Remove repeated sentences or stumble restarts cleanly.',
          'Keep shots only as long as they deliver useful visual information.',
        ],
      },
      {
        heading: '2. Merge and Sequence Clips Logically',
        paragraphs: [
          'Arrange clips in an order that matches how a viewer learns: context first, main demonstration second, and closing takeaway last.',
          'When combining clips from different cameras or phones, match orientation and aspect ratio early so the merged timeline looks consistent.',
        ],
      },
      {
        heading: '3. Fix Framing, Orientation, and Audio Early',
        paragraphs: [
          'Rotate sideways smartphone recordings, crop out distracting edges, and remove unwanted background noise or silence entire B-roll tracks before final encoding.',
          'Clean audio matters as much as sharp visuals—viewers forgive mild grain far faster than muffled or clipping sound.',
        ],
        tip: 'Always keep an untouched copy of your original recording before trimming, cropping, or re-encoding.',
      },
    ],
    relatedToolSlugs: ['video-trimmer', 'video-cutter', 'video-merger', 'video-cropper', 'video-rotator'],
  },
  {
    slug: 'video-formats-explained',
    title: 'Video Formats Explained',
    shortDescription:
      'Compare MP4, MOV, WebM, MKV, and AVI containers alongside codecs like H.264, VP9, and AAC to choose the right format every time.',
    topic: 'Formats & Quality',
    readTime: '7 min read',
    seoTitle: 'Video Formats Explained – MP4, MOV, WebM, MKV & AVI | RajVideoBox',
    seoDescription:
      'Learn the difference between video containers and codecs, and see when to use MP4, MOV, WebM, MKV, or AVI for editing, sharing, and web playback.',
    intro:
      'A video file extension such as .mp4 or .mov describes the container—the wrapper holding video, audio, subtitles, and metadata. Inside that wrapper sit the actual video and audio codecs that compress the media.',
    sections: [
      {
        heading: 'Common Video Containers Compared',
        paragraphs: [
          'Choosing the right container prevents playback errors across browsers, messaging apps, and editing suites.',
        ],
        bullets: [
          'MP4 (.mp4): Best universal compatibility across phones, browsers, smart TVs, YouTube, and social platforms—usually paired with H.264 video and AAC audio.',
          'MOV (.mov): Apple QuickTime container common in iPhone and macOS workflows; great for editing, often larger than web-optimized MP4.',
          'WebM (.webm): Open web format using VP8/VP9/AV1 video and Opus/Vorbis audio; ideal for fast HTML5 website embeds.',
          'MKV (.mkv): Flexible archiving container supporting multiple audio and subtitle tracks; not supported directly by every browser or mobile gallery.',
          'AVI (.avi): Legacy container still found in older recordings; typically produces larger files than modern MP4 or WebM.',
        ],
      },
      {
        heading: 'Container vs. Codec',
        paragraphs: [
          'Two .mp4 files can behave very differently if one uses H.264 (broad hardware decoding) and the other uses HEVC/H.265 (smaller files, narrower browser support). When maximum reliability matters, pair MP4 with H.264 (yuv420p) and AAC audio.',
        ],
        tip: 'If a platform rejects your MOV or MKV clip, convert it to MP4 (H.264 + AAC) before uploading.',
      },
    ],
    relatedToolSlugs: ['video-converter', 'mov-to-mp4', 'mp4-to-mov', 'video-to-webm', 'video-metadata-viewer'],
  },
  {
    slug: 'video-resolution-guide',
    title: 'Video Resolution Guide',
    shortDescription:
      'Understand SD, 720p HD, 1080p Full HD, 1440p QHD, and 4K UHD pixel dimensions and pick the right resolution for each screen.',
    topic: 'Formats & Quality',
    readTime: '5 min read',
    seoTitle: 'Video Resolution Guide – 720p, 1080p, 1440p & 4K Explained | RajVideoBox',
    seoDescription:
      'Compare standard video resolutions (480p, 720p, 1080p, 1440p, 4K) by pixel dimensions, clarity, and file size impact.',
    intro:
      'Resolution counts how many individual pixels form each frame of your video. More pixels preserve finer detail on larger screens, while also requiring higher bitrates and more storage.',
    sections: [
      {
        heading: 'Standard Landscape Resolutions (16:9)',
        paragraphs: [
          'Most cameras, monitors, and YouTube videos use these standard pixel dimensions:',
        ],
        bullets: [
          '480p (SD): 854 × 480 — compact previews and low-bandwidth messaging.',
          '720p (HD): 1280 × 720 — crisp enough for mobile viewing and small embeds.',
          '1080p (Full HD): 1920 × 1080 — balanced default for tutorials, social uploads, and web video.',
          '1440p (QHD): 2560 × 1440 — sharper desktop playback and extra room for cropping.',
          '2160p (4K UHD): 3840 × 2160 — four times the pixels of 1080p for large displays and heavy post-production cropping.',
        ],
      },
      {
        heading: 'Vertical Resolutions (9:16)',
        paragraphs: [
          'For Reels, Shorts, and TikTok, width and height flip. Standard Full HD vertical video is 1080 × 1920 pixels—never stretch a 16:9 clip to fill a vertical screen; crop or pad cleanly instead.',
        ],
        tip: 'Upscaling a blurry 720p clip to 4K will not restore lost detail. Match your export resolution to your source footage or smaller.',
      },
    ],
    relatedToolSlugs: ['video-resolution-checker', 'youtube-video-resizer', 'instagram-video-resizer', 'tiktok-video-resizer'],
  },
  {
    slug: 'frame-rate-explained',
    title: 'Frame Rate Explained',
    shortDescription:
      'Know the difference between 24fps, 25fps, 30fps, 50fps, 60fps, and high-speed slow motion so motion stays smooth and natural.',
    topic: 'Formats & Quality',
    readTime: '6 min read',
    seoTitle: 'Frame Rate Explained – 24fps vs 30fps vs 60fps Guide | RajVideoBox',
    seoDescription:
      'Learn how frame rate (fps) affects motion smoothness, file size, PAL/NTSC compatibility, and slow-motion playback.',
    intro:
      'Frame rate measures how many individual still images display each second (fps). Selecting the right frame rate balances motion feel, flicker control under artificial lighting, and encoding size.',
    sections: [
      {
        heading: 'Which Frame Rate Should You Use?',
        paragraphs: [
          'Each standard frame rate serves a distinct visual purpose:',
        ],
        bullets: [
          '24 fps (23.976): Classic cinema cadence with natural motion blur; widely used in storytelling and film-style videos.',
          '25 fps / 50 fps: Standard broadcast rates in PAL regions (Europe, India, Australia, UAE, Singapore) to minimize light flicker with 50 Hz power grids.',
          '29.97 / 30 fps: Common default for web tutorials, talking-head videos, and NTSC regions (USA, Canada, Japan) with 60 Hz lighting.',
          '60 fps (59.94): Extra-smooth motion ideal for gaming, sports, screen captures, and fast camera pans.',
          '120 fps / 240 fps: Captured specifically to slow down cleanly onto a 24 fps, 25 fps, or 30 fps timeline.',
        ],
      },
      {
        heading: 'Impact on File Size and Slow Motion',
        paragraphs: [
          'Doubling frame rate from 30 fps to 60 fps records twice as many frames every second, so higher bitrate is needed to prevent compression blockiness. When slowing footage down, shooting at 60 fps and playing back at 24 fps produces smooth 0.4× slow motion.',
        ],
      },
    ],
    relatedToolSlugs: ['video-frame-rate-calculator', 'slow-motion-calculator', 'video-speed-changer'],
  },
  {
    slug: 'video-bitrate-explained',
    title: 'Video Bitrate Explained',
    shortDescription:
      'Understand how Mbps, CBR, VBR, and CRF control visual clarity, fast-motion sharpness, and final file size.',
    topic: 'Optimization',
    readTime: '6 min read',
    seoTitle: 'Video Bitrate Explained – CBR, VBR, CRF & Mbps Guide | RajVideoBox',
    seoDescription:
      'Learn how video bitrate determines image quality and file size, and compare CBR, VBR, and CRF encoding methods.',
    intro:
      'Bitrate is the amount of data stored for each second of video, typically measured in kilobits per second (kbps) or megabits per second (Mbps). Higher bitrates keep complex textures and rapid movement clean, while lower bitrates shrink files.',
    sections: [
      {
        heading: 'Estimating Target Bitrate From File Size',
        paragraphs: [
          'File size is directly proportional to total bitrate (video + audio) multiplied by duration. Dividing your target megabits by the clip length in seconds gives the exact average bitrate needed to hit an attachment limit.',
        ],
        bullets: [
          'Total Bits = Target File Size (MB) × 8 × 1024 (kilobits).',
          'Total Bitrate (kbps) = Total Bits ÷ Duration (seconds).',
          'Subtract audio bitrate (e.g., 128 kbps AAC) to find your available video bitrate.',
        ],
      },
      {
        heading: 'CBR vs. VBR vs. CRF',
        paragraphs: [
          'Constant Bitrate (CBR) keeps data flow flat and predictable for live streaming. Variable Bitrate (VBR) allocates extra bits to high-motion scenes and saves space on static frames. Constant Rate Factor (CRF) lets the encoder hit a consistent perceived visual quality target automatically.',
        ],
        tip: 'For H.264 MP4 uploads, CRF 20–23 keeps high detail, while CRF 26–30 yields compact shareable files.',
      },
    ],
    relatedToolSlugs: ['video-bitrate-calculator', 'video-compression-estimator', 'video-compressor'],
  },
  {
    slug: 'video-compression-guide',
    title: 'Video Compression Guide',
    shortDescription:
      'Shrink oversized videos for email, chat apps, and fast web loading while preserving readable text and crisp faces.',
    topic: 'Optimization',
    readTime: '6 min read',
    seoTitle: 'Video Compression Guide – Reduce Size Without Ruining Quality | RajVideoBox',
    seoDescription:
      'Practical techniques for compressing MP4, MOV, and WebM videos using CRF quality tuning, resolution scaling, and audio optimization.',
    intro:
      'Uncompressed or camera-native videos often exceed messaging limits and load slowly on mobile networks. Smart lossy compression removes redundant visual data that human eyes barely notice.',
    sections: [
      {
        heading: 'Four Levers That Shrink Video Safely',
        paragraphs: [
          'Combine small adjustments across multiple settings instead of starving bitrate alone:',
        ],
        bullets: [
          'Tune CRF quality: Stepping from CRF 20 to CRF 26–28 often cuts size by 50–70% on phone clips.',
          'Downscale unnecessary 4K: Scaling 2160p down to 1080p or 720p cuts pixel count by 4× to 9×.',
          'Trim unused footage: Cutting dead intro/outro seconds saves pure megabytes with zero quality loss.',
          'Right-size or mute audio: Lowering AAC audio from 320 kbps to 128 kbps (or muting silent background loops) trims extra weight cleanly.',
        ],
      },
      {
        heading: 'Avoiding Over-Compression Artifacts',
        paragraphs: [
          'If compressed footage shows blocky gradients ("macroblocking") or shimmering edges around text, raise quality by lowering the CRF number or scale the resolution down one step so remaining pixels receive enough bitrate.',
        ],
      },
    ],
    relatedToolSlugs: ['video-compressor', 'mp4-compressor', 'video-size-reducer', 'video-muter'],
  },
  {
    slug: 'video-file-size-guide',
    title: 'Video File Size Guide',
    shortDescription:
      'See why some 1-minute clips weigh 12 MB while others exceed 400 MB, and how to plan exact upload sizes in advance.',
    topic: 'Optimization',
    readTime: '5 min read',
    seoTitle: 'Video File Size Guide – Calculate & Plan Upload Sizes | RajVideoBox',
    seoDescription:
      'Learn what controls video file size and how to estimate exact megabyte footprints for YouTube, email, messaging apps, and storage drives.',
    intro:
      'File size surprises happen because two clips with the same duration and resolution can carry vastly different bitrates depending on the camera, codec, frame rate, and scene motion.',
    sections: [
      {
        heading: 'What Actually Drives File Size',
        paragraphs: [
          'Duration sets the multiplier, while bitrate sets the weight per second. A static slide recording compresses tiny even at 1080p, whereas handheld foliage or confetti footage requires far more data per frame.',
        ],
        bullets: [
          'Codec efficiency: H.265/HEVC and VP9 generally require less bitrate than H.264 for comparable detail.',
          'Audio tracks: Stereo 128 kbps AAC adds roughly 0.96 MB per minute.',
          'Frame rate: 60 fps footage typically needs higher bitrate than 30 fps footage.',
        ],
      },
      {
        heading: 'Planning Before You Export',
        paragraphs: [
          'Check your destination cap first—many chat apps restrict attachments to 16 MB or 25 MB—then estimate total megabytes before running a long encode.',
        ],
      },
    ],
    relatedToolSlugs: ['video-compression-estimator', 'video-size-reducer', 'video-bitrate-calculator', 'video-duration-calculator'],
  },
  {
    slug: 'aspect-ratio-guide',
    title: 'Aspect Ratio Guide',
    shortDescription:
      'Master 16:9, 9:16, 4:5, 1:1, and 21:9 aspect ratios so your videos fill screens properly without black bars or awkward cropping.',
    topic: 'Formats & Quality',
    readTime: '5 min read',
    seoTitle: 'Aspect Ratio Guide – 16:9, 9:16, 4:5 & 1:1 Explained | RajVideoBox',
    seoDescription:
      'Compare common video aspect ratios for YouTube, Instagram Reels, TikTok, LinkedIn, and cinema, with exact pixel examples.',
    intro:
      'Aspect ratio is the proportional relationship between width and height. Matching your frame ratio to where viewers watch prevents wasted screen space and keeps important subjects inside the safe zone.',
    sections: [
      {
        heading: 'Common Platform Ratios',
        paragraphs: [
          'Pick your canvas ratio before editing so framing, captions, and overlays stay centered:',
        ],
        bullets: [
          '16:9 Widescreen (1920×1080, 3840×2160): Standard for YouTube, desktop tutorials, TVs, and presentations.',
          '9:16 Vertical (1080×1920): Full-screen portrait format for YouTube Shorts, Instagram Reels, and TikTok.',
          '4:5 Portrait Feed (1080×1350): Tall mobile feed format for Instagram and LinkedIn posts.',
          '1:1 Square (1080×1080): Balanced embed shape for feeds and compact product loops.',
          '21:9 Ultrawide: Cinematic widescreen aesthetic for trailers and showcase edits.',
        ],
      },
      {
        heading: 'Keeping Safe Margins',
        paragraphs: [
          'Vertical platforms place profile names, captions, and action buttons near the bottom and right edges. Keep faces and readable subtitles toward the middle third of the frame.',
        ],
      },
    ],
    relatedToolSlugs: ['video-aspect-ratio-calculator', 'video-cropper', 'youtube-video-resizer', 'instagram-video-resizer'],
  },
  {
    slug: 'video-conversion-guide',
    title: 'Video Conversion Guide',
    shortDescription:
      'Convert videos between MP4, MOV, WebM, GIF, and MP3 safely while minimizing generation loss and sync drift.',
    topic: 'Optimization',
    readTime: '5 min read',
    seoTitle: 'Video Conversion Guide – MP4, MOV, WebM, GIF & MP3 | RajVideoBox',
    seoDescription:
      'Best practices for converting video formats reliably without degrading sharpness, audio clarity, or browser playback compatibility.',
    intro:
      'Converting between formats lets older footage, iPhone MOV files, and screen recordings play smoothly on every target platform—provided you avoid repeated unnecessary re-encodes.',
    sections: [
      {
        heading: 'Best Practices for Clean Conversion',
        paragraphs: [
          'Every lossy re-encode discards a small amount of visual information. Converting once from the highest-quality master preserves the cleanest output.',
        ],
        bullets: [
          'Convert MOV to MP4 (H.264/AAC) when sharing iPhone videos with Windows or Android users.',
          'Convert MP4 to WebM for lightweight, modern web embeds.',
          'Extract MP3 audio directly when only narration, podcasts, or music cues are needed.',
          'Turn short 3–8 second reactions into looping GIFs at lower FPS (10–15 fps) to keep size reasonable.',
        ],
      },
      {
        heading: 'When to Convert vs. Simply Rename',
        paragraphs: [
          'Changing a filename extension from .mkv to .mp4 does not change the internal container or codec and often breaks playback. Use a real transcoder or remuxer instead.',
        ],
      },
    ],
    relatedToolSlugs: ['video-converter', 'mov-to-mp4', 'mp4-to-mov', 'video-to-webm', 'video-to-gif', 'video-to-mp3'],
  },
  {
    slug: 'audio-video-synchronization',
    title: 'Audio and Video Synchronization',
    shortDescription:
      'Diagnose lip-sync drift caused by variable frame rates, mismatched sample rates, and subtitle timing offsets.',
    topic: 'Editing',
    readTime: '6 min read',
    seoTitle: 'Audio and Video Synchronization Guide – Fix Sync Drift | RajVideoBox',
    seoDescription:
      'Understand why audio, video, and subtitle tracks drift out of sync and how to keep recordings aligned cleanly.',
    intro:
      'Few things distract viewers faster than speech arriving half a second before or after lip movement. Sync issues usually trace back to frame-rate mismatch, variable frame-rate phone captures, or shifted caption timestamps.',
    sections: [
      {
        heading: 'Common Causes of Sync Drift',
        paragraphs: [
          'Constant offset stays the same from start to finish, while progressive drift grows worse later in a long clip:',
        ],
        bullets: [
          'Variable Frame Rate (VFR): Smartphones and screen recorders sometimes drop or vary frame timing under heavy load, confusing strict editors.',
          'Audio sample-rate mismatch: Mixing 44.1 kHz music with 48 kHz video audio can introduce subtle drift over long timelines.',
          'Subtitle timestamp offset: Cutting an intro without shifting SRT cue times leaves captions arriving early or late.',
        ],
      },
      {
        heading: 'Quick Fixes That Work',
        paragraphs: [
          'Standardize video audio to 48 kHz AAC, transcode problematic VFR captures to constant frame rate (CFR) MP4 before editing, and use an SRT editor to shift subtitle timestamps in bulk after trimming.',
        ],
      },
    ],
    relatedToolSlugs: ['srt-editor', 'subtitle-merger', 'audio-video-duration-checker', 'video-metadata-viewer'],
  },
  {
    slug: 'video-export-settings',
    title: 'Video Export Settings',
    shortDescription:
      'A practical export checklist covering container, codec, pixel format, frame rate, audio rate, and faststart streaming flags.',
    topic: 'Optimization',
    readTime: '6 min read',
    seoTitle: 'Video Export Settings Guide – Recommended Presets | RajVideoBox',
    seoDescription:
      'Reliable video export settings for YouTube, Instagram Reels, TikTok, websites, and local archiving using MP4, H.264, and AAC.',
    intro:
      'Export settings decide whether your edited master plays crisply on every device or fails to stream smoothly. Using one reliable baseline avoids guesswork.',
    sections: [
      {
        heading: 'Universal Web & Social Export Preset',
        paragraphs: [
          'When no specialist broadcast spec is required, these defaults work almost everywhere:',
        ],
        bullets: [
          'Container: MP4 (.mp4) with faststart web header enabled.',
          'Video Codec: H.264 (libx264) using yuv420p pixel format.',
          'Frame Rate: Match source footage (24, 25, 30, or 60 fps).',
          'Audio: AAC stereo, 48 kHz, 128–192 kbps.',
        ],
      },
      {
        heading: 'Why Faststart Matters',
        paragraphs: [
          'Moving the MP4 index ("moov atom") to the front of the file lets browsers start playback immediately rather than waiting to download the whole clip first.',
        ],
      },
    ],
    relatedToolSlugs: ['mp4-compressor', 'video-converter', 'video-resolution-checker', 'video-metadata-viewer'],
  },
  {
    slug: 'video-quality-optimization',
    title: 'Video Quality Optimization',
    shortDescription:
      'Improve perceived clarity with balanced exposure, contrast, sharpness, clean framing, and noise-free color adjustments.',
    topic: 'Formats & Quality',
    readTime: '5 min read',
    seoTitle: 'Video Quality Optimization – Exposure, Color & Clarity | RajVideoBox',
    seoDescription:
      'Learn practical steps to make everyday videos look cleaner through lighting, color balance, contrast, resolution matching, and gentle compression.',
    intro:
      'True video quality starts with good lighting and sharp focus, then relies on subtle color balancing and careful encoding so highlights do not clip and shadows stay clean.',
    sections: [
      {
        heading: 'Subtle Color Adjustments Go Further',
        paragraphs: [
          'Harsh contrast or heavy saturation quickly produces banding after platform re-compression. Make small adjustments first:',
        ],
        bullets: [
          'Lift slightly dark exposure before boosting contrast.',
          'Keep skin tones natural with restrained saturation changes.',
          'Export once from your original footage rather than stacking repeated exports.',
          'Verify resolution and pixel sharpness before uploading.',
        ],
      },
      {
        heading: 'Checking Quality Before Publishing',
        paragraphs: [
          'Always review your exported clip on both a desktop monitor and a phone screen. Small text that looks legible on a 27-inch display can become unreadable on a handheld feed.',
        ],
      },
    ],
    relatedToolSlugs: ['video-effects-adjuster', 'video-resolution-checker', 'video-compressor', 'video-thumbnail-maker'],
  },
  {
    slug: 'youtube-video-creation-guide',
    title: 'YouTube Video Creation Guide',
    shortDescription:
      'Plan clear 16:9 YouTube videos from hook and script to chaptered descriptions, crisp thumbnails, and readable captions.',
    topic: 'Publishing',
    readTime: '7 min read',
    seoTitle: 'YouTube Video Creation Guide – Script, Thumbnail & Export | RajVideoBox',
    seoDescription:
      'End-to-end guide for creating YouTube videos: scripting hooks, 16:9 resolution sizing, custom thumbnails, chapter timestamps, and SRT captions.',
    intro:
      'Effective YouTube videos solve a viewer’s question early, stay well-paced throughout, and pair accurate titles with clear thumbnails so the right audience clicks and keeps watching.',
    sections: [
      {
        heading: '1. Structure Your Script and Hook',
        paragraphs: [
          'Confirm the topic and promised outcome in the first 10–15 seconds. Organize the main body into clear segments that double as timestamped YouTube chapters.',
        ],
      },
      {
        heading: '2. Design a Readable Thumbnail',
        paragraphs: [
          'Keep thumbnails to 1280 × 720 (16:9), under 2 MB, with one focal subject, high contrast, and 2–4 bold words that complement—rather than repeat—your title.',
        ],
      },
      {
        heading: '3. Add Clean Captions and Chapters',
        paragraphs: [
          'Uploading accurate SRT subtitles helps accessibility, mobile sound-off viewers, and clarity for technical terms. Check total title length so key words stay visible on narrow screens.',
        ],
      },
    ],
    relatedToolSlugs: ['youtube-video-resizer', 'video-thumbnail-maker', 'thumbnail-resizer', 'video-script-builder', 'video-title-description-builder', 'srt-editor'],
  },
  {
    slug: 'short-form-video-creation-guide',
    title: 'Short-Form Video Creation Guide',
    shortDescription:
      'Produce vertical 9:16 Reels, Shorts, and TikTok clips with tight pacing, bold captions, and safe framing margins.',
    topic: 'Publishing',
    readTime: '5 min read',
    seoTitle: 'Short-Form Video Guide – Reels, Shorts & TikTok | RajVideoBox',
    seoDescription:
      'Learn how to format, crop, caption, and pace vertical 9:16 videos for YouTube Shorts, Instagram Reels, and TikTok.',
    intro:
      'Short-form viewers decide within the first second or two whether to keep watching. Crisp vertical framing, quick cuts, and readable captions make every second count.',
    sections: [
      {
        heading: 'Vertical Framing Essentials',
        paragraphs: [
          'Export portrait clips at 1080 × 1920 (9:16). Avoid tiny floating landscape boxes; crop directly toward the active speaker or main focal action.',
        ],
        bullets: [
          'Open immediately with movement, a visual result, or a clear headline.',
          'Keep captions concise and placed above the bottom UI caption zone.',
          'Trim pauses aggressively to preserve steady momentum.',
          'Check clip speed—slight 1.1× tightening can sharpen long talking segments.',
        ],
      },
    ],
    relatedToolSlugs: ['instagram-video-resizer', 'tiktok-video-resizer', 'caption-formatter', 'video-trimmer', 'video-speed-changer'],
  },
  {
    slug: 'screen-recording-guide',
    title: 'Screen Recording Guide',
    shortDescription:
      'Capture crisp tutorials, product walkthroughs, and bug reports right inside your browser with clean audio and tidy layouts.',
    topic: 'Editing',
    readTime: '5 min read',
    seoTitle: 'Screen Recording Guide – Browser Capture & Demo Tips | RajVideoBox',
    seoDescription:
      'Step-by-step tips for recording clean screen demos and webcam tutorials directly in the browser and optimizing exports.',
    intro:
      'Clear screen recordings communicate software steps and bug reports far faster than long text instructions. Preparing your workspace for two minutes makes the final capture look polished.',
    sections: [
      {
        heading: 'Before You Hit Record',
        paragraphs: [
          'Close unrelated browser tabs, pause desktop notifications, and increase interface zoom slightly (110–125%) so buttons and text remain legible on mobile viewers.',
        ],
        bullets: [
          'Choose a specific application window or browser tab instead of the entire desktop when privacy matters.',
          'Test microphone placement to avoid breath pops and keyboard thuds.',
          'Pause for two seconds before and after key actions so trimming is effortless.',
        ],
      },
      {
        heading: 'Converting Browser WebM Recordings',
        paragraphs: [
          'Browser MediaRecorder outputs WebM files efficiently. If an editor or messaging app asks for MP4, convert the finished capture once after trimming.',
        ],
      },
    ],
    relatedToolSlugs: ['screen-recorder', 'webcam-recorder', 'video-converter', 'video-trimmer'],
  },
  {
    slug: 'video-upload-optimization',
    title: 'Video Upload Optimization',
    shortDescription:
      'Prepare faster, cleaner uploads for social platforms, learning portals, and websites by checking specs before hitting publish.',
    topic: 'Publishing',
    readTime: '5 min read',
    seoTitle: 'Video Upload Optimization – Pre-Publish Checklist | RajVideoBox',
    seoDescription:
      'Speed up video uploads and prevent rejection errors with this pre-publish checklist covering formats, dimensions, size caps, and captions.',
    intro:
      'Platforms re-encode almost every video you upload. Delivering a clean, properly sized file shortens upload wait times and avoids harsh double-compression artifacts.',
    sections: [
      {
        heading: 'Pre-Upload Verification Checklist',
        paragraphs: [
          'Run through these quick checks before uploading any finished video:',
        ],
        bullets: [
          'Verify container and resolution match the target platform (e.g., 16:9 1080p for YouTube, 9:16 1080×1920 for Reels/TikTok).',
          'Check file size against destination upload limits.',
          'Verify orientation, audio level, and thumbnail readability.',
          'Attach cleaned SRT/VTT captions for accessibility.',
          'Give the file a descriptive, hyphenated filename.',
        ],
      },
    ],
    relatedToolSlugs: ['video-resolution-checker', 'video-metadata-viewer', 'video-compressor', 'thumbnail-resizer'],
  },
  {
    slug: 'video-storage-and-backup-guide',
    title: 'Video Storage and Backup Guide',
    shortDescription:
      'Organize raw clips, project exports, and thumbnails cleanly with consistent naming and reliable backup habits.',
    topic: 'Publishing',
    readTime: '5 min read',
    seoTitle: 'Video Storage & Backup Guide – Organize Media Files | RajVideoBox',
    seoDescription:
      'Practical folder structures, naming rules, compression archiving choices, and backup habits for video creators.',
    intro:
      'Video libraries grow quickly and become frustrating to search when files stay named IMG_4829.MOV. A simple folder and naming convention saves hours during edits and re-uploads.',
    sections: [
      {
        heading: 'Consistent Naming and Folder Structure',
        paragraphs: [
          'Include the date, project name, and clip role so every asset sorts chronologically without needing extra software.',
        ],
        bullets: [
          'Example format: 2026-12-project-topic_raw-cam1.mp4',
          'Group each project into subfolders: 01_Raw, 02_Audio, 03_Thumbnails, 04_Subtitles, 05_Exports.',
          'Keep original masters separately from compressed sharing copies.',
        ],
      },
      {
        heading: 'Simple Backup Discipline',
        paragraphs: [
          'Follow the 3-2-1 habit whenever footage is irreplaceable: maintain multiple copies across separate storage locations rather than relying on a single drive or browser download folder.',
        ],
      },
    ],
    relatedToolSlugs: ['video-file-organizer', 'video-compression-estimator', 'video-metadata-viewer', 'audio-video-duration-checker'],
  },
  {
    slug: 'copyright-and-video-usage-basics',
    title: 'Copyright and Video Usage Basics',
    shortDescription:
      'Understand ownership basics for video clips, background music, fonts, and stock footage before editing or republishing.',
    topic: 'Publishing',
    readTime: '6 min read',
    seoTitle: 'Copyright & Video Usage Basics for Creators | RajVideoBox',
    seoDescription:
      'An educational overview of copyright basics for creators editing videos, music tracks, graphics, and user-submitted media.',
    intro:
      'Whenever you edit, convert, or publish videos, respecting copyright keeps your channel, website, and projects safe from takedowns and disputes. This guide is educational overview information, not legal advice.',
    sections: [
      {
        heading: 'Only Edit and Publish Media You Have Rights To',
        paragraphs: [
          'Copyright automatically protects original video recordings, songs, photographs, scripts, and graphics from the moment they are created.',
        ],
        bullets: [
          'Use footage you filmed yourself, licensed directly, or obtained under verified royalty-free / Creative Commons terms.',
          'Check music and sound-effect license scopes—some tracks require attribution or exclude commercial use.',
          'Save license receipts or source links inside your project folder alongside raw clips.',
          'Do not rely on short clip lengths or credit disclaimers as automatic permission to reuse protected work.',
        ],
        tip: 'For commercial projects or disputed rights, consult a qualified intellectual property attorney in your jurisdiction.',
      },
    ],
    relatedToolSlugs: ['video-muter', 'video-file-organizer', 'video-trimmer', 'video-metadata-viewer'],
  },
];

export function getGuideBySlug(slug: string): VideoGuide | undefined {
  return VIDEO_GUIDES.find((g) => g.slug === slug);
}

export const GUIDE_TOPICS = [
  'All',
  'Editing',
  'Formats & Quality',
  'Optimization',
  'Publishing',
] as const;
