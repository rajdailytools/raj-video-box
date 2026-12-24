import { AlertCircle, Check, Copy, ExternalLink, Info, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdsterraBanner320x50 } from '../components/AdsterraAds';
import { NetworkSection } from '../components/NetworkSection';
import { PARENT_NETWORK_URL } from '../data/networkSites';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';

// /about
export function AboutPage() {
  useSeo({
    title: 'About RajVideoBox & RajToolBox Network',
    description:
      'Learn about RajVideoBox, part of the RajToolBox Network, offering 42 browser-based video tools across 15 categories and 18 educational video guides.',
    canonicalPath: '/about',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  });

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <header className="space-y-3">
          <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#22D3EE]">
            Part of RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
            About RajVideoBox
          </h1>
          <p className="text-lg text-[#5B688A] dark:text-[#9AB0D1]">
            Powerful Video Tools. Made Simple.
          </p>
        </header>

        <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">What We Built</h2>
            <p>
              RajVideoBox (
              <span className="font-mono text-xs sm:text-sm">https://www.rajvideobox.online/</span>)
              is a browser-based video tools platform and educational resource hub within the{' '}
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
              >
                RajToolBox Network <ExternalLink className="h-3.5 w-3.5" />
              </a>
              . It brings 42 practical tools across 15 categories together with 18 original video
              creation and technology guides directly in the web browser.
            </p>
            <p>
              Implemented capabilities currently include video compression, format conversion (MP4,
              MOV, WebM, GIF, MP3), trimming, cutting, merging, cropping, rotating, speed adjustment,
              resolution and metadata checking, screen and webcam recording, subtitle editing and
              formatting, thumbnail making and resizing, audio muting, and planning calculators.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#E6EEF7] dark:border-[#1E3456]">
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
              Parent Network &amp; Founder
            </h2>
            <p>
              RajVideoBox is part of the{' '}
              <strong className="text-[#101B3D] dark:text-white">RajToolBox Network</strong> (
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs sm:text-sm text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
              >
                https://www.rajtoolbox.com/
              </a>
              ), founded by{' '}
              <Link
                to="/about-founder"
                className="font-semibold text-[#101B3D] dark:text-white hover:text-[#7C3AED] dark:hover:text-[#22D3EE] underline decoration-[#9333EA]/40 underline-offset-2"
              >
                Raj Singh Sengar
              </Link>{' '}
              (B.Sc. Physics). The network focuses on building practical, single-purpose online
              tools and useful digital resources.
            </p>
          </section>
        </div>

        <AdsterraBanner320x50 />

        <div className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
              Local-First Browser Processing
            </h2>
            <p>
              Video files can be personal or confidential. RajVideoBox runs video processing
              operations locally on your device using WebAssembly (FFmpeg.wasm) and standard HTML5
              Canvas / Media APIs. Your files are not uploaded to an external video storage server,
              and temporary browser memory is released when you reset or close a tool.
            </p>
          </section>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/all-tools"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-3 text-sm font-bold text-white hover:opacity-95"
            >
              Explore All 42 Video Tools
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center justify-center rounded-full border border-[#D8E5F5] dark:border-[#1E3456] px-5 py-3 text-sm font-bold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
            >
              Read Video Guides
            </Link>
            <Link
              to="/about-founder"
              className="inline-flex items-center justify-center rounded-full border border-[#D8E5F5] dark:border-[#1E3456] px-5 py-3 text-sm font-bold text-[#101B3D] dark:text-white hover:border-[#9333EA]"
            >
              About Founder
            </Link>
          </div>
        </div>
      </div>

      <NetworkSection />
    </div>
  );
}

// /contact
export function ContactPage() {
  useSeo({
    title: 'Contact RajVideoBox – rajdailytools@gmail.com',
    description:
      'Contact Raj Singh Sengar and the RajVideoBox team at rajdailytools@gmail.com for feedback, tool suggestions, or bug reports.',
    canonicalPath: '/contact',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    setCopied(false);

    if (Object.keys(nextErrors).length === 0) {
      const formattedBody = [
        `Name: ${fullName.trim()}`,
        `Reply Email: ${email.trim()}`,
        '',
        message.trim(),
      ].join('\n');
      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject.trim()
      )}&body=${encodeURIComponent(formattedBody)}`;
      setPreparedMailto(mailtoHref);
    } else {
      setPreparedMailto(null);
    }
  };

  const handleCopy = async () => {
    const text = `To: ${CONTACT_EMAIL}\nSubject: ${subject.trim()}\nFrom: ${fullName.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <header className="space-y-3">
          <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#22D3EE]">
            RajVideoBox · RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
            Contact Us
          </h1>
          <p className="text-base text-[#5B688A] dark:text-[#9AB0D1]">
            Have feedback, a tool suggestion, or a bug report? Reach out directly by email or
            prepare your message below.
          </p>
        </header>

        {/* Direct Contact Details */}
        <div className="rounded-2xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 text-sm">
            <p className="text-[#5B688A] dark:text-[#9AB0D1]">
              Founder:{' '}
              <Link
                to="/about-founder"
                className="font-bold text-[#101B3D] dark:text-white hover:text-[#7C3AED] dark:hover:text-[#22D3EE]"
              >
                Raj Singh Sengar
              </Link>
            </p>
            <p className="text-[#5B688A] dark:text-[#9AB0D1]">
              Email:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono font-semibold text-[#7C3AED] dark:text-[#22D3EE] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 shrink-0"
          >
            <Mail className="h-4 w-4" />
            Email Directly
          </a>
        </div>

        {/* Honest Backend Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#9333EA]/30 bg-[#9333EA]/[0.06] dark:bg-[#9333EA]/15 p-4 text-sm text-[#101B3D] dark:text-[#E2E8F0]">
          <Info className="h-5 w-5 text-[#7C3AED] dark:text-[#22D3EE] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            This site currently operates as a client-side web application without a server-side
            mail delivery backend. Submitting the form validates your details and prepares a ready-to-send{' '}
            <span className="font-mono text-xs">mailto:</span> email draft to{' '}
            <strong>{CONTACT_EMAIL}</strong>—no message is transmitted automatically by this page.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="c-name"
                className="block text-sm font-semibold text-[#101B3D] dark:text-white mb-1.5"
              >
                Full Name
              </label>
              <input
                id="c-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-[#F43F5E]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="c-email"
                className="block text-sm font-semibold text-[#101B3D] dark:text-white mb-1.5"
              >
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-[#F43F5E]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="c-subject"
              className="block text-sm font-semibold text-[#101B3D] dark:text-white mb-1.5"
            >
              Subject
            </label>
            <input
              id="c-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Tool suggestion or bug report"
              className="w-full rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
            />
            {errors.subject && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#F43F5E]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="c-msg"
              className="block text-sm font-semibold text-[#101B3D] dark:text-white mb-1.5"
            >
              Message
            </label>
            <textarea
              id="c-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your question, feedback, or video format issue…"
              className="w-full rounded-xl border border-[#D8E5F5] dark:border-[#1E3456] bg-[#F8FBFF] dark:bg-[#071A2D] px-4 py-3 text-sm text-[#101B3D] dark:text-white focus:border-[#9333EA] focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#F43F5E]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Validate &amp; Prepare Email
          </button>

          {preparedMailto && (
            <div
              role="status"
              className="rounded-2xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/[0.08] dark:bg-[#0EA5E9]/15 p-4 text-sm text-[#101B3D] dark:text-[#E2E8F0] space-y-3"
            >
              <p className="font-bold">
                Your message is validated and ready—not sent yet.
              </p>
              <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                No backend mail server is connected to submit automatically. Open your email client
                below or copy the formatted message and email{' '}
                <strong className="font-mono">{CONTACT_EMAIL}</strong>.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={preparedMailto}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-4 py-2 text-xs font-bold text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open in Email App
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-4 py-2 text-xs font-bold text-[#101B3D] dark:text-white cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

// Legal Page Shell
function LegalPageLayout({
  title,
  canonicalPath,
  description,
  children,
}: {
  title: string;
  canonicalPath: string;
  description: string;
  children: React.ReactNode;
}) {
  useSeo({
    title: `${title} | RajVideoBox`,
    description,
    canonicalPath,
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: title, path: canonicalPath },
      ]),
    ],
  });

  return (
    <div className="bg-[#F1F7FC] dark:bg-[#071324] min-h-[70vh] transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#22D3EE]">
            RajVideoBox Legal Documentation
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B3D] dark:text-white">
            {title}
          </h1>
          <p className="text-xs font-mono text-[#5B688A] dark:text-[#9AB0D1]">
            Effective Domain: https://www.rajvideobox.online/ · RajToolBox Network
          </p>
        </header>

        <article className="rounded-3xl border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          {children}
        </article>
      </div>
    </div>
  );
}

// /privacy-policy
export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      canonicalPath="/privacy-policy"
      description="Privacy Policy for RajVideoBox explaining local browser-based video processing and minimal localStorage preferences."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Local Browser-Based Processing
        </h2>
        <p>
          RajVideoBox is designed around local processing. When you compress, convert, trim, cut,
          merge, crop, rotate, resize, or inspect a video on RajVideoBox, your file is processed
          inside your browser using WebAssembly (FFmpeg.wasm) and standard HTML5 APIs. We do not
          upload, store, inspect, or retain copies of your video or audio files on any server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Local Browser Storage
        </h2>
        <p>
          RajVideoBox uses your browser’s <span className="font-mono text-xs">localStorage</span>{' '}
          strictly to remember your Light/Dark theme preference, saved favorite tools, and recently
          used tools for quicker discovery. You can clear this data at any time from the Saved Tools
          page or your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          3. Third-Party Static Assets
        </h2>
        <p>
          To execute WebAssembly video processing, your browser downloads static FFmpeg.wasm core
          files from public content delivery networks (jsDelivr / unpkg) and typography from Google
          Fonts. Standard HTTP requests to those CDNs do not include any of your video files.
        </p>
      </section>
    </LegalPageLayout>
  );
}

// /terms-and-conditions
export function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms and Conditions"
      canonicalPath="/terms-and-conditions"
      description="Terms and Conditions governing use of RajVideoBox online video tools, part of RajToolBox Network."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using RajVideoBox (
          <span className="font-mono text-xs">https://www.rajvideobox.online/</span>), you agree to
          use these tools lawfully and responsibly. You retain full ownership and responsibility for
          all media files you process with our tools.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Acceptable Use &amp; Copyright
        </h2>
        <p>
          You must only process videos, audio tracks, and images that you own or have legal
          permission to edit, convert, or distribute. RajVideoBox does not host or distribute user
          content.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          3. Browser Hardware &amp; Memory Limitations
        </h2>
        <p>
          Because encoding happens inside your browser tab, performance and maximum supported file
          sizes depend on your device’s CPU, available RAM, and browser WebAssembly limits. Always
          keep a backup copy of your original footage before editing or compressing.
        </p>
      </section>
    </LegalPageLayout>
  );
}

// /disclaimer
export function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Disclaimer"
      canonicalPath="/disclaimer"
      description="Disclaimer regarding browser-based media tools, encoding accuracy, and third-party platform specifications on RajVideoBox."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Tools Provided “As Is”
        </h2>
        <p>
          All 42 tools, calculators, guides, and technical specifications on RajVideoBox are
          provided on an “as is” basis without warranties of any kind. While we verify calculations
          and FFmpeg commands carefully, output file sizes and codec compatibility can vary across
          source footage and playback devices.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Third-Party Platform Trademarks
        </h2>
        <p>
          Names such as YouTube, Instagram, TikTok, Discord, WhatsApp, QuickTime, and Apple are
          trademarks of their respective owners. RajVideoBox is an independent platform within the
          RajToolBox Network and is not affiliated with or endorsed by those companies.
        </p>
      </section>
    </LegalPageLayout>
  );
}
