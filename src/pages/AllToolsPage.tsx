import { Clock, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { CATEGORIES, CategorySlug, getCategoryBySlug } from '../data/categories';
import { getToolBySlug, getToolsByCategory, TOOLS } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

interface AllToolsPageProps {
  recentSlugs: string[];
  onClearRecent: () => void;
}

export function AllToolsPage({ recentSlugs, onClearRecent }: AllToolsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useSeo({
    title: 'All 25 Online Video Tools – Directory | RajVideoBox',
    description:
      'Browse and search all 25 free browser-based video tools on RajVideoBox: compressors, converters, editors, social media resizers, and calculators.',
    canonicalPath: '/all-tools',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/all-tools' },
      ]),
    ],
  });

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredTools = useMemo(() => {
    const base = selectedCategory === 'all' ? TOOLS : getToolsByCategory(selectedCategory);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((tool) => {
      const cat = getCategoryBySlug(tool.categorySlug);
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (cat && cat.name.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          Complete Directory · {TOOLS.length} Video Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          All Video Tools
        </h1>
        <p className="text-base text-[#77738A] dark:text-[#A7A2BD]">
          Every video compressor, converter, editor, social resizer, inspector, and calculator on
          RajVideoBox—100% browser-based.
        </p>
      </header>

      {/* Search & Filter Bar */}
      <div className="space-y-4">
        <div className="relative max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#7C3AED] dark:text-[#A855F7]" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Filter tools by name, format (MP4, MOV, GIF, MP3), or keyword…"
            aria-label="Filter all video tools"
            className="w-full rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] pl-12 pr-11 py-3.5 text-sm sm:text-base text-[#171426] dark:text-[#F4F2FA] placeholder:text-[#77738A] dark:placeholder:text-[#A7A2BD] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#77738A] hover:bg-[#FAF9FF] dark:hover:bg-[#201B34] cursor-pointer"
              aria-label="Clear filter"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#7C3AED] text-white'
                : 'border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#524E66] dark:text-[#BDB8D1] hover:border-[#7C3AED]/50'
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
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.slug
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#524E66] dark:text-[#BDB8D1] hover:border-[#7C3AED]/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Recently Used Strip */}
      {recentTools.length > 0 && !query.trim() && selectedCategory === 'all' && (
        <section className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
              <Clock className="h-4 w-4 text-[#7C3AED] dark:text-[#C084FC]" />
              Recently Used
            </h2>
            <button
              type="button"
              onClick={onClearRecent}
              className="inline-flex items-center gap-1 text-xs text-[#77738A] hover:text-[#F43F5E] cursor-pointer"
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
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]"
              >
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#C084FC]" />
                {tool.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Results Grid */}
      {filteredTools.length > 0 ? (
        <div className="space-y-4">
          <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
            Showing {filteredTools.length} of {TOOLS.length} video tools
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] py-14 px-6 text-center space-y-3">
          <p className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
            No tools matched your filters
          </p>
          <p className="text-sm text-[#77738A] dark:text-[#A7A2BD]">
            Try clearing your search query or switching back to All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              handleQueryChange('');
              setSelectedCategory('all');
            }}
            className="mt-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Show All 25 Tools
          </button>
        </div>
      )}
    </div>
  );
}
