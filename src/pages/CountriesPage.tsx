import { ArrowRight, ChevronRight, Globe2, Radio } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ResponsiveContentAd } from '../components/AdsterraAds';
import { Category3DIcon, CountryFlagIcon } from '../components/Category3DIcons';
import { ToolCard } from '../components/ToolCard';
import { getCategoryBySlug } from '../data/categories';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { getToolsByCategory, TOOLS } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

export function CountriesIndexPage() {
  useSeo({
    title: 'Explore Video Tools by Country – 10 Global Regions | RajVideoBox',
    description:
      'Explore browser-based RajVideoBox video tools across India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan with regional broadcast FPS guides.',
    canonicalPath: '/countries',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Countries', path: '/countries' },
      ]),
    ],
  });

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <section className="rvb-hero-bg relative overflow-hidden py-10 sm:py-14">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3 text-white">
          <p className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
            <Globe2 className="h-4 w-4" />
            International Creator Workflows
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Explore Video Tools by Country
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Every RajVideoBox tool runs in your browser worldwide. Pick a country below to see
            regional broadcast standards (PAL/NTSC), recommended frame rates, and popular creator
            platforms.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 shadow-[0_12px_30px_-20px_rgba(16,27,61,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-[#9333EA]/65"
            >
              <div className="space-y-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="rounded-full p-0.5 ring-2 ring-[#E2ECF7] dark:ring-[#1E3456] shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <CountryFlagIcon code={country.code} className="h-12 w-12" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#101B3D] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE] transition-colors">
                      {country.name}
                    </h2>
                    <p className="text-xs font-mono text-[#5B688A] dark:text-[#9AB0D1]">
                      {country.standardBroadcast}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5B688A] dark:text-[#9AB0D1] leading-relaxed line-clamp-3">
                  {country.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {country.popularPlatforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-lg border border-[#E2ECF7] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-2 py-0.5 text-[11px] font-semibold text-[#101B3D] dark:text-[#CBD5E1]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E6EEF7] dark:border-[#1E3456] flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-[#22D3EE]">
                <span>Explore {country.name}</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#101B3D] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white/80 dark:bg-[#0B1638]/70 px-4 py-5 flex justify-center">
          <ResponsiveContentAd />
        </div>
      </div>
    </div>
  );
}

interface CountryDetailPageProps {
  savedSlugs: string[];
  onToggleSave: (slug: string) => void;
}

export function CountryDetailPage({ savedSlugs, onToggleSave }: CountryDetailPageProps) {
  const { slug = '' } = useParams();
  const country = getCountryBySlug(slug);

  useSeo({
    title: country ? country.seoTitle : '404 – Country Not Found | RajVideoBox',
    description: country
      ? country.seoDescription
      : 'The requested country guide does not exist on RajVideoBox.',
    canonicalPath: country ? `/country/${country.slug}` : '',
    robots: country ? 'index, follow' : 'noindex, nofollow',
    jsonLd: country
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/countries' },
            { name: country.name, path: `/country/${country.slug}` },
          ]),
        ]
      : [],
  });

  if (!country) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          Country guide not found
        </h1>
        <p className="text-sm sm:text-base text-[#5B688A] dark:text-[#9AB0D1]">
          Choose from our 10 supported regional creator guides below.
        </p>
        <Link
          to="/countries"
          className="inline-flex rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white"
        >
          View All Countries
        </Link>
      </div>
    );
  }

  const featuredCats = country.featuredCategories
    .map((cs) => getCategoryBySlug(cs))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const recommendedTools = Array.from(
    new Map(
      country.featuredCategories
        .flatMap((cs) => getToolsByCategory(cs))
        .map((t) => [t.slug, t])
    ).values()
  ).slice(0, 12);

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <section className="rvb-hero-bg relative overflow-hidden py-10 sm:py-14">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 text-white">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#CBD5E1]">
            <Link to="/" className="hover:text-[#22D3EE]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/countries" className="hover:text-[#22D3EE]">
              Countries
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">{country.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="rounded-full p-1 ring-2 ring-white/40 bg-white/10 shadow-xl shrink-0">
              <CountryFlagIcon code={country.code} className="h-16 w-16 sm:h-20 sm:w-20" />
            </div>
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
                Global Browser Access · {country.code}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Video Tools for Creators in {country.name}
              </h1>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {country.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-3xl">
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                Broadcast Standard
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-extrabold">
                <Radio className="h-4 w-4 text-[#22D3EE]" />
                {country.standardBroadcast}
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                Common Frame Rates
              </p>
              <p className="mt-1 text-sm font-extrabold">{country.recommendedFps}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                Popular Platforms
              </p>
              <p className="mt-1 text-xs sm:text-sm font-bold leading-snug">
                {country.popularPlatforms.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Honest Regional Note */}
        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          <strong className="text-[#101B3D] dark:text-white">Regional Workflow Note:</strong>{' '}
          {country.regionNote} There are no country-only locks—all {TOOLS.length} RajVideoBox tools
          are available globally in your browser.
        </div>

        {/* Highlighted Categories */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
            Popular Categories in {country.name}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCats.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-4 hover:border-[#9333EA]/65 transition-all"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradientClass}`}
                >
                  <Category3DIcon slug={cat.slug} className="h-9 w-9" />
                </div>
                <span className="text-sm font-extrabold text-[#101B3D] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE]">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Recommended Published Tools */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101B3D] dark:text-white">
              Popular Video Tools for {country.name}
            </h2>
            <Link
              to="/all-tools"
              className="text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
            >
              View All {TOOLS.length} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {recommendedTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                saved={savedSlugs.includes(tool.slug)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>

        {/* Other Countries Strip */}
        <section className="space-y-4 pt-6 border-t border-[#D8E5F5] dark:border-[#1E3456]">
          <h2 className="text-lg font-extrabold text-[#101B3D] dark:text-white">
            Explore Other Countries
          </h2>
          <div className="grid grid-cols-5 lg:grid-cols-10 gap-2.5">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="flex flex-col items-center gap-1 rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-2 hover:border-[#9333EA]"
              >
                <CountryFlagIcon code={c.code} className="h-8 w-8" />
                <span className="text-[11px] font-bold text-[#101B3D] dark:text-white truncate max-w-full">
                  {c.name}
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
