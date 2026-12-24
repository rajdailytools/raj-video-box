import { ArrowRight, ChevronRight, Code2, ExternalLink, GraduationCap, Layers, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NetworkSection } from '../components/NetworkSection';
import { PARENT_NETWORK_URL } from '../data/networkSites';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  SITE_ORIGIN,
  useSeo,
} from '../hooks/useSeo';

const FOUNDER_PHOTO_URL = '/assets/aistudio/1798105788942_f4e31304.jpg';

export function AboutFounderPage() {
  const pageTitle = 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics';
  const pageDescription =
    'Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms.';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Raj Singh Sengar',
    jobTitle: 'Founder of RajToolBox Network',
    description:
      'Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.',
    image: `${SITE_ORIGIN}${FOUNDER_PHOTO_URL}`,
    url: `${SITE_ORIGIN}/about-founder`,
    email: 'mailto:rajdailytools@gmail.com',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Bachelor of Science in Physics (B.Sc. Physics)',
    },
    knowsAbout: [
      'Website development',
      'Web technologies',
      'Digital platform development',
      'Technology innovation',
    ],
    sameAs: [PARENT_NETWORK_URL, `${SITE_ORIGIN}/`],
  };

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: pageTitle,
    description: pageDescription,
    url: `${SITE_ORIGIN}/about-founder`,
    mainEntity: {
      '@type': 'Person',
      name: 'Raj Singh Sengar',
      jobTitle: 'Founder of RajToolBox Network',
      image: `${SITE_ORIGIN}${FOUNDER_PHOTO_URL}`,
      url: `${SITE_ORIGIN}/about-founder`,
    },
  };

  useSeo({
    title: pageTitle,
    description: pageDescription,
    canonicalPath: '/about-founder',
    ogType: 'article',
    ogImage: `${SITE_ORIGIN}${FOUNDER_PHOTO_URL}`,
    robots: 'index, follow',
    jsonLd: [
      personSchema,
      profilePageSchema,
      buildOrganizationSchema(),
      buildWebsiteSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'About Founder', path: '/about-founder' },
      ]),
    ],
  });

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      {/* Hero Banner */}
      <section className="rvb-hero-bg relative overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#9333EA]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#0EA5E9]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6 text-white">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#CBD5E1]">
            <Link to="/" className="hover:text-[#22D3EE]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/about" className="hover:text-[#22D3EE]">
              About
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">About Founder</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-[26px] bg-gradient-to-br from-[#9333EA] via-[#06B6D4] to-[#EC4899] opacity-75 blur-md"
              />
              <div className="relative h-44 w-36 sm:h-52 sm:w-44 overflow-hidden rounded-3xl border-2 border-white/70 bg-[#0B1638] shadow-2xl">
                <img
                  src={FOUNDER_PHOTO_URL}
                  alt="Raj Singh Sengar, Founder of RajToolBox Network"
                  width={352}
                  height={416}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE]">
                Founder Profile · RajToolBox Network
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Raj Singh Sengar
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[#E9D5FF]">
                Founder of RajToolBox Network
              </p>
              <p className="inline-flex items-center gap-2 text-sm text-[#CBD5E1]">
                <GraduationCap className="h-4 w-4 text-[#FACC15]" />
                Qualification: <strong className="text-white">B.Sc. Physics</strong>
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PARENT_NETWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95"
                >
                  RajToolBox Network <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <Mail className="h-4 w-4" />
                  rajdailytools@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        <article className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-10 space-y-8 shadow-[0_14px_34px_-22px_rgba(16,27,61,0.2)]">
          <section className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#101B3D] dark:text-white">
              About Raj Singh Sengar
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital
              platforms focused on practical online tools, technology and useful digital resources.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              He holds a <strong className="text-[#101B3D] dark:text-white">B.Sc. Physics</strong>{' '}
              qualification and focuses on building accessible, single-purpose web platforms such as{' '}
              <Link to="/" className="font-semibold text-[#7C3AED] dark:text-[#22D3EE] hover:underline">
                RajVideoBox
              </Link>{' '}
              so everyday users can solve practical tasks directly in their web browsers.
            </p>
          </section>

          <section className="space-y-4 pt-6 border-t border-[#E6EEF7] dark:border-[#1E3456]">
            <h2 className="text-2xl font-extrabold text-[#101B3D] dark:text-white">
              Areas of Interest
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Website Development',
                  desc: 'Designing clean, responsive, and dependable web platforms for everyday tasks.',
                  icon: Code2,
                  color: 'from-[#2563EB] to-[#06B6D4]',
                },
                {
                  title: 'Web Technologies',
                  desc: 'Applying modern browser capabilities to create practical client-side utilities.',
                  icon: Layers,
                  color: 'from-[#7C3AED] to-[#A855F7]',
                },
                {
                  title: 'Digital Platform Development',
                  desc: 'Growing focused tool websites across the RajToolBox Network.',
                  icon: ExternalLink,
                  color: 'from-[#0D9488] to-[#0EA5E9]',
                },
                {
                  title: 'Technology Innovation',
                  desc: 'Exploring useful ways technology can simplify daily workflows and learning.',
                  icon: Sparkles,
                  color: 'from-[#9333EA] to-[#EC4899]',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2ECF7] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] p-4 flex items-start gap-3.5"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-sm`}
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#101B3D] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#5B688A] dark:text-[#9AB0D1] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#E6EEF7] dark:border-[#1E3456]">
            <h2 className="text-2xl font-extrabold text-[#101B3D] dark:text-white">
              Contact &amp; Links
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
              For feedback, platform questions, or suggestions across RajVideoBox or the
              RajToolBox Network, reach out via email or the contact page.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="mailto:rajdailytools@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white"
              >
                <Mail className="h-4 w-4" />
                rajdailytools@gmail.com
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-5 py-2.5 text-sm font-bold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
              >
                Contact Page <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-5 py-2.5 text-sm font-bold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
              >
                About RajVideoBox <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </article>
      </div>

      {/* Explore the RajToolBox Network */}
      <NetworkSection />
    </div>
  );
}
