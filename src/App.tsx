import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { useRecentTools } from './hooks/useRecentTools';
import { useSavedTools } from './hooks/useSavedTools';
import { useSeo } from './hooks/useSeo';
import { useTheme } from './hooks/useTheme';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesIndexPage, CategoryDetailPage } from './pages/CategoriesPage';
import { GuideDetailPage, GuidesIndexPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/StaticPages';
import { ToolPage } from './pages/ToolPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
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
      <p className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#22D3EE]">404</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[#5B688A] dark:text-[#9AB0D1]">
        The page you requested does not exist on RajVideoBox.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0EA5E9] px-5 py-3 text-sm font-bold text-white hover:opacity-95"
        >
          Return Home
        </Link>
        <Link
          to="/all-tools"
          className="rounded-full border border-[#D8E5F5] dark:border-[#1E3456] bg-white dark:bg-[#0B1638] px-5 py-3 text-sm font-bold text-[#101B3D] dark:text-white"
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
  const { savedSlugs, toggleSaved, clearSaved } = useSavedTools();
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
    <div className="min-h-screen flex flex-col bg-[#F1F7FC] text-[#101B3D] dark:bg-[#071324] dark:text-[#F4F7FC] transition-colors duration-200">
      <ScrollToTop />
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        savedCount={savedSlugs.length}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                recentSlugs={recentSlugs}
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route
            path="/all-tools"
            element={
              <AllToolsPage
                recentSlugs={recentSlugs}
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
                onClearRecent={clearRecent}
              />
            }
          />
          <Route
            path="/categories"
            element={
              <CategoriesIndexPage
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route
            path="/category/:slug"
            element={
              <CategoryDetailPage
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route path="/guides" element={<GuidesIndexPage />} />
          <Route
            path="/guides/:slug"
            element={
              <GuideDetailPage
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedToolsPage
                savedSlugs={savedSlugs}
                recentSlugs={recentSlugs}
                onToggleSave={toggleSaved}
                onClearSaved={clearSaved}
                onClearRecent={clearRecent}
              />
            }
          />
          <Route
            path="/tools/:slug"
            element={
              <ToolPage
                onRecordRecent={recordToolVisit}
                savedSlugs={savedSlugs}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-founder" element={<AboutFounderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <BottomNav />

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
