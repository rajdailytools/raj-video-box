import { ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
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
            <div className="space-y-1 text-xs">
              <p className="font-mono text-[#22D3EE]">https://www.rajvideobox.online/</p>
              <p className="text-[#A7B9D9]">
                Parent Network:{' '}
                <a
                  href="https://www.rajtoolbox.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#C084FC] hover:text-[#22D3EE] transition-colors"
                >
                  rajtoolbox.com <ExternalLink className="h-3 w-3" />
                </a>
              </p>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-3.5">Platform</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/all-tools" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder & Our Network */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">Founder</h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link to="/about" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/about-founder" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    About Founder
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">Our Network</h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a
                    href="https://www.rajtoolbox.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A7B9D9] hover:text-[#22D3EE] transition-colors"
                  >
                    RajToolBox Network <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link to="/#network" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    Explore All Websites
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-3.5">Contact</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/contact" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="inline-flex items-center gap-1.5 text-[#A7B9D9] hover:text-[#22D3EE] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                  rajdailytools@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Parent Network */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">Legal</h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link to="/privacy-policy" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="text-[#A7B9D9] hover:text-[#22D3EE] transition-colors">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-2">Parent Network</h3>
              <a
                href="https://www.rajtoolbox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#C084FC] hover:text-[#22D3EE] break-all transition-colors"
              >
                https://www.rajtoolbox.com/
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A7B9D9]">
          <p className="font-semibold text-white">
            © 2026 RajVideoBox. Part of RajToolBox Network. All Rights Reserved.
          </p>
          <p className="text-[#A7B9D9]">
            Founder:{' '}
            <Link to="/about-founder" className="font-semibold text-[#C084FC] hover:text-[#22D3EE]">
              Raj Singh Sengar
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
