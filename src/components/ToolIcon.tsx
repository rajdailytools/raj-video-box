import {
  Activity,
  ArrowRightLeft,
  Calculator,
  Clapperboard,
  Clock,
  Crop,
  FileSearch,
  FileVideo,
  Film,
  Gauge,
  Globe,
  HardDrive,
  Image,
  Info,
  Instagram,
  Layers,
  Maximize2,
  Minimize2,
  MonitorCheck,
  Music,
  Ratio,
  RefreshCw,
  RotateCw,
  Scissors,
  Share2,
  Slice,
  Sliders,
  Smartphone,
  Video,
  Youtube,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  Activity,
  ArrowRightLeft,
  Calculator,
  Clapperboard,
  Clock,
  Crop,
  FileSearch,
  FileVideo,
  Film,
  Gauge,
  Globe,
  HardDrive,
  Image,
  Info,
  Instagram,
  Layers,
  Maximize2,
  Minimize2,
  MonitorCheck,
  Music,
  Ratio,
  RefreshCw,
  RotateCw,
  Scissors,
  Share2,
  Slice,
  Sliders,
  Smartphone,
  Video,
  Youtube,
};

interface ToolIconProps extends LucideProps {
  name: string;
}

export function ToolIcon({ name, ...props }: ToolIconProps) {
  const IconComp = ICON_MAP[name] || Video;
  return <IconComp {...props} />;
}
