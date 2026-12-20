import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0B1638] to-[#071A2D] text-white border-t border-[#9333EA]/30 mt-14 pb-24 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajVideoBox Home">
              <Logo variant="main" onDarkHeader />
            </Link>
            <p className="text-sm leading-relaxed text-[#A7B9D9] max-w-sm">
              All-in-One Video Toolkit for Creators, YouTubers, Businesses and Everyone. Process,
              compress, convert, edit, and inspect videos right in your browser.
            </p>
            <p className="text-xs font-mono text-[#22D3EE]">https://rajvideobox.online</p>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-white mb-4">Video Categories (15)</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries & Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Countries</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2 gap-x-3 text-xs">
              {COUNTRIES.slice(0, 8).map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/country/${c.slug}`}
                    className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/countries" className="text-[#C084FC] font-semibold hover:underline">
                  All 10 Countries →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Legal Links */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white mb-3">Platform</h3>
              <ul className="space-y-2 text-xs">
                <li><Link to="/" className="text-[#A7B9D9] hover:text-[#22D3EE]">Home</Link></li>
                <li><Link to="/all-tools" className="text-[#A7B9D9] hover:text-[#22D3EE]">All Video Tools</Link></li>
                <li><Link to="/categories" className="text-[#A7B9D9] hover:text-[#22D3EE]">Categories</Link></li>
                <li><Link to="/saved" className="text-[#A7B9D9] hover:text-[#22D3EE]">Saved Tools</Link></li>
                <li><Link to="/about" className="text-[#A7B9D9] hover:text-[#22D3EE]">About</Link></li>
                <li><Link to="/contact" className="text-[#A7B9D9] hover:text-[#22D3EE]">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-2">Legal</h3>
              <ul className="space-y-1.5 text-xs">
                <li><Link to="/privacy-policy" className="text-[#A7B9D9] hover:text-[#22D3EE]">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions" className="text-[#A7B9D9] hover:text-[#22D3EE]">Terms &amp; Conditions</Link></li>
                <li><Link to="/disclaimer" className="text-[#A7B9D9] hover:text-[#22D3EE]">Disclaimer</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A7B9D9]">
          <div className="space-y-1">
            <p className="font-semibold text-white">© RajVideoBox. All Rights Reserved.</p>
            <p>Made with ❤️ in India by Raj Singh Sengar.</p>
          </div>
          <p className="font-medium text-[#C084FC]">Part of RajToolBox Network.</p>
        </div>
      </div>
    </footer>
  );
}
