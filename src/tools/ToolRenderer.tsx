import {
  VideoAspectRatioCalculatorTool,
  VideoBitrateCalculatorTool,
  VideoDurationCalculatorTool,
  VideoFrameRateCalculatorTool,
} from './CalculatorTools';
import {
  Mp4CompressorTool,
  VideoCompressorTool,
  VideoSizeReducerTool,
} from './CompressionTools';
import {
  PairVideoConverterTool,
  VideoConverterTool,
  VideoToGifTool,
  VideoToMp3Tool,
  VideoToWebmTool,
} from './ConverterTools';
import {
  VideoCropperTool,
  VideoCutterTool,
  VideoMergerTool,
  VideoRotatorTool,
  VideoSpeedChangerTool,
  VideoTrimmerTool,
} from './EditorTools';
import {
  VideoMetadataViewerTool,
  VideoResolutionCheckerTool,
  VideoThumbnailExtractorTool,
} from './InspectionTools';
import {
  InstagramVideoResizerTool,
  TiktokVideoResizerTool,
  YoutubeVideoResizerTool,
} from './SocialResizerTools';
import {
  AudioVideoDurationCheckerTool,
  GifFrameExtractorTool,
  GifResizerTool,
  ScreenRecorderTool,
  VideoEffectsAdjusterTool,
  VideoMuterTool,
  WebcamRecorderTool,
} from './AdvancedVideoTools';
import {
  CaptionFormatterTool,
  SlowMotionCalculatorTool,
  SrtEditorTool,
  SubtitleMergerTool,
  ThumbnailResizerTool,
  VideoCompressionEstimatorTool,
  VideoFileOrganizerTool,
  VideoScriptBuilderTool,
  VideoThumbnailMakerTool,
  VideoTitleDescriptionBuilderTool,
} from './CreatorMediaTools';

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    // Video Compression Tools
    case 'video-compressor':
      return <VideoCompressorTool />;
    case 'mp4-compressor':
      return <Mp4CompressorTool />;
    case 'video-size-reducer':
      return <VideoSizeReducerTool />;
    case 'video-bitrate-calculator':
      return <VideoBitrateCalculatorTool />;
    case 'video-compression-estimator':
      return <VideoCompressionEstimatorTool />;

    // Video Converter Tools
    case 'video-converter':
      return <VideoConverterTool />;
    case 'mp4-to-mov':
      return <PairVideoConverterTool direction="mp4-to-mov" />;
    case 'mov-to-mp4':
      return <PairVideoConverterTool direction="mov-to-mp4" />;
    case 'video-to-gif':
      return <VideoToGifTool />;
    case 'video-to-mp3':
      return <VideoToMp3Tool />;
    case 'video-to-webm':
      return <VideoToWebmTool />;

    // Video Editing Tools
    case 'video-trimmer':
      return <VideoTrimmerTool />;
    case 'video-cutter':
      return <VideoCutterTool />;
    case 'video-merger':
      return <VideoMergerTool />;
    case 'video-cropper':
      return <VideoCropperTool />;
    case 'video-rotator':
      return <VideoRotatorTool />;
    case 'video-speed-changer':
      return <VideoSpeedChangerTool />;
    case 'video-thumbnail-extractor':
      return <VideoThumbnailExtractorTool />;

    // Download & Utilities
    case 'video-file-organizer':
      return <VideoFileOrganizerTool />;

    // Thumbnail & Cover
    case 'video-thumbnail-maker':
      return <VideoThumbnailMakerTool />;
    case 'thumbnail-resizer':
      return <ThumbnailResizerTool />;

    // Subtitle & Caption
    case 'srt-editor':
      return <SrtEditorTool />;
    case 'subtitle-merger':
      return <SubtitleMergerTool />;
    case 'caption-formatter':
      return <CaptionFormatterTool />;

    // Audio & Video
    case 'video-muter':
      return <VideoMuterTool />;
    case 'audio-video-duration-checker':
      return <AudioVideoDurationCheckerTool />;

    // Effects & Filters
    case 'video-effects-adjuster':
      return <VideoEffectsAdjusterTool />;

    // Screen Recording
    case 'screen-recorder':
      return <ScreenRecorderTool />;
    case 'webcam-recorder':
      return <WebcamRecorderTool />;

    // Video Speed
    case 'slow-motion-calculator':
      return <SlowMotionCalculatorTool />;

    // GIF & Animation
    case 'gif-resizer':
      return <GifResizerTool />;
    case 'gif-frame-extractor':
      return <GifFrameExtractorTool />;

    // AI & Creator Templates
    case 'video-script-builder':
      return <VideoScriptBuilderTool />;
    case 'video-title-description-builder':
      return <VideoTitleDescriptionBuilderTool />;

    // Social Media Video Tools
    case 'youtube-video-resizer':
      return <YoutubeVideoResizerTool />;
    case 'instagram-video-resizer':
      return <InstagramVideoResizerTool />;
    case 'tiktok-video-resizer':
      return <TiktokVideoResizerTool />;
    case 'video-aspect-ratio-calculator':
      return <VideoAspectRatioCalculatorTool />;

    // Video Utility & Information Tools
    case 'video-metadata-viewer':
      return <VideoMetadataViewerTool />;
    case 'video-duration-calculator':
      return <VideoDurationCalculatorTool />;
    case 'video-frame-rate-calculator':
      return <VideoFrameRateCalculatorTool />;
    case 'video-resolution-checker':
      return <VideoResolutionCheckerTool />;

    default:
      return null;
  }
}
