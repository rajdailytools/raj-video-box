import { ArrowRight, BookOpen, ChevronRight, Clock, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { ToolCard } from '../components/ToolCard';
import { GUIDE_TOPICS, getGuideBySlug, VIDEO_GUIDES } from '../data/guides';
import { getToolBySlug, VideoToolMeta } from '../data/tools';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  useSeo,
} from '../hooks/useSeo';

export function GuidesIndexPage() {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<(typeof GUIDE_TOPICS)[number]>('All');

  useSeo({
    title: 'Video Creation & Technology Guides | RajVideoBox',
    description:
      'Read 18 practical video guides covering editing basics, MP4/MOV/WebM formats, resolution, frame rate, bitrate, compression, YouTube, Reels, and screen recording.',
    canonicalPath: '/guides',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
      ]),
    ],
  });

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEO_GUIDES.filter((guide) => {
      if (selectedTopic !== 'All' && guide.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.shortDescription.toLowerCase().includes(q) ||
        guide.topic.toLowerCase().includes(q) ||
        guide.intro.toLowerCase().includes(q)
      );
    });
  }, [query, selectedTopic]);

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <section className="rvb-hero-bg relative overflow-hidden py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-[#9333EA]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 rounded-full bg-[#0EA5E9]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 text-white">
          <div className="max-w-3xl space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
              <BookOpen className="h-4 w-4" />
              {VIDEO_GUIDES.length} Educational Guides
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Video Creation &amp; Technology Guides
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Clear, practical guides explaining video editing, formats, resolution, frame rates,
              bitrate, compression, exporting, and publishing—linked directly to browser-based tools.
            </p>
          </div>

          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#101B3D] dark:text-[#22D3EE]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (bitrate, 4K, compression, YouTube, sync, copyright)..."
              aria-label="Search video guides"
              className="w-full rounded-full border-2 border-white/60 dark:border-[#243B63] bg-white dark:bg-[#0B1638] pl-12 pr-11 py-3.5 text-sm sm:text-base font-medium text-[#101B3D] dark:text-white placeholder:text-[#667494] dark:placeholder:text-[#8CA3C7] shadow-lg focus:border-[#22D3EE] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5B688A] hover:bg-[#F1F7FC] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Topic Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter guides by topic">
          {GUIDE_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              role="tab"
              aria-selected={selectedTopic === topic}
              onClick={() => setSelectedTopic(topic)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedTopic === topic
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] text-white shadow-sm'
                  : 'border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] text-[#101B3D] dark:text-[#CBD5E1] hover:border-[#9333EA]/60'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
          Showing {filteredGuides.length} of {VIDEO_GUIDES.length} video guides
        </p>

        {filteredGuides.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 sm:p-6 shadow-[0_12px_30px_-20px_rgba(16,27,61,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-[#9333EA]/65"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#7C3AED] dark:text-[#22D3EE]">
                      {guide.topic}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#5B688A] dark:text-[#9AB0D1]">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold leading-snug text-[#101B3D] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE] transition-colors">
                    {guide.title}
                  </h2>

                  <p className="text-sm text-[#5B688A] dark:text-[#9AB0D1] leading-relaxed">
                    {guide.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E6EEF7] dark:border-[#1E3456] flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-[#22D3EE]">
                  <span>Read Guide</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FACC15] text-[#101B3D] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] py-14 px-6 text-center space-y-3">
            <p className="text-lg font-extrabold text-[#101B3D] dark:text-white">
              No guides matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedTopic('All');
              }}
              className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Show All {VIDEO_GUIDES.length} Guides
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/70 px-4 py-5 flex justify-center">
          <ResponsiveContentAd />
        </div>
      </div>
    </div>
  );
}

interface GuideDetailPageProps {
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

export function GuideDetailPage({ savedSlugs, onToggleSave }: GuideDetailPageProps) {
  const { slug = '' } = useParams();
  const guide = getGuideBySlug(slug);

  useSeo({
    title: guide ? guide.seoTitle : '404 – Guide Not Found | RajVideoBox',
    description: guide
      ? guide.seoDescription
      : 'The requested video guide does not exist on RajVideoBox.',
    canonicalPath: guide ? `/guides/${guide.slug}` : '',
    ogType: guide ? 'article' : 'website',
    robots: guide ? 'index, follow' : 'noindex, nofollow',
    jsonLd: guide
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          buildArticleSchema(guide.title, guide.seoDescription, `/guides/${guide.slug}`),
        ]
      : [],
  });

  if (!guide) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          Guide not found
        </h1>
        <p className="text-sm sm:text-base text-[#5B688A] dark:text-[#9AB0D1]">
          Choose from our {VIDEO_GUIDES.length} video creation and technology guides.
        </p>
        <Link
          to="/guides"
          className="inline-flex rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white"
        >
          Browse All Guides
        </Link>
      </div>
    );
  }

  const relatedTools = guide.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is VideoToolMeta => Boolean(t));

  const otherGuides = VIDEO_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <section className="rvb-hero-bg py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4 text-white">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#CBD5E1]">
            <Link to="/" className="hover:text-[#22D3EE]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/guides" className="hover:text-[#22D3EE]">
              Guides
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">{guide.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="text-[#22D3EE] font-bold">{guide.topic}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {guide.title}
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            {guide.shortDescription}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <article className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-10 space-y-8 shadow-[0_14px_34px_-22px_rgba(16,27,61,0.2)]">
          <p className="text-base sm:text-lg leading-relaxed font-medium text-[#101B3D] dark:text-[#F1F5F9]">
            {guide.intro}
          </p>

          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="space-y-3 pt-6 border-t border-[#E6EEF7] dark:border-[#1E3456]"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pt-1 pl-5 list-disc marker:text-[#7C3AED] dark:marker:text-[#22D3EE] text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]">
                  {section.bullets.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.tip && (
                <div className="mt-3 rounded-2xl border border-[#9333EA]/30 bg-[#9333EA]/[0.06] dark:bg-[#9333EA]/15 px-4 py-3 text-sm text-[#101B3D] dark:text-[#E2E8F0]">
                  <strong className="text-[#7C3AED] dark:text-[#22D3EE]">Practical Tip:</strong>{' '}
                  {section.tip}
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Related Video Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
                Try Related RajVideoBox Tools
              </h2>
              <Link
                to="/all-tools"
                className="text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
              >
                All Tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  saved={savedSlugs.includes(tool.slug)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          </section>
        )}

        {/* More Guides */}
        <section className="space-y-4 pt-6 border-t border-[#D8E5F5] dark:border-[#1E3456]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-[#101B3D] dark:text-white">
              More Video Guides
            </h2>
            <Link
              to="/guides"
              className="text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
            >
              View All {VIDEO_GUIDES.length} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 hover:border-[#9333EA]/60 transition-colors space-y-1.5"
              >
                <p className="text-[11px] font-bold text-[#7C3AED] dark:text-[#22D3EE]">{g.topic}</p>
                <h3 className="text-sm font-extrabold text-[#101B3D] dark:text-white">{g.title}</h3>
                <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1] line-clamp-2">
                  {g.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/70 px-4 py-5 flex justify-center">
          <ResponsiveContentAd />
        </div>
      </div>
    </div>
  );
}
