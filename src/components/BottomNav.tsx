import { Bookmark, BookOpen, Grid2X2, Home, Wrench } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/all-tools', label: 'Tools', icon: Wrench, end: false },
  { to: '/categories', label: 'Categories', icon: Grid2X2, end: false },
  { to: '/guides', label: 'Guides', icon: BookOpen, end: false },
  { to: '/saved', label: 'Saved', icon: Bookmark, end: false },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#D8E5F5] dark:border-[#1E3456] bg-white/95 dark:bg-[#071A2D]/95 backdrop-blur-xl shadow-[0_-8px_32px_-12px_rgba(16,27,61,0.18)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-3xl px-2 sm:px-4 h-16 sm:h-[70px] grid grid-cols-5 items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 sm:py-2 transition-all duration-200 whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA] ${
                isActive
                  ? 'bg-gradient-to-br from-[#9333EA] via-[#7C3AED] to-[#A855F7] text-white shadow-[0_8px_20px_-6px_rgba(147,51,234,0.65)] scale-[1.02]'
                  : 'text-[#101B3D] dark:text-[#C9D8EE] hover:bg-[#F1F7FC] dark:hover:bg-white/10'
              }`
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold leading-none">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
