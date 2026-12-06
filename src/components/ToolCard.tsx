import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategoryBySlug } from '../data/categories';
import { VideoToolMeta } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: VideoToolMeta;
}

export function ToolCard({ tool }: ToolCardProps) {
  const category = getCategoryBySlug(tool.categorySlug);
  const engineLabel =
    tool.engine === 'ffmpeg'
      ? 'FFmpeg Local'
      : tool.engine === 'native-browser'
        ? 'Instant Local'
        : 'Calculator';

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/45 dark:hover:border-[#A855F7]/50 hover:shadow-[0_12px_30px_-14px_rgba(124,58,237,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/12 via-[#A855F7]/10 to-[#F43F5E]/12 dark:from-[#7C3AED]/25 dark:to-[#F43F5E]/20 text-[#7C3AED] dark:text-[#C084FC] transition-transform duration-200 group-hover:scale-105">
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#77738A] dark:text-[#A7A2BD] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7C3AED] dark:group-hover:text-[#A855F7]" />
        </div>

        <h3 className="text-[16px] font-bold text-[#171426] dark:text-[#F4F2FA] group-hover:text-[#7C3AED] dark:group-hover:text-[#C084FC] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#77738A] dark:text-[#A7A2BD] line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      {/* Quiet unboxed metadata line (Zero-Pill Discipline) */}
      <div className="mt-4 pt-3.5 border-t border-[#EAE7F2]/80 dark:border-[#2B2542]/80 flex items-center gap-2 text-xs text-[#77738A] dark:text-[#A7A2BD]">
        <span className="truncate">{category?.shortName ?? 'Video Tool'}</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono shrink-0">{engineLabel}</span>
      </div>
    </Link>
  );
}
