import { useCallback, useEffect, useState } from 'react';

const SAVED_KEY = 'rajvideobox-saved-tools';

function readSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export function useSavedTools() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(readSaved);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SAVED_KEY) {
        setSavedSlugs(readSaved());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persist = (next: string[]) => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleSaved = useCallback((slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev];
      persist(next);
      return next;
    });
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const clearSaved = useCallback(() => {
    setSavedSlugs([]);
    try {
      window.localStorage.removeItem(SAVED_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return { savedSlugs, toggleSaved, isSaved, clearSaved };
}
