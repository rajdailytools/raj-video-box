import {
  ArrowRight,
  ChevronDown,
  Clock,
  Cpu,
  Layers,
  Lock,
  Search,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { CATEGORIES, CategorySlug, getCategoryBySlug } from '../data/categories';
import { getPopularTools, getToolBySlug, getToolsByCategory, TOOLS } from '../data/tools';
import { buildWebsiteSchema, useSeo } from '../hooks/useSeo';

const VISUAL_HERO = '/src/assets/images/hero_editing_workspace_1796544711848.jpg';
const VISUAL_CINEMA = '/src/assets/images/cinema_production_setup_1796544765203.jpg';
const VISUAL_CREATOR = '/src/assets/images/creator_media_studio_1796544715585.jpg';

const SEARCH_SUGGESTIONS = ['Compress MP4', 'MOV to MP4', 'GIF', 'MP3', 'Trim', 'YouTube', 'Instagram', 'Bitrate'];

const HOME_FAQS = [
  {
    question: 'Are my videos uploaded to a remote server when I use RajVideoBox?',
    answer:
      'No. RajVideoBox processes videos directly inside your web browser using WebAssembly (FFmpeg.wasm) and native HTML5 Canvas APIs. Your private footage stays on your own device and is never sent to external storage.',
  },
  {
    question: 'Do I need to install desktop software or create an account?',
    answer:
      'No account, watermark, or desktop installation is required. Open any of the 25 video tools in Chrome, Edge, Firefox, or Safari on desktop or mobile and start working immediately.',
  },
  {
    question: 'What video formats and file sizes are supported?',
    answer:
      'Most conversion, compression, and editing tools accept MP4, MOV, WebM, MKV, and AVI up to 300 MB for safe browser memory usage. Inspection tools like Metadata Viewer, Resolution Checker, and Thumbnail Extractor work instantly on files up to 1–2 GB.',
  },
  {
    question: 'Why does the first video conversion take a few seconds to initialize?',
    answer:
      'On your first FFmpeg-powered export, your browser downloads and caches the FFmpeg WebAssembly engine (~31 MB). Subsequent conversions and edits start right away from cache.',
  },
  {
    question: 'What is RajVideoBox and how does it relate to RajToolBox Network?',
    answer:
      'RajVideoBox is a focused online video tools platform created by Raj Singh as part of the RajToolBox Network, bringing compression, format conversion, editing, social resizing, and video calculators together under one clean interface.',
  },
];

interface HomePageProps {
  recentSlugs: string[];
}

export function HomePage({ recentSlugs }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | CategorySlug>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  useSeo({
    title: 'RajVideoBox – Powerful Online Video Tools Made Simple',
    description:
      'Compress, convert, trim, crop, resize, and inspect videos directly in your browser with RajVideoBox. 25 free, private online video tools.',
    canonicalPath: '/',
    jsonLd: [buildWebsiteSchema()],
  });

  const popularTools = useMemo(() => getPopularTools(), []);

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter((tool) => {
      const cat = getCategoryBySlug(tool.categorySlug);
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (cat && cat.name.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  const filteredGridTools = useMemo(() => {
    return activeCategory === 'all' ? TOOLS : getToolsByCategory(activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EAE7F2] dark:border-[#2B2542]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-[#7C3AED]/14 via-[#A855F7]/10 to-[#F43F5E]/12 blur-3xl dark:from-[#7C3AED]/22 dark:to-[#F43F5E]/15"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                RajVideoBox · Powerful Video Tools. Made Simple.
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#171426] dark:text-[#F4F2FA]">
                Everything You Need to Work With Videos
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#77738A] dark:text-[#A7A2BD] max-w-xl">
                Compress, convert, edit, resize and optimize videos with simple, powerful online
                tools. Every operation runs locally inside your browser for complete privacy.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#A855F7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(124,58,237,0.55)] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  Explore All Tools
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#browse-categories"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-6 py-3.5 text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 transition-colors whitespace-nowrap shrink-0"
                >
                  Browse Video Tools
                </a>
              </div>

              {/* Clean quantitative trust strip (no pills, tabular figures) */}
              <div className="pt-4 border-t border-[#EAE7F2] dark:border-[#2B2542] grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <p className="font-mono text-2xl font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                    25
                  </p>
                  <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Video Tools</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#171426] dark:text-[#F4F2FA] tabular-nums">
                    8
                  </p>
                  <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Categories</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#7C3AED] dark:text-[#C084FC] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">Browser-Local</p>
                </div>
              </div>
            </div>

            {/* Right Visual Composition (Visual 1) */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B] shadow-[0_24px_60px_-24px_rgba(124,58,237,0.35)]">
                {!imgFailed.hero ? (
                  <img
                    src={VISUAL_HERO}
                    alt="Professional video editing workspace with a wide monitor displaying a colorful multitrack video timeline and preview window"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed((prev) => ({ ...prev, hero: true }))}
                    className="w-full aspect-[16/10] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#7C3AED]/30 via-[#181428] to-[#F43F5E]/30 flex flex-col items-center justify-center p-8 text-center text-white">
                    <Sparkles className="h-10 w-10 mb-3 text-[#FACC15]" />
                    <p className="font-bold text-lg">RajVideoBox Studio Workspace</p>
                    <p className="text-xs text-white/75 mt-1">
                      Browser-based video editing, compression, and format conversion
                    </p>
                  </div>
                )}
                <div className="bg-white/95 dark:bg-[#181428]/95 backdrop-blur-sm border-t border-[#EAE7F2] dark:border-[#2B2542] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    Multitrack-grade precision in your browser
                  </span>
                  <span className="font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                    MP4 · MOV · WebM · GIF · MP3
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEARCH ALL VIDEO TOOLS */}
      <section aria-label="Search all video tools" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(23,20,38,0.12)] space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
                Search All Video Tools
              </h2>
              <p className="mt-1 text-sm text-[#77738A] dark:text-[#A7A2BD]">
                Find any of our 25 browser video tools by format, task, or social platform.
              </p>
            </div>
            <Link
              to="/all-tools"
              className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap"
            >
              Open full directory →
            </Link>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#7C3AED] dark:text-[#A855F7]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Video Compressor, MOV to MP4, Video to GIF, Bitrate, Instagram…"
              aria-label="Search all video tools"
              className="w-full rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] pl-12 pr-11 py-3.5 text-sm sm:text-base text-[#171426] dark:text-[#F4F2FA] placeholder:text-[#77738A] dark:placeholder:text-[#A7A2BD] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#77738A] hover:bg-[#EAE7F2] dark:hover:bg-[#2B2542] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Interactive Search Suggestions */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mr-1">
              Try:
            </span>
            {SEARCH_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(term)}
                className="rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-1.5 text-xs font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Live Search Results or Empty State */}
          {searchQuery.trim() && (
            <div className="pt-3 border-t border-[#EAE7F2] dark:border-[#2B2542]">
              {searchMatches.length > 0 ? (
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD]">
                    Showing {searchMatches.length} matching{' '}
                    {searchMatches.length === 1 ? 'tool' : 'tools'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {searchMatches.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center space-y-2">
                  <p className="text-base font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    No tools found for &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="text-sm text-[#77738A] dark:text-[#A7A2BD]">
                    Try a format name like MP4, MOV, WebM, GIF, MP3, or clear the search to view all 25 tools.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Recently Used Tools (if browser storage has history) */}
          {!searchQuery.trim() && recentTools.length > 0 && (
            <div className="pt-3 border-t border-[#EAE7F2] dark:border-[#2B2542] space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#77738A] dark:text-[#A7A2BD]">
                <Clock className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#C084FC]" />
                Recently Used Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {recentTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] transition-colors"
                  >
                    <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#C084FC]" />
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. POPULAR VIDEO TOOLS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
              Popular Video Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#77738A] dark:text-[#A7A2BD]">
              The most frequently used compression, conversion, trimming, and social resizer workflows.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap"
          >
            View all tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {popularTools.slice(0, 8).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 5. BROWSE TOOLS BY CATEGORY */}
      <section
        id="browse-categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 space-y-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
              Browse Tools by Category
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#77738A] dark:text-[#A7A2BD]">
              Eight focused video toolsets built for creators, editors, developers, and marketers.
            </p>
          </div>
          <Link
            to="/categories"
            className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap"
          >
            All categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.slug).length;
            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/50 hover:shadow-[0_14px_30px_-16px_rgba(124,58,237,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/12 to-[#F43F5E]/12 dark:from-[#7C3AED]/25 dark:to-[#F43F5E]/20 text-[#7C3AED] dark:text-[#C084FC]">
                      <ToolIcon name={category.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#171426] dark:text-[#F4F2FA] group-hover:text-[#7C3AED] dark:group-hover:text-[#C084FC] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#77738A] dark:text-[#A7A2BD]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                  Explore category
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. ALL TOOLS GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
            All 25 Video Tools
          </h2>
          <p className="text-sm sm:text-base text-[#77738A] dark:text-[#A7A2BD]">
            Filter by category or launch any dedicated tool workspace directly.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter video tools by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#524E66] dark:text-[#BDB8D1] hover:border-[#7C3AED]/50'
            }`}
          >
            All Tools ({TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-[#7C3AED] text-white shadow-sm'
                  : 'border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#524E66] dark:text-[#BDB8D1] hover:border-[#7C3AED]/50'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredGridTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Responsive Advertisement Slot between All Tools and Informational Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <ResponsiveContentAd />
      </div>

      {/* 7. WHY CHOOSE RAJVIDEOBOX? (Featuring Visual 2) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B] shadow-[0_20px_50px_-24px_rgba(23,20,38,0.28)]">
              {!imgFailed.cinema ? (
                <img
                  src={VISUAL_CINEMA}
                  alt="Cinematic video production setup with a studio camera, matte box, LED panel light, and color grading workstation"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed((prev) => ({ ...prev, cinema: true }))}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#7C3AED]/25 via-[#181428] to-[#F43F5E]/25 flex items-center justify-center p-8 text-white">
                  <p className="font-semibold">Built for modern video production workflows</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#F43F5E]">Why Choose RajVideoBox?</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
                Built for speed, privacy, and honest browser processing
              </h2>
              <p className="text-base leading-relaxed text-[#77738A] dark:text-[#A7A2BD]">
                Skip slow server queues and cluttered portals. RajVideoBox gives you direct control
                over codecs, dimensions, bitrates, and timelines right inside your browser.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              {[
                {
                  icon: Lock,
                  title: 'Private by Architecture',
                  desc: 'FFmpeg.wasm and native Canvas APIs run locally on your machine. Private client deliverables and personal clips never upload to third-party servers.',
                },
                {
                  icon: Cpu,
                  title: 'Real Encoding & Transparent Limits',
                  desc: 'Every compression, conversion, trim, and crop shows live percentage progress, clear browser memory guidelines, and genuine before-and-after file sizes.',
                },
                {
                  icon: Sliders,
                  title: 'Creator-Grade Controls Without the Bloat',
                  desc: 'Pick fast presets for YouTube, Instagram Reels, TikTok, or Discord—or fine-tune CRF values, audio bitrates, and exact pixel coordinates.',
                },
                {
                  icon: Layers,
                  title: 'One Unified Toolkit on Any Device',
                  desc: 'Responsive layouts built cleanly for desktop monitors, tablets, and mobile phones with full Light and Dark theme support.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC] shrink-0 mt-0.5">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#171426] dark:text-[#F4F2FA]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#77738A] dark:text-[#A7A2BD]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS (Featuring Visual 3) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                  Simple 3-Step Workflow
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
                  How RajVideoBox Works
                </h2>
                <p className="text-base text-[#77738A] dark:text-[#A7A2BD]">
                  Go from raw footage to export-ready video in three straightforward steps.
                </p>
              </div>

              <ol className="space-y-6 pt-1">
                {[
                  {
                    num: '01',
                    title: 'Select a Dedicated Video Tool',
                    text: 'Choose from 25 focused tools covering compression, format conversion, editing, social media resizing, inspection, and calculators.',
                  },
                  {
                    num: '02',
                    title: 'Drop Your File & Adjust Settings',
                    text: 'Drag and drop your video locally into the workspace. Configure CRF quality, trim markers, crop dimensions, or platform presets with instant validation.',
                  },
                  {
                    num: '03',
                    title: 'Process Locally & Download',
                    text: 'Watch real-time progress as your browser encodes or inspects the file, preview the output directly on screen, and save it to your device.',
                  },
                ].map((step) => (
                  <li key={step.num} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#F43F5E] font-mono text-sm font-bold text-white shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#171426] dark:text-[#F4F2FA]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#77738A] dark:text-[#A7A2BD]">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
                {!imgFailed.creator ? (
                  <img
                    src={VISUAL_CREATOR}
                    alt="Modern video creator workspace desk with widescreen monitor displaying video thumbnails, storyboard frames, and playback controls"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed((prev) => ({ ...prev, creator: true }))}
                    className="w-full aspect-[4/3] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#7C3AED]/25 via-[#181428] to-[#F43F5E]/25 flex items-center justify-center p-8 text-white">
                    <p className="font-semibold">Creator storyboard &amp; video preparation studio</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 space-y-7">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#77738A] dark:text-[#A7A2BD]">
            Straightforward answers about browser-based video processing, privacy, and formats.
          </p>
        </div>

        <div className="divide-y divide-[#EAE7F2] dark:divide-[#2B2542] rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left text-sm sm:text-base font-semibold text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#77738A] transition-transform duration-150 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
