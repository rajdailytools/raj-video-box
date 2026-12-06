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

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    // Video Compression Tools (1–4)
    case 'video-compressor':
      return <VideoCompressorTool />;
    case 'mp4-compressor':
      return <Mp4CompressorTool />;
    case 'video-size-reducer':
      return <VideoSizeReducerTool />;
    case 'video-bitrate-calculator':
      return <VideoBitrateCalculatorTool />;

    // Video Converter Tools (5–10)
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

    // Video Editing Tools (11–17)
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

    // Social Media Video Tools (18–21)
    case 'youtube-video-resizer':
      return <YoutubeVideoResizerTool />;
    case 'instagram-video-resizer':
      return <InstagramVideoResizerTool />;
    case 'tiktok-video-resizer':
      return <TiktokVideoResizerTool />;
    case 'video-aspect-ratio-calculator':
      return <VideoAspectRatioCalculatorTool />;

    // Video Utility & Information Tools (22–25)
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
