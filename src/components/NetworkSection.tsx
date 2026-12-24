import {
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  Dumbbell,
  ExternalLink,
  FileText,
  Gauge,
  Globe,
  GraduationCap,
  HeartHandshake,
  Home,
  Languages,
  Music,
  Package,
  PawPrint,
  Plane,
  PlayCircle,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { PARENT_NETWORK_URL, RAJTOOLBOX_NETWORK_SITES } from '../data/networkSites';

const NETWORK_ICONS: Record<string, ComponentType<LucideProps>> = {
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  Dumbbell,
  FileText,
  Gauge,
  GraduationCap,
  HeartHandshake,
  Home,
  Languages,
  Music,
  Package,
  PawPrint,
  Plane,
  PlayCircle,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
};

export function NetworkSection() {
  return (
    <section
      id="network"
      aria-labelledby="network-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 scroll-mt-20"
    >
      <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 sm:p-8 shadow-[0_14px_36px_-22px_rgba(16,27,61,0.22)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#22D3EE]">
              <Globe className="h-4 w-4" />
              RajToolBox Network · 26 Platforms
            </div>
            <h2
              id="network-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101B3D] dark:text-white"
            >
              Explore the RajToolBox Network
            </h2>
            <p className="text-sm text-[#5B688A] dark:text-[#9AB0D1] leading-relaxed">
              Practical online tools, calculators, and digital platforms built under the{' '}
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
              >
                RajToolBox Network
              </a>
              .
            </p>
          </div>

          <a
            href={PARENT_NETWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Visit rajtoolbox.com <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
          {RAJTOOLBOX_NETWORK_SITES.map((site) => {
            const Icon = NETWORK_ICONS[site.icon] || Globe;

            const innerContent = (
              <>
                <div className="flex items-start gap-3">
                  <span
                    className={`rvb-gloss flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${site.gradient} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5 relative z-10" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-[#101B3D] dark:text-white truncate group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE] transition-colors">
                        {site.name}
                      </h3>
                      {site.url ? (
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9AB0D1] group-hover:text-[#7C3AED] dark:group-hover:text-[#22D3EE]" />
                      ) : (
                        <span className="text-[10px] font-mono font-semibold text-[#5B688A] dark:text-[#9AB0D1] shrink-0">
                          Soon
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-[#5B688A] dark:text-[#9AB0D1] line-clamp-2">
                      {site.description}
                    </p>
                    {site.isCurrent && (
                      <p className="text-[10px] font-mono font-bold text-[#7C3AED] dark:text-[#22D3EE]">
                        You are here
                      </p>
                    )}
                    {!site.url && (
                      <p className="text-[10px] font-mono text-[#77738A] dark:text-[#9AB0D1]">
                        Verified URL not yet published
                      </p>
                    )}
                  </div>
                </div>
              </>
            );

            if (!site.url) {
              return (
                <div
                  key={site.id}
                  className="group rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#243B63] bg-[#F8FBFF] dark:bg-[#071A2D]/60 p-4 opacity-90"
                >
                  {innerContent}
                </div>
              );
            }

            return (
              <a
                key={site.id}
                href={site.url}
                target={site.isCurrent ? undefined : '_blank'}
                rel={site.isCurrent ? undefined : 'noopener noreferrer'}
                className={`group block rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA] ${
                  site.isCurrent
                    ? 'border-[#9333EA]/60 bg-[#9333EA]/[0.05] dark:bg-[#9333EA]/15'
                    : 'border-[#E2ECF7] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] hover:border-[#9333EA]/60'
                }`}
              >
                {innerContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
