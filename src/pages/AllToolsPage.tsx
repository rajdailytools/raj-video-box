import { Clock, Globe2, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import {
  CATEGORIES,
  CategorySlug,
  getCategoryBySlug,
  resolveCategorySlug,
} from '../data/categories';
import { getCountryBySlug } from '../data/countries';
import { getToolBySlug, getToolsByCategory, TOOLS } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

interface AllToolsPageProps {
  recentSlugs: string[];
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
  onClearRecent: () => void;
}

export function AllToolsPage({
  recentSlugs,
  savedSlugs,
  onToggleSave,
  onClearRecent,
}: AllToolsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const urlCat = searchParams.get('cat') || '';
  const urlCountry = searchParams.get('country') || '';

  const [query, setQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>(() => {
    const resolved = urlCat ? resolveCategorySlug(urlCat) : undefined;
    return resolved ?? 'all';
  });

  const activeCountry = useMemo(
    () => (urlCountry ? getCountryBySlug(urlCountry) : undefined),
    [urlCountry]
  );

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (urlCat) {
      const resolved = resolveCategorySlug(urlCat);
      if (resolved) setSelectedCategory(resolved);
    }
  }, [urlCat]);

  useSeo({
    title: `All ${TOOLS.length} Online Video Tools – Directory | RajVideoBox`,
    description: `Browse and search all ${TOOLS.length} free browser-based video tools across ${CATEGORIES.length} categories on RajVideoBox: compressors, converters, editors, thumbnails, subtitles, recorders, and calculators.`,
    canonicalPath: '/all-tools',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/all-tools' },
      ]),
    ],
  });

  const updateParams = (nextQ: string, nextCat: 'all' | CategorySlug, nextCountry = urlCountry) => {
    const next = new URLSearchParams();
    if (nextQ.trim()) next.set('q', nextQ);
    if (nextCat !== 'all') next.set('cat', nextCat);
    if (nextCountry) next.set('country', nextCountry);
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    updateParams(val, selectedCategory);
  };

  const handleCategoryChange = (cat: 'all' | CategorySlug) => {
    setSelectedCategory(cat);
    updateParams(query, cat);
  };

  const filteredTools = useMemo(() => {
    let base = selectedCategory === 'all' ? TOOLS : getToolsByCategory(selectedCategory);
    const q = query.trim().toLowerCase();
    if (q) {
      base = base.filter((tool) => {
        const cat = getCategoryBySlug(tool.categorySlug);
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.shortDescription.toLowerCase().includes(q) ||
          tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
          (cat && cat.name.toLowerCase().includes(q))
        );
      });
    }
    return base;
  }, [query, selectedCategory]);

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <section className="rvb-hero-bg py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 text-white">
          <header className="space-y-2.5 max-w-3xl">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
              Complete Directory · {TOOLS.length} Video Tools · {CATEGORIES.length} Categories
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              All Video Tools
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1]">
              Every video compressor, converter, editor, thumbnail maker, subtitle utility, recorder,
              and calculator on RajVideoBox—100% browser-based.
            </p>
          </header>

          {/* Search Input */}
          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#101B3D] dark:text-[#22D3EE]" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter tools by name, format (MP4, MOV, GIF, MP3, SRT), or keyword…"
              aria-label="Filter all video tools"
              className="w-full rounded-full border-2 border-white/60 dark:border-[#243B63] bg-white dark:bg-[#0B1638] pl-12 pr-11 py-3.5 text-sm sm:text-base font-medium text-[#101B3D] dark:text-white placeholder:text-[#667494] dark:placeholder:text-[#8CA3C7] shadow-lg focus:border-[#22D3EE] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5B688A] hover:bg-[#F1F7FC] dark:hover:bg-white/10 cursor-pointer"
                aria-label="Clear filter"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Active country note */}
        {activeCountry && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-4 py-3 text-sm">
            <div className="flex items-center gap-2 text-[#101B3D] dark:text-white">
              <Globe2 className="h-4 w-4 text-[#7C3AED] dark:text-[#22D3EE]" />
              <span>
                Region guide: <strong>{activeCountry.name}</strong> ({activeCountry.standardBroadcast})
                — all {TOOLS.length} tools work globally.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={`/country/${activeCountry.slug}`}
                className="text-xs font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
              >
                View {activeCountry.name} guide
              </Link>
              <button
                type="button"
                onClick={() => updateParams(query, selectedCategory, '')}
                className="text-xs font-semibold text-[#5B688A] hover:text-[#101B3D] dark:hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] text-white shadow-sm'
                : 'border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] text-[#101B3D] dark:text-[#CBD5E1] hover:border-[#9333EA]/60'
            }`}
          >
            All ({TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.slug
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] text-white shadow-sm'
                  : 'border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] text-[#101B3D] dark:text-[#CBD5E1] hover:border-[#9333EA]/60'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Recently Used Strip */}
        {recentTools.length > 0 && !query.trim() && selectedCategory === 'all' && (
          <section className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#101B3D] dark:text-white">
                <Clock className="h-4 w-4 text-[#7C3AED] dark:text-[#22D3EE]" />
                Recently Used
              </h2>
              <button
                type="button"
                onClick={onClearRecent}
                className="inline-flex items-center gap-1 text-xs text-[#5B688A] hover:text-[#F43F5E] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear history
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentTools.map((tool) => (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-3.5 py-2 text-xs font-bold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
                >
                  <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#22D3EE]" />
                  {tool.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Results Grid */}
        {filteredTools.length > 0 ? (
          <div className="space-y-4">
            <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1] tabular-nums">
              Showing {filteredTools.length} of {TOOLS.length} video tools
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  saved={savedSlugs.includes(tool.slug)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] py-14 px-6 text-center space-y-3">
            <p className="text-lg font-extrabold text-[#101B3D] dark:text-white">
              No tools matched your filters
            </p>
            <p className="text-sm text-[#5B688A] dark:text-[#9AB0D1]">
              Try clearing your search query or switching back to All Categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
                setSearchParams({}, { replace: true });
              }}
              className="mt-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Show All {TOOLS.length} Tools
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
