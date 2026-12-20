import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { Category3DIcon } from '../components/Category3DIcons';
import { ToolCard } from '../components/ToolCard';
import {
  CATEGORIES,
  getCategoryBySlug,
  LEGACY_CATEGORY_ALIASES,
} from '../data/categories';
import { getToolsByCategory, ProcessingEngine, TOOLS } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

interface CategoriesIndexPageProps {
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

export function CategoriesIndexPage({ savedSlugs, onToggleSave }: CategoriesIndexPageProps) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [engineFilter, setEngineFilter] = useState<'all' | ProcessingEngine>('all');
  const [sortBy, setSortBy] = useState<'default' | 'most-tools' | 'az'>('default');

  useSeo({
    title: 'Explore All 15 Video Tool Categories | RajVideoBox',
    description:
      'Browse all 15 video tool categories on RajVideoBox including editing, compression, conversion, thumbnails, subtitles, audio, screen recording, GIFs, and metadata.',
    canonicalPath: '/categories',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/categories' },
      ]),
    ],
  });

  const categoryEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const mapped = CATEGORIES.map((cat) => {
      const catTools = getToolsByCategory(cat.slug);
      const engineMatches =
        engineFilter === 'all'
          ? catTools
          : catTools.filter((t) => t.engine === engineFilter);
      const matchesCat =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        engineMatches.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.shortDescription.toLowerCase().includes(q) ||
            t.keywords.some((k) => k.toLowerCase().includes(q))
        );
      return {
        category: cat,
        count: catTools.length,
        filteredCount: engineMatches.length,
        matches: matchesCat && (engineFilter === 'all' || engineMatches.length > 0),
      };
    }).filter((entry) => entry.matches);

    if (sortBy === 'most-tools') {
      return [...mapped].sort((a, b) => b.count - a.count);
    }
    if (sortBy === 'az') {
      return [...mapped].sort((a, b) => a.category.name.localeCompare(b.category.name));
    }
    return mapped;
  }, [query, engineFilter, sortBy]);

  const matchingTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && engineFilter === 'all') return [];
    return TOOLS.filter((tool) => {
      if (engineFilter !== 'all' && tool.engine !== engineFilter) return false;
      if (!q) return true;
      const cat = getCategoryBySlug(tool.categorySlug);
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (cat && cat.name.toLowerCase().includes(q))
      );
    });
  }, [query, engineFilter]);

  const resetAll = () => {
    setQuery('');
    setEngineFilter('all');
    setSortBy('default');
  };

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      {/* Top Hero Header */}
      <section className="rvb-hero-bg relative overflow-hidden py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-[#9333EA]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 rounded-full bg-[#0EA5E9]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-2.5 text-white">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
              {CATEGORIES.length} Categories · {TOOLS.length} Browser Tools
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Explore All Video Categories
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Find the right video tools for every editing, compression, conversion, thumbnail,
              subtitle, and creator task.
            </p>
          </div>

          {/* Search Bar + Filter Button */}
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#101B3D] dark:text-[#22D3EE]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search video categories or tools..."
                  aria-label="Search video categories or tools"
                  className="w-full rounded-full border-2 border-white/60 dark:border-[#243B63] bg-white dark:bg-[#0B1638] pl-12 sm:pl-14 pr-11 py-3.5 text-sm sm:text-base font-medium text-[#101B3D] dark:text-white placeholder:text-[#667494] dark:placeholder:text-[#8CA3C7] shadow-lg focus:border-[#22D3EE] focus:outline-none"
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

              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                aria-expanded={showFilters}
                aria-label="Toggle category filters"
                className="rvb-gloss flex h-12 w-12 sm:h-[52px] sm:w-[60px] shrink-0 items-center justify-center rounded-full border-2 border-[#C084FC]/80 bg-gradient-to-br from-[#7C3AED] via-[#9333EA] to-[#C026D3] text-white shadow-[0_10px_24px_-6px_rgba(147,51,234,0.65)] cursor-pointer hover:brightness-110"
              >
                <SlidersHorizontal className="h-5 w-5 relative z-10" />
              </button>
            </div>

            {showFilters && (
              <div className="rounded-2xl border border-white/20 bg-[#0B1638]/90 backdrop-blur-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-white">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9AB0D1] mb-1">
                    Processing Engine
                  </label>
                  <div className="relative">
                    <select
                      value={engineFilter}
                      onChange={(e) => setEngineFilter(e.target.value as 'all' | ProcessingEngine)}
                      className="w-full appearance-none rounded-xl border border-white/20 bg-[#071A2D] px-3 py-2 pr-8 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
                    >
                      <option value="all">All Engines</option>
                      <option value="ffmpeg">FFmpeg Local</option>
                      <option value="native-browser">Instant Browser</option>
                      <option value="calculator">Calculator / Planner</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AB0D1]" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9AB0D1] mb-1">
                    Sort Categories
                  </label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'default' | 'most-tools' | 'az')}
                      className="w-full appearance-none rounded-xl border border-white/20 bg-[#071A2D] px-3 py-2 pr-8 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
                    >
                      <option value="default">Featured Order</option>
                      <option value="most-tools">Most Tools First</option>
                      <option value="az">Alphabetical (A–Z)</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AB0D1]" />
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={resetAll}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs sm:text-sm font-semibold text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
            Showing {categoryEntries.length} of {CATEGORIES.length} categories
            {(query.trim() || engineFilter !== 'all') &&
              ` · ${matchingTools.length} matching tools`}
          </p>
          {(query.trim() || engineFilter !== 'all' || sortBy !== 'default') && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset all
            </button>
          )}
        </div>

        {/* 15 Category Cards Grid */}
        {categoryEntries.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {categoryEntries.map(({ category, count }) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 sm:p-5 shadow-[0_14px_34px_-20px_rgba(16,27,61,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-[#9333EA]/70"
                style={{ boxShadow: `0 16px 36px -22px ${category.accentHex}88` }}
              >
                <div className="space-y-3.5">
                  <div
                    className={`rvb-gloss flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-[22px] border-2 border-white/75 bg-gradient-to-br ${category.gradientClass} shadow-lg transition-transform duration-200 group-hover:scale-105`}
                    style={{ boxShadow: category.glowShadow }}
                  >
                    <Category3DIcon slug={category.slug} className="h-12 w-12 sm:h-14 sm:w-14" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-sm sm:text-lg font-extrabold leading-snug text-[#101B3D] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE] transition-colors">
                      {category.name}
                    </h2>
                    <p className="text-[11px] sm:text-xs font-mono font-bold text-[#7C3AED] dark:text-[#FDE047]">
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </p>
                    <p className="hidden sm:block text-xs leading-relaxed text-[#5B688A] dark:text-[#9AB0D1] line-clamp-2 pt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6EEF7] dark:border-[#1E3456] flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-[#22D3EE]">
                  <span>Open</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#101B3D] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] py-14 px-6 text-center space-y-3">
            <p className="text-lg font-extrabold text-[#101B3D] dark:text-white">
              No categories matched &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#5B688A] dark:text-[#9AB0D1]">
              Try searching for editing, compressor, converter, subtitle, thumbnail, or GIF.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Show All {CATEGORIES.length} Categories
            </button>
          </div>
        )}

        {/* Live Matching Tools Results when user searches/filters */}
        {matchingTools.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[#D8E5F5] dark:border-[#1E3456]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
              Matching Tools ({matchingTools.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {matchingTools.map((tool) => (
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

        {/* Clean Bottom Ad */}
        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/70 px-4 py-5 flex justify-center">
          <ResponsiveContentAd />
        </div>
      </div>
    </div>
  );
}

interface CategoryDetailPageProps {
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

export function CategoryDetailPage({ savedSlugs, onToggleSave }: CategoryDetailPageProps) {
  const { slug = '' } = useParams();
  const legacyTarget = LEGACY_CATEGORY_ALIASES[slug];
  const category = getCategoryBySlug(slug);

  useSeo({
    title: category ? category.seoTitle : '404 – Category Not Found | RajVideoBox',
    description: category
      ? category.seoDescription
      : 'The requested video tool category does not exist on RajVideoBox.',
    canonicalPath: category ? `/category/${category.slug}` : '',
    robots: category ? 'index, follow' : 'noindex, nofollow',
    jsonLd: category
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ]
      : [],
  });

  if (legacyTarget) {
    return <Navigate to={`/category/${legacyTarget}`} replace />;
  }

  if (!category) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          Category not found
        </h1>
        <p className="text-sm sm:text-base text-[#5B688A] dark:text-[#9AB0D1]">
          The requested category link does not exist on RajVideoBox.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/categories"
            className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white"
          >
            Explore All {CATEGORIES.length} Categories
          </Link>
        </div>
      </div>
    );
  }

  const tools = getToolsByCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 6);

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      {/* Category Hero */}
      <section className="rvb-hero-bg relative overflow-hidden py-10 sm:py-12">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#CBD5E1]">
            <Link to="/" className="hover:text-[#22D3EE]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/categories" className="hover:text-[#22D3EE]">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">{category.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 text-white">
            <div
              className={`rvb-gloss flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border-2 border-white/75 bg-gradient-to-br ${category.gradientClass}`}
              style={{ boxShadow: category.glowShadow }}
            >
              <Category3DIcon slug={category.slug} className="h-14 w-14" />
            </div>
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
                {tools.length} {tools.length === 1 ? 'Tool' : 'Tools'} Available
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {tools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              saved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>

        {/* Other Categories */}
        <section className="space-y-4 pt-6 border-t border-[#D8E5F5] dark:border-[#1E3456]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#101B3D] dark:text-white">
              More Video Categories
            </h2>
            <Link
              to="/categories"
              className="text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
            >
              View All {CATEGORIES.length} →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="flex flex-col items-center text-center gap-2 rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-3.5 hover:border-[#9333EA]/60 transition-colors"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradientClass}`}
                >
                  <Category3DIcon slug={cat.slug} className="h-9 w-9" />
                </div>
                <span className="text-xs font-bold text-[#101B3D] dark:text-white line-clamp-2">
                  {cat.name}
                </span>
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
