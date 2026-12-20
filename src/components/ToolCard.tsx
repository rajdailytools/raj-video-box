import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategoryBySlug } from '../data/categories';
import { VideoToolMeta } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: VideoToolMeta;
  saved?: boolean;
  onToggleSave?: (slug: string) => void;
  variant?: 'default' | 'featured';
}

export function ToolCard({ tool, saved = false, onToggleSave, variant = 'default' }: ToolCardProps) {
  const category = getCategoryBySlug(tool.categorySlug);
  const engineLabel =
    tool.engine === 'ffmpeg'
      ? 'FFmpeg Local'
      : tool.engine === 'native-browser'
        ? 'Instant Local'
        : 'Calculator';

  if (variant === 'featured') {
    return (
      <div className="group relative flex items-center gap-3.5 rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 shadow-[0_10px_28px_-14px_rgba(16,27,61,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9333EA]/60">
        <Link
          to={`/tools/${tool.slug}`}
          className={`rvb-gloss flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
            category?.gradientClass || 'from-[#9333EA] to-[#0EA5E9]'
          } text-white shadow-md transition-transform duration-200 group-hover:scale-105`}
          aria-label={`Open ${tool.name}`}
        >
          <ToolIcon name={tool.icon} className="h-7 w-7 relative z-10" />
        </Link>

        <Link to={`/tools/${tool.slug}`} className="min-w-0 flex-1 pr-2">
          <h3 className="text-[15px] font-bold text-[#101B3D] dark:text-white truncate group-hover:text-[#9333EA] dark:group-hover:text-[#22D3EE] transition-colors">
            {tool.name}
          </h3>
          <p className="mt-0.5 text-xs text-[#5B688A] dark:text-[#9AB0D1] line-clamp-2 leading-snug">
            {tool.shortDescription}
          </p>
        </Link>

        <Link
          to={`/tools/${tool.slug}`}
          aria-label={`Go to ${tool.name}`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FACC15] to-[#F59E0B] text-[#101B3D] shadow-sm transition-transform duration-200 group-hover:scale-110"
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 shadow-[0_8px_26px_-18px_rgba(16,27,61,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9333EA]/55 dark:hover:border-[#06B6D4]/60">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <Link
            to={`/tools/${tool.slug}`}
            className={`rvb-gloss flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${
              category?.gradientClass || 'from-[#9333EA] to-[#0EA5E9]'
            } text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5 relative z-10" />
          </Link>

          <div className="flex items-center gap-1.5">
            {tool.isNew && (
              <span className="text-[11px] font-bold text-[#9333EA] dark:text-[#22D3EE]">
                New
              </span>
            )}
            {onToggleSave && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onToggleSave(tool.slug);
                }}
                aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#EC4899]/40 bg-[#EC4899]/10 text-[#EC4899]'
                    : 'border-[#E2ECF7] dark:border-[#1E3456] text-[#7B88A8] hover:text-[#EC4899]'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        <Link to={`/tools/${tool.slug}`} className="block focus-visible:outline-none">
          <h3 className="text-[16px] font-bold text-[#101B3D] dark:text-white group-hover:text-[#9333EA] dark:group-hover:text-[#22D3EE] transition-colors">
            {tool.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5B688A] dark:text-[#9AB0D1] line-clamp-2">
            {tool.shortDescription}
          </p>
        </Link>
      </div>

      <Link
        to={`/tools/${tool.slug}`}
        className="mt-4 pt-3.5 border-t border-[#E6EEF7] dark:border-[#1E3456] flex items-center justify-between gap-2 text-xs text-[#5B688A] dark:text-[#9AB0D1]"
      >
        <span className="flex items-center gap-1.5 min-w-0">
          <span className="truncate">{category?.shortName ?? 'Video Tool'}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono shrink-0">{engineLabel}</span>
        </span>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#101B3D] shrink-0 transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </div>
  );
}
