import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategoryBySlug } from '../data/categories';
import { getPopularTools, getToolBySlug, TOOLS } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  recentSlugs: string[];
}

const SUGGESTIONS = ['Compress MP4', 'GIF', 'MP3', 'Trim', 'YouTube', 'Instagram', 'Bitrate', 'Resolution'];

export function SearchModal({ open, onClose, recentSlugs }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter((tool) => {
      const cat = getCategoryBySlug(tool.categorySlug);
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
        (cat && cat.name.toLowerCase().includes(q))
      );
    });
  }, [query]);

  const recentTools = useMemo(
    () => recentSlugs.map((slug) => getToolBySlug(slug)).filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  const popularTools = useMemo(() => getPopularTools().slice(0, 6), []);

  if (!open) return null;

  const goToTool = (slug: string) => {
    onClose();
    navigate(`/tools/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#100D1B]/60 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search RajVideoBox tools"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3.5">
          <Search className="h-5 w-5 text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 25 video tools by name, format, or keyword…"
            className="w-full bg-transparent text-base text-[#171426] dark:text-[#F4F2FA] placeholder:text-[#77738A] dark:placeholder:text-[#A7A2BD] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#77738A] hover:bg-[#FAF9FF] dark:hover:bg-[#201B34] hover:text-[#171426] dark:hover:text-white cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5 space-y-5">
          {query.trim() ? (
            results.length > 0 ? (
              <div>
                <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-2.5">
                  {results.length} matching {results.length === 1 ? 'tool' : 'tools'}
                </p>
                <div className="space-y-1.5">
                  {results.map((tool) => {
                    const cat = getCategoryBySlug(tool.categorySlug);
                    return (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => goToTool(tool.slug)}
                        className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left hover:bg-[#FAF9FF] dark:hover:bg-[#201B34] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC] shrink-0">
                            <ToolIcon name={tool.icon} className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#77738A] dark:text-[#A7A2BD] truncate">
                              {cat?.name} · {tool.shortDescription}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#77738A] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center space-y-3">
                <p className="text-base font-semibold text-[#171426] dark:text-[#F4F2FA]">
                  No video tools matched &ldquo;{query}&rdquo;
                </p>
                <p className="text-sm text-[#77738A] dark:text-[#A7A2BD]">
                  Try searching by format or action such as MP4, MOV, GIF, trim, crop, or bitrate.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#201B34] px-3 py-1.5 text-xs font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )
          ) : (
            <>
              <div>
                <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-2">
                  Quick Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#201B34] px-3 py-1.5 text-xs font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {recentTools.length > 0 && (
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-2">
                    <Clock className="h-3.5 w-3.5" />
                    Recently Used
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {recentTools.map((tool) => (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => goToTool(tool.slug)}
                        className="flex items-center gap-2.5 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-3 py-2.5 text-left hover:border-[#7C3AED]/50 transition-colors cursor-pointer"
                      >
                        <ToolIcon name={tool.icon} className="h-4 w-4 text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
                        <span className="text-sm font-medium text-[#171426] dark:text-[#F4F2FA] truncate">
                          {tool.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-[#77738A] dark:text-[#A7A2BD] mb-2">
                  Popular Video Tools
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {popularTools.map((tool) => (
                    <button
                      key={tool.slug}
                      type="button"
                      onClick={() => goToTool(tool.slug)}
                      className="flex items-center gap-2.5 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-3 py-2.5 text-left hover:border-[#7C3AED]/50 transition-colors cursor-pointer"
                    >
                      <ToolIcon name={tool.icon} className="h-4 w-4 text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
                      <span className="text-sm font-medium text-[#171426] dark:text-[#F4F2FA] truncate">
                        {tool.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
