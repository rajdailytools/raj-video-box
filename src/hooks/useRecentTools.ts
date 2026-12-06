import { useCallback, useEffect, useState } from 'react';

const RECENT_KEY = 'rajvideobox-recent-tools';
const MAX_RECENT = 6;

function readRecent(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string').slice(0, MAX_RECENT);
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export function useRecentTools() {
  const [recentSlugs, setRecentSlugs] = useState<string[]>(readRecent);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === RECENT_KEY) {
        setRecentSlugs(readRecent());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const recordToolVisit = useCallback((slug: string) => {
    setRecentSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, MAX_RECENT);
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecentSlugs([]);
    try {
      window.localStorage.removeItem(RECENT_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return { recentSlugs, recordToolVisit, clearRecent };
}
