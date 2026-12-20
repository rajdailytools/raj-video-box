import {
  ArrowRight,
  Captions,
  ChevronDown,
  Clock,
  Film,
  Globe2,
  Image as ImageIcon,
  Layers,
  Play,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { Category3DIcon, CountryFlagIcon } from '../components/Category3DIcons';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { CATEGORIES, CategorySlug, getCategoryBySlug } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import {
  getFeaturedTools,
  getNewTools,
  getToolBySlug,
  getToolsByCategory,
  TOOLS,
} from '../data/tools';
import { buildOrganizationSchema, buildWebsiteSchema, useSeo } from '../hooks/useSeo';

interface HomePageProps {
  recentSlugs: string[];
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

const QUICK_CATEGORY_CARDS: {
  slug: CategorySlug;
  iconKey: CategorySlug | 'quick-downloader';
  title: string;
  gradient: string;
  border: string;
  shadow: string;
}[] = [
  {
    slug: 'video-editing-tools',
    iconKey: 'video-editing-tools',
    title: 'Video Editing Tools',
    gradient: 'from-[#1D4ED8] via-[#2563EB] to-[#38BDF8]',
    border: 'border-[#60A5FA]/80',
    shadow: 'shadow-[0_12px_28px_-8px_rgba(37,99,235,0.65)]',
  },
  {
    slug: 'video-compressor-tools',
    iconKey: 'video-compressor-tools',
    title: 'Video Compressor',
    gradient: 'from-[#EA580C] via-[#F59E0B] to-[#FACC15]',
    border: 'border-[#FDE047]/80',
    shadow: 'shadow-[0_12px_28px_-8px_rgba(245,158,11,0.6)]',
  },
  {
    slug: 'video-converter-tools',
    iconKey: 'video-converter-tools',
    title: 'Video Converter',
    gradient: 'from-[#0F766E] via-[#06B6D4] to-[#22D3EE]',
    border: 'border-[#67E8F9]/80',
    shadow: 'shadow-[0_12px_28px_-8px_rgba(6,182,212,0.6)]',
  },
  {
    slug: 'video-download-utilities',
    iconKey: 'quick-downloader',
    title: 'Video Downloader',
    gradient: 'from-[#BE185D] via-[#EC4899] to-[#F472B6]',
    border: 'border-[#F9A8D4]/80',
    shadow: 'shadow-[0_12px_28px_-8px_rgba(236,72,153,0.6)]',
  },
];

const FEATURE_CARDS = [
  {
    title: 'Create & Edit Videos Online',
    description: 'Trim, merge, crop, rotate, mute, and adjust video clips cleanly in your browser.',
    to: '/category/video-editing-tools',
    iconSlug: 'video-editing-tools' as CategorySlug,
    bg: 'from-[#EDE9FE] via-[#E0E7FF] to-[#FCE7F3] dark:from-[#1B1340] dark:via-[#161942] dark:to-[#29123B]',
    border: 'border-[#C4B5FD]/80 dark:border-[#6D28D9]/50',
    btn: 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7]',
    image: '/src/assets/images/hero_editing_workspace_1796544711848.jpg',
  },
  {
    title: 'Convert & Optimize Your Videos',
    description: 'Compress, convert, resize, and make MP4, MOV, WebM, and GIF files platform-ready.',
    to: '/category/video-converter-tools',
    iconSlug: 'video-converter-tools' as CategorySlug,
    bg: 'from-[#E0F2FE] via-[#DBEAFE] to-[#ECFEFF] dark:from-[#0C213D] dark:via-[#0D2847] dark:to-[#0C2B3B]',
    border: 'border-[#7DD3FC]/80 dark:border-[#0284C7]/50',
    btn: 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]',
    image: '/src/assets/images/cinema_production_setup_1796544765203.jpg',
  },
  {
    title: 'Make Video Thumbnails',
    description: 'Extract crisp HD frames, design bold YouTube covers, and resize thumbnails instantly.',
    to: '/category/thumbnail-cover-tools',
    iconSlug: 'thumbnail-cover-tools' as CategorySlug,
    bg: 'from-[#DBEAFE] via-[#E0E7FF] to-[#F3E8FF] dark:from-[#111D40] dark:via-[#171A45] dark:to-[#251340]',
    border: 'border-[#93C5FD]/80 dark:border-[#3B82F6]/50',
    btn: 'bg-gradient-to-r from-[#4F46E5] to-[#0EA5E9]',
    image: '/src/assets/images/creator_media_studio_1796544715585.jpg',
  },
  {
    title: 'Create Subtitles & Captions',
    description: 'Edit SRT/VTT timestamps, merge subtitle tracks, and format clean timed captions.',
    to: '/category/subtitle-caption-tools',
    iconSlug: 'subtitle-caption-tools' as CategorySlug,
    bg: 'from-[#FAE8FF] via-[#F3E8FF] to-[#E0F2FE] dark:from-[#26113D] dark:via-[#1D133B] dark:to-[#0E243B]',
    border: 'border-[#E879F9]/70 dark:border-[#C026D3]/50',
    btn: 'bg-gradient-to-r from-[#9333EA] to-[#EC4899]',
    image: '',
  },
];

const BENEFITS = [
  {
    icon: Zap,
    title: 'Fast & Easy Video Tools',
    color: 'from-[#FACC15] to-[#F59E0B]',
    textColor: 'text-[#B45309] dark:text-[#FDE047]',
  },
  {
    icon: ShieldCheck,
    title: 'High-Quality Output',
    color: 'from-[#10B981] to-[#06B6D4]',
    textColor: 'text-[#047857] dark:text-[#6EE7B7]',
  },
  {
    icon: Layers,
    title: 'Multiple Video Formats',
    color: 'from-[#9333EA] to-[#EC4899]',
    textColor: 'text-[#7E22CE] dark:text-[#E9D5FF]',
  },
  {
    icon: Sparkles,
    title: 'Private Local Processing',
    color: 'from-[#6366F1] to-[#0EA5E9]',
    textColor: 'text-[#4338CA] dark:text-[#A5B4FC]',
  },
  {
    icon: Users,
    title: 'For Creators & Businesses',
    color: 'from-[#0EA5E9] to-[#2563EB]',
    textColor: 'text-[#0369A1] dark:text-[#7DD3FC]',
  },
];

export function HomePage({ recentSlugs, savedSlugs, onToggleSave }: HomePageProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useSeo({
    title: 'RajVideoBox – Free Online Video Tools & Editors',
    description:
      'All-in-one browser-based video toolkit by RajToolBox Network: compress, convert, trim, merge, resize, extract audio, edit subtitles, and inspect videos privately.',
    canonicalPath: '/',
    jsonLd: [buildWebsiteSchema(), buildOrganizationSchema()],
  });

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = selectedCategory === 'all' ? TOOLS : getToolsByCategory(selectedCategory);
    if (!q) return selectedCategory === 'all' ? [] : base.slice(0, 8);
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

  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const featuredTools = useMemo(() => getFeaturedTools(), []);
  const newTools = useMemo(() => getNewTools().slice(0, 8), []);
  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .slice(0, 4),
    [recentSlugs]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCategory !== 'all') params.set('cat', selectedCategory);
    if (selectedCountry !== 'all') params.set('country', selectedCountry);
    const qs = params.toString();
    setIsSearchFocused(false);
    navigate(qs ? `/all-tools?${qs}` : '/all-tools');
  };

  const resetSearch = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedCountry('all');
  };

  const hasDropdown =
    isSearchFocused && (query.trim().length > 0 || selectedCategory !== 'all');

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] transition-colors duration-200">
      {/* 1. MAIN 3D HERO BANNER + 2. FOUR QUICK CATEGORY CARDS */}
      <section className="rvb-hero-bg relative overflow-hidden pt-6 sm:pt-8 pb-6 sm:pb-8">
        {/* Ambient neon orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#9333EA]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-1/5 h-64 w-64 rounded-full bg-[#0EA5E9]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-7">
          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-white">
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#E0E7FF]/90">
                EDIT <span className="text-[#06B6D4]">·</span> CONVERT{' '}
                <span className="text-[#06B6D4]">·</span> COMPRESS{' '}
                <span className="text-[#06B6D4]">·</span> CREATE{' '}
                <span className="text-[#06B6D4]">·</span> SHARE
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight drop-shadow-[0_4px_24px_rgba(147,51,234,0.45)]">
                Free Online{' '}
                <span className="block">Video Tools &amp;</span>
                <span className="bg-gradient-to-r from-[#E9D5FF] via-[#C084FC] to-[#38BDF8] bg-clip-text text-transparent">
                  Editors
                </span>
              </h1>

              <p className="max-w-lg text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                All-in-One Video Toolkit for Creators, YouTubers, Businesses and Everyone.{' '}
                <span className="text-white/90 font-medium">
                  {TOOLS.length} browser-based tools across {CATEGORIES.length} categories.
                </span>
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/all-tools"
                  className="rvb-gloss inline-flex items-center gap-2 rounded-full border-2 border-[#E9D5FF]/70 bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#C026D3] px-6 sm:px-7 py-3 text-sm sm:text-[15px] font-bold text-white shadow-[0_14px_32px_-6px_rgba(147,51,234,0.75)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <span className="relative z-10">Explore Video Tools</span>
                  <ArrowRight className="h-4 w-4 relative z-10" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Right 3D Studio Visual Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-xl">
                {/* Glowing backdrop ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#9333EA]/40 via-[#0EA5E9]/30 to-[#EC4899]/35 blur-2xl"
                />

                {/* Main showcase card */}
                <div className="relative overflow-hidden rounded-[24px] border border-[#38BDF8]/45 bg-[#0A1633] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_editing_workspace_1796544711848.jpg"
                      alt="RajVideoBox 4K video editing timeline and creator workspace"
                      width={960}
                      height={540}
                      onError={() => setHeroImgFailed(true)}
                      className="h-56 sm:h-68 lg:h-[300px] w-full object-cover opacity-90"
                    />
                  ) : (
                    <div className="flex h-56 sm:h-68 lg:h-[300px] w-full items-center justify-center bg-gradient-to-br from-[#1E1B4B] via-[#0B1638] to-[#0C4A6E]">
                      <Film className="h-20 w-20 text-[#38BDF8]/80" />
                    </div>
                  )}

                  {/* Gradient overlay for timeline UI polish */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2D]/90 via-[#071A2D]/20 to-transparent"
                  />

                  {/* Center floating play orb */}
                  <div
                    aria-hidden="true"
                    className="rvb-glow-pulse pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/60 bg-gradient-to-br from-[#9333EA]/90 to-[#06B6D4]/90 backdrop-blur-md text-white"
                  >
                    <Play className="h-7 w-7 fill-current ml-1" />
                  </div>

                  {/* Bottom glass timeline strip */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-[#071A2D]/80 backdrop-blur-md p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#BAE6FD]">
                      <span>00:00:12:08</span>
                      <span>MP4 · H.264 · 60 FPS</span>
                    </div>
                    <div className="grid grid-cols-12 gap-1 h-2.5">
                      <div className="col-span-5 rounded-sm bg-gradient-to-r from-[#9333EA] to-[#C084FC]" />
                      <div className="col-span-4 rounded-sm bg-gradient-to-r from-[#0EA5E9] to-[#22D3EE]" />
                      <div className="col-span-3 rounded-sm bg-gradient-to-r from-[#EC4899] to-[#F43F5E]" />
                    </div>
                    <div className="grid grid-cols-12 gap-1 h-1.5 opacity-80">
                      <div className="col-span-3 rounded-sm bg-[#34D399]" />
                      <div className="col-span-6 rounded-sm bg-[#FACC15]" />
                      <div className="col-span-3 rounded-sm bg-[#38BDF8]" />
                    </div>
                  </div>
                </div>

                {/* Floating 4K Ultra HD badge */}
                <div className="rvb-float-slow absolute -top-3 right-3 sm:-right-3 rounded-xl border-2 border-[#FDE047]/80 bg-gradient-to-br from-[#FACC15] to-[#F59E0B] px-3 py-1.5 text-center shadow-[0_12px_28px_-6px_rgba(250,204,21,0.7)]">
                  <p className="text-sm sm:text-base font-black leading-none text-[#101B3D]">4K</p>
                  <p className="text-[9px] font-bold tracking-wider uppercase text-[#101B3D]/90 leading-tight">
                    Ultra HD
                  </p>
                </div>

                {/* Floating creator play tile */}
                <div
                  aria-hidden="true"
                  className="rvb-float hidden sm:flex absolute -bottom-3 -left-4 h-12 w-12 items-center justify-center rounded-2xl border border-white/40 bg-gradient-to-br from-[#EC4899] to-[#F43F5E] text-white shadow-[0_12px_24px_-6px_rgba(244,63,94,0.75)] -rotate-6"
                >
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Four Quick Category Cards (matching reference image directly) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
            {QUICK_CATEGORY_CARDS.map((card) => (
              <Link
                key={card.slug}
                to={`/category/${card.slug}`}
                className={`rvb-gloss group flex items-center gap-3 rounded-2xl border-2 ${card.border} bg-gradient-to-br ${card.gradient} px-3.5 sm:px-5 py-3 sm:py-3.5 text-white ${card.shadow} transition-all duration-200 hover:-translate-y-1 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`}
              >
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 transition-transform duration-200 group-hover:scale-105">
                  <Category3DIcon slug={card.iconKey} className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
                <span className="text-xs sm:text-[15px] font-extrabold leading-tight drop-shadow-sm relative z-10">
                  {card.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GLOBAL SEARCH & ADVANCED FILTERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-2">
        <div ref={searchWrapRef} className="relative">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#101B3D] dark:text-[#22D3EE]" />
              <input
                type="search"
                value={query}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search video tools, editors, converters or categories..."
                aria-label="Search video tools, editors, converters or categories"
                className="w-full rounded-full border-2 border-[#D4E2F4] dark:border-[#243B63] bg-white dark:bg-[#0B1638] pl-12 sm:pl-14 pr-12 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#101B3D] dark:text-white placeholder:text-[#667494] dark:placeholder:text-[#8CA3C7] shadow-[0_10px_28px_-14px_rgba(16,27,61,0.2)] focus:border-[#9333EA] focus:outline-none focus:ring-2 focus:ring-[#9333EA]/25 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={resetSearch}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5B688A] hover:bg-[#F1F7FC] dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              aria-label="Toggle search filters"
              className={`rvb-gloss flex h-12 w-12 sm:h-[54px] sm:w-[64px] shrink-0 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                showFilters || selectedCategory !== 'all' || selectedCountry !== 'all'
                  ? 'border-[#FDE047] bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white shadow-[0_10px_24px_-6px_rgba(147,51,234,0.65)]'
                  : 'border-[#C084FC]/70 bg-gradient-to-br from-[#7C3AED] via-[#9333EA] to-[#A855F7] text-white shadow-[0_10px_24px_-6px_rgba(147,51,234,0.55)] hover:brightness-110'
              }`}
            >
              <SlidersHorizontal className="h-5 w-5 relative z-10" />
            </button>
          </form>

          {/* Expandable Advanced Filter Panel */}
          {showFilters && (
            <div className="mt-3 rounded-2xl border border-[#D4E2F4] dark:border-[#243B63] bg-white dark:bg-[#0B1638] p-4 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B688A] dark:text-[#9AB0D1] mb-1.5">
                  Category
                </label>
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as 'all' | CategorySlug)}
                    className="w-full appearance-none rounded-xl border border-[#D4E2F4] dark:border-[#243B63] bg-[#F8FBFF] dark:bg-[#071A2D] px-3.5 py-2.5 pr-9 text-sm font-medium text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
                  >
                    <option value="all">All 15 Categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B688A]" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B688A] dark:text-[#9AB0D1] mb-1.5">
                  Country Preset
                </label>
                <div className="relative">
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#D4E2F4] dark:border-[#243B63] bg-[#F8FBFF] dark:bg-[#071A2D] px-3.5 py-2.5 pr-9 text-sm font-medium text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
                  >
                    <option value="all">Global (All Countries)</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name} ({c.standardBroadcast})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B688A]" />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="flex-1 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-4 py-2.5 text-sm font-bold text-white cursor-pointer hover:opacity-95"
                >
                  Apply Filters
                </button>
                <button
                  type="button"
                  onClick={resetSearch}
                  className="rounded-xl border border-[#D4E2F4] dark:border-[#243B63] px-3.5 py-2.5 text-sm font-semibold text-[#5B688A] dark:text-[#9AB0D1] hover:text-[#101B3D] dark:hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {/* Instant Search Autocomplete Dropdown */}
          {hasDropdown && (
            <div className="absolute left-0 right-0 z-30 mt-2 max-h-[420px] overflow-y-auto rounded-2xl border border-[#D4E2F4] dark:border-[#243B63] bg-white dark:bg-[#0B1638] p-3 shadow-[0_20px_50px_-12px_rgba(16,27,61,0.35)]">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-[#E6EEF7] dark:border-[#1E3456]">
                <span className="text-xs font-mono text-[#5B688A] dark:text-[#9AB0D1]">
                  {searchResults.length} matching {searchResults.length === 1 ? 'tool' : 'tools'}
                  {matchingCategories.length > 0 && ` · ${matchingCategories.length} categories`}
                </span>
                <button
                  type="button"
                  onClick={resetSearch}
                  className="text-xs font-semibold text-[#9333EA] dark:text-[#22D3EE] hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {matchingCategories.length > 0 && (
                <div className="pt-2.5 pb-2">
                  <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B688A] dark:text-[#9AB0D1]">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-2 px-1">
                    {matchingCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        onClick={() => setIsSearchFocused(false)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-3 py-1.5 text-xs font-semibold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
                      >
                        <Category3DIcon slug={cat.slug} className="h-5 w-5" />
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[#EEF3FA] dark:divide-[#18294A] pt-1">
                  {searchResults.slice(0, 8).map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        to={`/tools/${tool.slug}`}
                        onClick={() => setIsSearchFocused(false)}
                        className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 hover:bg-[#F1F7FC] dark:hover:bg-white/5 transition-colors"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#9333EA] to-[#0EA5E9] text-white">
                          <ToolIcon name={tool.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#101B3D] dark:text-white truncate">
                            {tool.name}
                          </p>
                          <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1] truncate">
                            {tool.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#9333EA] dark:text-[#22D3EE] shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-8 text-center space-y-2">
                  <p className="text-sm font-bold text-[#101B3D] dark:text-white">
                    No matching tools found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">
                    Try keywords like MP4, GIF, compress, trim, thumbnail, subtitle, or recorder.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. POPULAR VIDEO CATEGORIES — SMOOTH AUTO-SCROLLING CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-sm">
              <Film className="h-4 w-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
              Popular Video Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <CategoryCarousel />
      </section>

      {/* 5. EXPLORE VIDEO TOOLS BY COUNTRY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 sm:p-6 shadow-[0_12px_32px_-20px_rgba(16,27,61,0.2)]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#0EA5E9] text-white shadow-sm">
                <Globe2 className="h-4 w-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
                Explore Video Tools by Country
              </h2>
            </div>
            <Link
              to="/countries"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}`}
                className="group flex flex-col items-center gap-1.5 rounded-2xl border border-[#E2ECF7] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-2 py-2.5 sm:py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9333EA]/60 hover:shadow-md"
              >
                <div className="rounded-full p-0.5 shadow-sm ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-110">
                  <CountryFlagIcon code={country.code} className="h-8 w-8 sm:h-10 sm:w-10" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#101B3D] dark:text-[#E2E8F0] truncate max-w-full">
                  {country.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VIDEO EDITING & CREATOR FEATURE CARDS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {FEATURE_CARDS.map((card) => (
            <div
              key={card.title}
              className={`group relative overflow-hidden rounded-3xl border ${card.border} bg-gradient-to-br ${card.bg} p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(16,27,61,0.22)] transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <div className="relative z-10 flex items-center gap-4 sm:gap-5">
                <div className="rvb-gloss flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur-md border border-white/80 dark:border-white/20 shadow-lg transition-transform duration-300 group-hover:scale-105">
                  {card.iconSlug === 'thumbnail-cover-tools' ? (
                    <ImageIcon className="h-10 w-10 sm:h-12 sm:w-12 text-[#2563EB] dark:text-[#60A5FA]" />
                  ) : card.iconSlug === 'subtitle-caption-tools' ? (
                    <Captions className="h-10 w-10 sm:h-12 sm:w-12 text-[#9333EA] dark:text-[#E879F9]" />
                  ) : (
                    <Category3DIcon slug={card.iconSlug} className="h-16 w-16 sm:h-20 sm:w-20" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-[#101B3D] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                    {card.description}
                  </p>
                  <div className="pt-1">
                    <Link
                      to={card.to}
                      className={`inline-flex items-center gap-1.5 rounded-full ${card.btn} px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-md transition-transform duration-200 hover:scale-105`}
                    >
                      Explore Tools <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PLATFORM BENEFITS SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 shadow-[0_10px_28px_-18px_rgba(16,27,61,0.18)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 divide-y sm:divide-y-0 lg:divide-x divide-[#E6EEF7] dark:divide-[#1E3456]">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="flex items-center justify-center sm:justify-start lg:justify-center gap-3 pt-2 sm:pt-0 lg:px-3 first:pt-0"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${b.color} text-white shadow-md`}
                >
                  <b.icon className="h-5 w-5" />
                </span>
                <span className="text-xs sm:text-[13px] font-extrabold leading-tight text-[#101B3D] dark:text-white">
                  {b.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED VIDEO TOOLS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#9333EA] to-[#A855F7] text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
              Featured Video Tools
            </h2>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              variant="featured"
              saved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>

      {/* Optional Recently Used Tools Strip */}
      {recentTools.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
          <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/80 px-4 sm:px-5 py-3.5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-[#22D3EE] mr-1">
              <Clock className="h-3.5 w-3.5" />
              Recent:
            </span>
            {recentTools.map((tool) => (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-3 py-1.5 text-xs font-semibold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
              >
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#22D3EE]" />
                {tool.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 9. RECENTLY ADDED TOOLS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="space-y-0.5">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
              Recently Added Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#5B688A] dark:text-[#9AB0D1]">
              Fresh browser-based editing, subtitle, thumbnail, recording, and creator tools.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 whitespace-nowrap shrink-0"
          >
            Explore All {TOOLS.length} Tools <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {newTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              saved={savedSlugs.includes(tool.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>

      {/* 10. ADVERTISEMENT SECTION — Cleanly placed near bottom BEFORE footer */}
      <section
        aria-label="Advertisement"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/70 px-4 py-5 flex justify-center">
          <ResponsiveContentAd />
        </div>
      </section>
    </div>
  );
}
