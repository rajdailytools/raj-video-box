import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdsterraBanner320x50 } from '../components/AdsterraAds';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

// /about
export function AboutPage() {
  useSeo({
    title: 'About RajVideoBox & Raj Singh Sengar | RajToolBox Network',
    description:
      'Learn about RajVideoBox, a browser-based online video tools platform created by Raj Singh Sengar as part of the RajToolBox Network.',
    canonicalPath: '/about',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          Part of RajToolBox Network
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          About RajVideoBox
        </h1>
        <p className="text-lg text-[#77738A] dark:text-[#A7A2BD]">
          Powerful Video Tools. Made Simple.
        </p>
      </header>

      <div className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#171426] dark:text-[#F4F2FA]">What We Built</h2>
          <p>
            RajVideoBox (<span className="font-mono text-xs sm:text-sm">https://rajvideobox.online</span>) is
            an online video utilities platform built to make everyday video preparation fast,
            straightforward, and private. Instead of forcing creators, students, developers, and
            everyday users to install heavy desktop software or wait in server upload queues,
            RajVideoBox brings 42 practical tools across 15 categories directly to the web browser.
          </p>
          <p>
            From shrinking oversized MP4 files and converting QuickTime MOV clips to trimming
            recordings, creating GIFs, extracting MP3 audio, resizing for YouTube, Instagram, and
            TikTok, and calculating exact bitrates or SMPTE timecodes—each tool has a focused page
            with clear controls and honest progress reporting.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#EAE7F2] dark:border-[#2B2542]">
          <h2 className="text-xl font-bold text-[#171426] dark:text-[#F4F2FA]">
            Founder &amp; Network
          </h2>
          <p>
            RajVideoBox was founded by <strong className="text-[#171426] dark:text-[#F4F2FA]">Raj Singh Sengar</strong> in
            India as part of the <strong className="text-[#171426] dark:text-[#F4F2FA]">RajToolBox Network</strong>.
            The goal behind the network is simple: create clean, dependable, single-purpose online
            tools that respect users’ time, devices, and privacy.
          </p>
        </section>
      </div>

      <AdsterraBanner320x50 />

      <div className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#171426] dark:text-[#F4F2FA]">
            Local-First Browser Processing
          </h2>
          <p>
            Video files can be personal or confidential. Wherever browser technology allows,
            RajVideoBox executes video operations locally on your device via WebAssembly
            (FFmpeg.wasm) and native HTML5 Canvas / Media APIs. Your files are not transmitted to
            an external video storage server, and temporary browser memory is released when you
            reset or close a tool.
          </p>
        </section>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            to="/all-tools"
            className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9]"
          >
            Explore All 42 Video Tools
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-5 py-3 text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]"
          >
            Contact RajVideoBox
          </Link>
        </div>
      </div>
    </div>
  );
}

// /contact
export function ContactPage() {
  useSeo({
    title: 'Contact Us | RajVideoBox',
    description:
      'Get in touch with RajVideoBox regarding feedback, bug reports, or tool suggestions. Part of RajToolBox Network.',
    canonicalPath: '/contact',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Feedback');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidatedDemo(true);
    } else {
      setValidatedDemo(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          RajVideoBox Support &amp; Feedback
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          Contact Us
        </h1>
        <p className="text-base text-[#77738A] dark:text-[#A7A2BD]">
          Have a tool suggestion, format request, or bug report for RajVideoBox? Validate your
          message below.
        </p>
      </header>

      {/* Transparent Demo Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/[0.06] dark:bg-[#7C3AED]/15 p-4 text-sm text-[#171426] dark:text-[#F4F2FA]">
        <Info className="h-5 w-5 text-[#7C3AED] dark:text-[#C084FC] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Client-Side Demo Form Notice:</strong> RajVideoBox currently runs as a pure
          client-side web application without a mail-delivery backend server. Submitting this form
          validates your fields locally and previews your formatted message—it does{' '}
          <strong>not</strong> transmit an email over a server.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="c-name" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
              Your Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-4 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] focus:border-[#7C3AED] focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#F43F5E]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="c-email" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-4 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] focus:border-[#7C3AED] focus:outline-none"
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
          <label htmlFor="c-topic" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
            Topic
          </label>
          <select
            id="c-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-4 py-2.5 text-sm text-[#171426] dark:text-[#F4F2FA]"
          >
            <option value="Tool Feedback">Tool Feedback</option>
            <option value="Report a Bug">Report a Bug</option>
            <option value="Request a New Video Tool">Request a New Video Tool</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="c-msg" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
            Message
          </label>
          <textarea
            id="c-msg"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your question, feedback, or video format issue…"
            className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-4 py-3 text-sm text-[#171426] dark:text-[#F4F2FA] focus:border-[#7C3AED] focus:outline-none"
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
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.45)] hover:opacity-95 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Validate Form (Demo Preview)
        </button>

        {validatedDemo && (
          <div
            role="status"
            className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200 space-y-2"
          >
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Form validated locally (Demo mode — no message was sent to a server)</span>
            </div>
            <p className="text-xs opacity-90">
              All fields passed validation for <strong>{name}</strong> ({email}) under topic{' '}
              <strong>{topic}</strong>. To enable live inbox delivery in production, connect this
              form to an email API or backend endpoint on{' '}
              <span className="font-mono">rajvideobox.online</span>.
            </p>
          </div>
        )}
      </form>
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
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          RajVideoBox Legal Documentation
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          {title}
        </h1>
        <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD]">
          Effective Domain: https://rajvideobox.online · RajToolBox Network
        </p>
      </header>

      <article className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#524E66] dark:text-[#C4BFE0]">
        {children}
      </article>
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
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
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
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
          2. Local Browser Storage
        </h2>
        <p>
          RajVideoBox uses your browser’s <span className="font-mono text-xs">localStorage</span>{' '}
          strictly to remember your Light/Dark theme preference and your list of recently used tools
          for quicker discovery. You can clear this data at any time from the All Tools page or your
          browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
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
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using RajVideoBox (<span className="font-mono text-xs">https://rajvideobox.online</span>),
          you agree to use these tools lawfully and responsibly. You retain full ownership and
          responsibility for all media files you process with our tools.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
          2. Acceptable Use &amp; Copyright
        </h2>
        <p>
          You must only process videos, audio tracks, and images that you own or have legal
          permission to edit, convert, or distribute. RajVideoBox does not host or distribute user
          content.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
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
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
          1. Tools Provided “As Is”
        </h2>
        <p>
          All 42 tools, calculators, and technical specifications on RajVideoBox are provided on an
          “as is” basis without warranties of any kind. While we verify calculations and FFmpeg
          commands carefully, output file sizes and codec compatibility can vary across source
          footage and playback devices.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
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
