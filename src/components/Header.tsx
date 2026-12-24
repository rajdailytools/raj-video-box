import {
  Bookmark,
  BookOpen,
  Grid2X2,
  Heart,
  Home,
  Info,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { ThemeMode } from '../hooks/useTheme';
import { Logo } from './Logo';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const DESKTOP_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/all-tools', label: 'Tools', end: false },
  { to: '/categories', label: 'Categories', end: false },
  { to: '/guides', label: 'Guides', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/saved', label: 'Saved Tools', end: false },
];

export function Header({ theme, onToggleTheme, onOpenSearch, savedCount }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-gradient-to-r from-[#071A2D] via-[#0B1638] to-[#121042] border-b border-[#9333EA]/35 shadow-[0_6px_28px_-10px_rgba(147,51,234,0.45)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-[#9333EA]/80"
        />
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Hamburger Menu (+ Logo on desktop for crisp spacing with 6 nav links) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white/95 hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            <Link
              to="/"
              className="hidden lg:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-xl"
              aria-label="RajVideoBox Home"
            >
              <Logo variant="main" onDarkHeader />
            </Link>
          </div>

          {/* Center: Mobile/Tablet Logo OR Desktop Main Navigation */}
          <Link
            to="/"
            className="inline-flex lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-xl"
            aria-label="RajVideoBox Home"
          >
            <span className="hidden sm:inline-flex">
              <Logo variant="main" onDarkHeader />
            </span>
            <span className="inline-flex sm:hidden">
              <Logo variant="compact" onDarkHeader />
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {DESKTOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg px-1 py-0.5 ${
                    isActive ? 'text-[#22D3EE]' : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search, Favourite, Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white/95 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              aria-label="Search video tools"
              title="Search tools (/)"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/saved"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-white/95 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              aria-label={`Saved tools (${savedCount})`}
              title="Saved tools"
            >
              <Heart className="h-5 w-5" />
              {savedCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EC4899] px-1 text-[10px] font-bold text-white leading-none">
                  {savedCount > 9 ? '9+' : savedCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FACC15]/55 bg-[#071A2D]/80 text-[#FACC15] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-[#071A2D]/70 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <aside
            className="relative flex h-full w-[86vw] max-w-sm flex-col bg-[#071A2D] text-white border-r border-[#9333EA]/35 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <Logo variant="compact" onDarkHeader />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white/80 hover:bg-white/10 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-6 flex-1">
              <div className="space-y-1">
                <p className="px-3 text-xs font-semibold text-[#9AB0D1] mb-2">Main Navigation</p>
                {[
                  { to: '/', label: 'Home', icon: Home },
                  { to: '/all-tools', label: 'Tools', icon: Wrench },
                  { to: '/categories', label: 'Categories', icon: Grid2X2 },
                  { to: '/guides', label: 'Guides', icon: BookOpen },
                  { to: '/about', label: 'About', icon: Info },
                  { to: '/saved', label: `Saved Tools (${savedCount})`, icon: Bookmark },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] text-white'
                          : 'text-white/85 hover:bg-white/10'
                      }`
                    }
                  >
                    <link.icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="space-y-1 pt-4 border-t border-white/10">
                <p className="px-3 text-xs font-semibold text-[#9AB0D1] mb-2">15 Categories</p>
                <div className="space-y-0.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className="block rounded-lg px-3 py-2 text-xs text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-1 pt-4 border-t border-white/10 text-xs text-white/75">
                <Link
                  to="/about-founder"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"
                >
                  <UserCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                  About Founder
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"
                >
                  <Mail className="h-3.5 w-3.5 text-[#22D3EE]" />
                  Contact Us
                </Link>
                <Link to="/privacy-policy" className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Privacy Policy
                </Link>
                <Link to="/terms-and-conditions" className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Terms &amp; Conditions
                </Link>
                <Link to="/disclaimer" className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Disclaimer
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
