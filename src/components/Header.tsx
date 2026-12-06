import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeMode } from '../hooks/useTheme';
import { Logo } from './Logo';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/all-tools', label: 'All Tools', end: false },
  { to: '/categories', label: 'Categories', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF]/92 dark:bg-[#100D1B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg"
          aria-label="RajVideoBox Home"
        >
          <span className="hidden sm:inline-flex">
            <Logo variant="main" />
          </span>
          <span className="inline-flex sm:hidden">
            <Logo variant="compact" />
          </span>
        </Link>

        {/* Zone 2: Primary Text Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#7C3AED] dark:text-[#A855F7] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[#7C3AED] dark:after:bg-[#A855F7]'
                    : 'text-[#524E66] dark:text-[#BDB8D1] hover:text-[#171426] dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Search & Theme Toggle Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 text-sm text-[#77738A] dark:text-[#A7A2BD] hover:border-[#7C3AED]/50 hover:text-[#171426] dark:hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Search video tools"
            title="Search tools (/)"
          >
            <Search className="h-4 w-4 text-[#7C3AED] dark:text-[#A855F7]" />
            <span className="hidden lg:inline">Search tools…</span>
            <kbd className="hidden lg:inline-block font-mono text-[11px] text-[#77738A] dark:text-[#A7A2BD] pl-1">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 hover:text-[#7C3AED] dark:hover:text-[#FACC15] transition-colors duration-150 cursor-pointer shrink-0"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#171426] dark:text-[#F4F2FA] cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#C084FC]'
                      : 'text-[#171426] dark:text-[#F4F2FA] hover:bg-[#FAF9FF] dark:hover:bg-[#201B34]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
