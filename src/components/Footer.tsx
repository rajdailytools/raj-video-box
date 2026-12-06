import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#141022] mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajVideoBox Home">
              <Logo variant="main" />
            </Link>
            <p className="text-sm leading-relaxed text-[#77738A] dark:text-[#A7A2BD] max-w-sm">
              Powerful Video Tools. Made Simple. Compress, convert, edit, resize, and inspect videos
              privately inside your browser—part of the RajToolBox Network.
            </p>
            <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD]">
              https://rajvideobox.online
            </p>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-4">
              Video Categories
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/all-tools"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  All 25 Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  About RajVideoBox
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#77738A] dark:text-[#A7A2BD] hover:text-[#7C3AED] dark:hover:text-[#A855F7] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Credit */}
        <div className="mt-12 pt-8 border-t border-[#EAE7F2] dark:border-[#2B2542] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#77738A] dark:text-[#A7A2BD]">
          <div className="space-y-1">
            <p className="font-medium text-[#171426] dark:text-[#F4F2FA]">
              © RajVideoBox. All Rights Reserved.
            </p>
            <p>Made with ❤️ in India by Raj Singh.</p>
          </div>
          <p className="font-medium text-[#77738A] dark:text-[#A7A2BD]">
            Part of RajToolBox Network.
          </p>
        </div>
      </div>
    </footer>
  );
}
