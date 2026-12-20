import { ArrowRight, Bookmark, Clock, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ToolCard } from '../components/ToolCard';
import { getToolBySlug, TOOLS } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

interface SavedToolsPageProps {
  savedSlugs: string[];
  recentSlugs: string[];
  onToggleSave: (slug: string) => void;
  onClearSaved: () => void;
  onClearRecent: () => void;
}

export function SavedToolsPage({
  savedSlugs,
  recentSlugs,
  onToggleSave,
  onClearSaved,
  onClearRecent,
}: SavedToolsPageProps) {
  useSeo({
    title: 'Saved & Recently Used Video Tools | RajVideoBox',
    description:
      'Access your bookmarked favorite video tools and recently opened utilities stored privately in your browser on RajVideoBox.',
    canonicalPath: '/saved',
    robots: 'noindex, follow',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Saved Tools', path: '/saved' },
      ]),
    ],
  });

  const savedTools = useMemo(
    () =>
      savedSlugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [savedSlugs]
  );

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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2.5 text-white">
          <p className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
            <Bookmark className="h-4 w-4" />
            Stored Locally in Your Browser
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Saved Video Tools
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
            Bookmark your go-to compressors, converters, editors, and utilities for one-tap access.
            Everything stays privately inside your browser.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Bookmarked Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
              Favorites ({savedTools.length})
            </h2>
            {savedTools.length > 0 && (
              <button
                type="button"
                onClick={onClearSaved}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F43F5E] hover:underline cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear all saved
              </button>
            )}
          </div>

          {savedTools.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {savedTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  saved
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] py-14 px-6 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9333EA] to-[#EC4899] text-white shadow-md">
                <Bookmark className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-extrabold text-[#101B3D] dark:text-white">
                No saved video tools yet
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#5B688A] dark:text-[#9AB0D1]">
                Tap the heart icon on any tool card or tool page to bookmark it here for fast access.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white"
                >
                  Browse All {TOOLS.length} Tools <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-5 py-2.5 text-sm font-bold text-[#101B3D] dark:text-white"
                >
                  Explore Categories
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Recently Used Section */}
        <section className="space-y-4 pt-6 border-t border-[#D8E5F5] dark:border-[#1E3456]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
              <Clock className="h-5 w-5 text-[#7C3AED] dark:text-[#22D3EE]" />
              Recently Used ({recentTools.length})
            </h2>
            {recentTools.length > 0 && (
              <button
                type="button"
                onClick={onClearRecent}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B688A] hover:text-[#F43F5E] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear history
              </button>
            )}
          </div>

          {recentTools.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recentTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  saved={savedSlugs.includes(tool.slug)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#5B688A] dark:text-[#9AB0D1]">
              Tools you open will automatically appear here for quick access.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
