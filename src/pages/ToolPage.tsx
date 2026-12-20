import { ChevronDown, ChevronRight, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
  useIsDesktopViewport,
} from '../components/AdsterraAds';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { getCategoryBySlug } from '../data/categories';
import { getToolBySlug, TOOLS, VideoToolMeta } from '../data/tools';
import {
  buildBreadcrumbSchema,
  buildSoftwareAppSchema,
  useSeo,
} from '../hooks/useSeo';
import { ToolRenderer } from '../tools/ToolRenderer';

interface ToolPageProps {
  onRecordRecent: (slug: string) => void;
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

export function ToolPage({ onRecordRecent, savedSlugs, onToggleSave }: ToolPageProps) {
  const { slug = '' } = useParams();
  const tool = getToolBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isDesktop = useIsDesktopViewport(1024);
  const isBookmarked = tool ? savedSlugs.includes(tool.slug) : false;

  useEffect(() => {
    if (tool) {
      onRecordRecent(tool.slug);
      setOpenFaq(0);
    }
  }, [tool, onRecordRecent]);

  const category = tool ? getCategoryBySlug(tool.categorySlug) : undefined;

  useSeo({
    title: tool ? tool.seoTitle : '404 – Tool Not Found | RajVideoBox',
    description: tool
      ? tool.seoDescription
      : 'The requested video tool does not exist on RajVideoBox.',
    canonicalPath: tool ? `/tools/${tool.slug}` : '',
    robots: tool ? 'index, follow' : 'noindex, nofollow',
    jsonLd: tool
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            {
              name: category?.name || 'All Tools',
              path: category ? `/category/${category.slug}` : '/all-tools',
            },
            { name: tool.name, path: `/tools/${tool.slug}` },
          ]),
          buildSoftwareAppSchema(
            `${tool.name} – RajVideoBox`,
            tool.seoDescription,
            `/tools/${tool.slug}`,
            category?.name || 'Video Tools'
          ),
        ]
      : [],
  });

  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA]">
          Video tool not found
        </h1>
        <p className="text-[#77738A] dark:text-[#A7A2BD]">
          The requested tool link does not match any of the {TOOLS.length} tools on RajVideoBox.
        </p>
        <div className="pt-2">
          <Link
            to="/all-tools"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            Browse All {TOOLS.length} Video Tools
          </Link>
        </div>
      </div>
    );
  }

  const relatedTools = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is VideoToolMeta => Boolean(t));

  const engineSummary =
    tool.engine === 'ffmpeg'
      ? 'Local FFmpeg.wasm Engine'
      : tool.engine === 'native-browser'
        ? 'Instant Native Browser Engine'
        : 'Instant Precision Calculator';

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#77738A] dark:text-[#A7A2BD]">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        {category && (
          <>
            <Link
              to={`/category/${category.slug}`}
              className="hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          </>
        )}
        <span className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{tool.name}</span>
      </nav>

      {/* Tool Header */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className={`rvb-gloss flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${category?.gradientClass || 'from-[#9333EA] to-[#0EA5E9]'} text-white shadow-[0_12px_26px_-8px_rgba(124,58,237,0.5)] shrink-0`}>
            <ToolIcon name={tool.icon} className="h-7 w-7 relative z-10" />
          </div>
          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B3D] dark:text-[#F4F2FA]">
              {tool.name}
            </h1>
            <p className="text-base leading-relaxed text-[#5B688A] dark:text-[#A7A2BD] max-w-3xl">
              {tool.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B688A] dark:text-[#A7A2BD]">
              <span className="font-mono text-[#7C3AED] dark:text-[#22D3EE] font-medium">
                {engineSummary}
              </span>
              {tool.supportedFormats && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">Formats: {tool.supportedFormats.join(', ')}</span>
                </>
              )}
              {tool.maxFileSizeMB && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">Max size: {tool.maxFileSizeMB} MB</span>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(tool.slug)}
          aria-pressed={isBookmarked}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer self-start ${
            isBookmarked
              ? 'border-[#EC4899]/50 bg-[#EC4899]/10 text-[#EC4899]'
              : 'border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] text-[#101B3D] dark:text-white hover:border-[#EC4899]/50'
          }`}
        >
          <Heart className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          {isBookmarked ? 'Saved' : 'Save Tool'}
        </button>
      </header>

      {/* Interactive Tool Workbench */}
      <section
        aria-label={`${tool.name} workspace`}
        className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-5 sm:p-8 shadow-[0_18px_50px_-28px_rgba(23,20,38,0.12)]"
      >
        <ToolRenderer key={tool.slug} slug={tool.slug} />
      </section>

      {/* How to Use & How It Works + Desktop Right Sidebar Ad */}
      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10 pt-2">
        <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-12 gap-8">
          <section className="md:col-span-7 space-y-5">
            <h2 className="text-2xl font-bold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
              How to Use {tool.name}
            </h2>
            <ol className="space-y-4">
              {tool.howToUse.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 font-mono text-xs font-bold text-[#7C3AED] dark:text-[#C084FC] shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="md:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <h2 className="text-2xl font-bold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
                How It Works
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
                {tool.howItWorks}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5 space-y-2.5">
              <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                Practical Example · {tool.example.title}
              </p>
              <div className="space-y-1 font-mono text-xs tabular-nums">
                <p className="text-[#77738A] dark:text-[#A7A2BD]">
                  Input: <span className="text-[#171426] dark:text-[#F4F2FA]">{tool.example.inputSummary}</span>
                </p>
                <p className="text-[#77738A] dark:text-[#A7A2BD]">
                  Output:{' '}
                  <span className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    {tool.example.outputSummary}
                  </span>
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#77738A] dark:text-[#A7A2BD] pt-1">
                {tool.example.notes}
              </p>
            </div>
          </section>
        </div>

        {/* Desktop Right Sidebar: 300x250_1 */}
        {isDesktop && (
          <div className="w-[300px] shrink-0 lg:sticky lg:top-24">
            <AdsterraBanner300x250 />
          </div>
        )}
      </div>

      {/* Mobile & Tablet Content Placement: 320x50_1 */}
      {!isDesktop && (
        <div className="py-2">
          <AdsterraBanner320x50 />
        </div>
      )}

      {/* Tool-Specific FAQ */}
      <section className="space-y-5 pt-4 border-t border-[#EAE7F2] dark:border-[#2B2542]">
        <h2 className="text-2xl font-bold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#EAE7F2] dark:divide-[#2B2542] rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]">
          {tool.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#77738A] transition-transform duration-150 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5 pt-4 border-t border-[#EAE7F2] dark:border-[#2B2542]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
              Related Video Tools
            </h2>
            <Link
              to="/all-tools"
              className="text-sm font-semibold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
            >
              View all {TOOLS.length} tools →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard
                key={rel.slug}
                tool={rel}
                saved={savedSlugs.includes(rel.slug)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
