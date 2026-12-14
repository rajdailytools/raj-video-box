import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { useRecentTools } from './hooks/useRecentTools';
import { useSeo } from './hooks/useSeo';
import { useTheme } from './hooks/useTheme';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesIndexPage, CategoryDetailPage } from './pages/CategoriesPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/StaticPages';
import { ToolPage } from './pages/ToolPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  useSeo({
    title: '404 – Page Not Found | RajVideoBox',
    description: 'The requested page does not exist on RajVideoBox.',
    canonicalPath: '',
    robots: 'noindex, nofollow',
  });

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-4">
      <p className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#C084FC]">404</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171426] dark:text-[#F4F2FA]">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[#77738A] dark:text-[#A7A2BD]">
        The page you requested does not exist on RajVideoBox.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9]"
        >
          Return Home
        </Link>
        <Link
          to="/all-tools"
          className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-5 py-3 text-sm font-semibold text-[#171426] dark:text-[#F4F2FA]"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { recentSlugs, recordToolVisit, clearRecent } = useRecentTools();
  const [searchOpen, setSearchOpen] = useState(false);

  // Global '/' keyboard shortcut to open search modal when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !searchOpen &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FF] text-[#171426] dark:bg-[#100D1B] dark:text-[#F4F2FA] transition-colors duration-200">
      <ScrollToTop />
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage recentSlugs={recentSlugs} />} />
          <Route
            path="/all-tools"
            element={<AllToolsPage recentSlugs={recentSlugs} onClearRecent={clearRecent} />}
          />
          <Route path="/categories" element={<CategoriesIndexPage />} />
          <Route path="/category/:slug" element={<CategoryDetailPage />} />
          <Route path="/tools/:slug" element={<ToolPage onRecordRecent={recordToolVisit} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        recentSlugs={recentSlugs}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
