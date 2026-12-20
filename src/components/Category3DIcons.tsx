import { useId } from 'react';
import { CategorySlug } from '../data/categories';

/**
 * Unique glossy 3D-styled inline SVG icons for all 15 RajVideoBox categories.
 * Every category receives a distinct layered icon matching the neon-glow visual identity.
 */
export function Category3DIcon({
  slug,
  className = 'h-12 w-12',
}: {
  slug: CategorySlug | 'quick-downloader';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');

  switch (slug) {
    case 'video-editing-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-a`} x1="10" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E9D5FF" />
            </linearGradient>
            <linearGradient id={`${uid}-b`} x1="10" y1="10" x2="52" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#312E81" />
              <stop offset="1" stopColor="#581C87" />
            </linearGradient>
          </defs>
          <rect x="8" y="24" width="48" height="30" rx="8" fill="#1E1B4B" fillOpacity="0.32" />
          <rect x="10" y="22" width="44" height="30" rx="7" fill={`url(#${uid}-a)`} />
          <g transform="rotate(-8 32 18)">
            <rect x="9" y="11" width="46" height="12" rx="4" fill={`url(#${uid}-b)`} />
            <path d="M18 11l-4 12h6l4-12h-6zm13 0l-4 12h6l4-12h-6zm13 0l-4 12h6l4-12h-6z" fill="#FFFFFF" fillOpacity="0.95" />
          </g>
          <path d="M27 31.5c0-1 1.1-1.6 1.9-1l8.6 5.5c.8.5.8 1.6 0 2.1l-8.6 5.5c-.8.5-1.9-.1-1.9-1v-11z" fill="#7C3AED" />
          <rect x="10" y="22" width="44" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.6" />
        </svg>
      );

    case 'video-compressor-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-top`} x1="12" y1="10" x2="52" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id={`${uid}-arr`} x1="38" y1="24" x2="52" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path d="M10 39l22 10 22-10-22-10-22 10z" fill="#0C4A6E" fillOpacity="0.45" />
          <path d="M10 32l22 10 22-10-22-10-22 10z" fill="#E0F2FE" />
          <path d="M10 24l22 10 22-10-22-10-22 10z" fill={`url(#${uid}-top)`} />
          <path d="M10 32l22 10v5L10 37v-5zm44 0L32 42v5l22-10v-5z" fill="#0284C7" fillOpacity="0.65" />
          <path d="M10 24l22 10v4L10 28v-4zm44 0L32 34v4l22-10v-4z" fill="#38BDF8" fillOpacity="0.8" />
          <circle cx="46" cy="43" r="12" fill="#0F172A" fillOpacity="0.22" />
          <path d="M46 27c2 0 3.5 1.5 3.5 3.5v8.5h4.2c1.2 0 1.8 1.4 1 2.3l-7.2 7.8c-.8.9-2.2.9-3 0l-7.2-7.8c-.8-.9-.2-2.3 1-2.3h4.2v-8.5c0-2 1.5-3.5 3.5-3.5z" fill={`url(#${uid}-arr)`} stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'video-converter-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-r1`} x1="12" y1="12" x2="52" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#DDD6FE" />
            </linearGradient>
            <linearGradient id={`${uid}-r2`} x1="12" y1="30" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#67E8F9" />
              <stop offset="1" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path d="M16 28a16.5 16.5 0 0128.4-9.8l3.6-3.6v12.8H35.2l4.4-4.4A10.5 10.5 0 0022 28h-6z" fill={`url(#${uid}-r1)`} />
          <path d="M48 36a16.5 16.5 0 01-28.4 9.8L16 49.4V36.6h12.8l-4.4 4.4A10.5 10.5 0 0042 36h6z" fill={`url(#${uid}-r2)`} />
          <circle cx="32" cy="32" r="9" fill="#3B0764" fillOpacity="0.28" />
          <path d="M29.2 27.6c0-.8.9-1.3 1.6-.9l6.5 4.4c.6.4.6 1.4 0 1.8l-6.5 4.4c-.7.4-1.6-.1-1.6-.9v-8.8z" fill="#FFFFFF" />
        </svg>
      );

    case 'video-download-utilities':
    case 'quick-downloader':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-f`} x1="10" y1="12" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#FBCFE8" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="38" rx="9" fill="#831843" fillOpacity="0.3" />
          <rect x="10" y="12" width="44" height="38" rx="8" fill={`url(#${uid}-f)`} />
          <rect x="10" y="12" width="44" height="10" rx="4" fill="#9D174D" fillOpacity="0.16" />
          <circle cx="17" cy="17" r="2" fill="#EC4899" />
          <circle cx="24" cy="17" r="2" fill="#F43F5E" />
          <circle cx="31" cy="17" r="2" fill="#A855F7" />
          <path d="M32 24c1.7 0 3 1.3 3 3v8.5h3.8c1 0 1.5 1.2.8 2l-6.8 7.2c-.4.5-1.2.5-1.6 0l-6.8-7.2c-.7-.8-.2-2 .8-2H29V27c0-1.7 1.3-3 3-3z" fill="#DB2777" />
        </svg>
      );

    case 'thumbnail-cover-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-bg`} x1="10" y1="14" x2="54" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#FB923C" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="38" rx="9" fill="#1E3A8A" fillOpacity="0.3" />
          <rect x="10" y="12" width="44" height="38" rx="8" fill="#FFFFFF" />
          <rect x="14" y="16" width="36" height="30" rx="5" fill={`url(#${uid}-bg)`} />
          <circle cx="25" cy="26" r="4.5" fill="#FEF9C3" />
          <path d="M14 41l10-11 8 8 6-6 12 14H19a5 5 0 01-5-5z" fill="#1E3A8A" fillOpacity="0.72" />
          <rect x="10" y="12" width="44" height="5" rx="3" fill="#FFFFFF" fillOpacity="0.55" />
        </svg>
      );

    case 'subtitle-caption-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-cc`} x1="10" y1="12" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F5D0FE" />
            </linearGradient>
          </defs>
          <path d="M14 14h36a8 8 0 018 8v19a8 8 0 01-8 8H28l-11 8v-8h-3a8 8 0 01-8-8V22a8 8 0 018-8z" fill="#4A044E" fillOpacity="0.28" />
          <path d="M15 12h34a7 7 0 017 7v19a7 7 0 01-7 7H27l-10 7.5V45h-2a7 7 0 01-7-7V19a7 7 0 017-7z" fill={`url(#${uid}-cc)`} />
          <text x="32" y="34" textAnchor="middle" fill="#86198F" fontSize="18" fontWeight="900" fontFamily="Plus Jakarta Sans, sans-serif">
            CC
          </text>
        </svg>
      );

    case 'audio-and-video-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="12" y="26" width="6" height="14" rx="3" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="21" y="18" width="6" height="30" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="30" y="12" width="6" height="42" rx="3" fill="#FFFFFF" />
          <rect x="39" y="20" width="6" height="26" rx="3" fill="#A5F3FC" />
          <rect x="48" y="27" width="6" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.75" />
          <circle cx="45" cy="46" r="10" fill="#0F766E" />
          <path d="M43 41v8.2a2.5 2.5 0 11-1.5-2.3V40l6.5-1.5V46a2.5 2.5 0 11-1.5-2.3v-3.5L43 41z" fill="#FFFFFF" />
        </svg>
      );

    case 'video-effects-filters':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="26" cy="28" r="13" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="38" cy="28" r="13" fill="#67E8F9" fillOpacity="0.75" />
          <circle cx="32" cy="40" r="13" fill="#F472B6" fillOpacity="0.78" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
          <path d="M49 11l1.8 4.2L55 17l-4.2 1.8L49 23l-1.8-4.2L43 17l4.2-1.8L49 11z" fill="#FDE047" />
        </svg>
      );

    case 'screen-recording-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="13" width="48" height="33" rx="7" fill="#FFFFFF" />
          <rect x="13" y="18" width="38" height="23" rx="4" fill="#1E1B4B" fillOpacity="0.88" />
          <circle cx="32" cy="29.5" r="8" fill="#F43F5E" />
          <circle cx="32" cy="29.5" r="4" fill="#FFFFFF" />
          <rect x="26" y="46" width="12" height="5" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="20" y="50" width="24" height="4" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'video-resize-aspect-ratio':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="12" width="44" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M23 18h-7v7M41 46h7v-7M48 18h-7M48 18v7M16 46h7M16 46v-7" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="24" y="25" width="16" height="14" rx="3" fill="#FFFFFF" />
        </svg>
      );

    case 'video-speed-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M12 44a20 20 0 1140 0" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.95" />
          <path d="M16 44a16 16 0 0125-13" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 42l12-13" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
          <circle cx="32" cy="42" r="5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="2.5" />
          <path d="M24 52h16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );

    case 'gif-animation-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="16" width="48" height="36" rx="10" fill="#1E1B4B" fillOpacity="0.28" />
          <rect x="10" y="14" width="44" height="36" rx="9" fill="#FFFFFF" />
          <rect x="14" y="18" width="36" height="28" rx="6" fill="#7C3AED" fillOpacity="0.14" />
          <text x="32" y="38.5" textAnchor="middle" fill="#6D28D9" fontSize="18" fontWeight="900" fontFamily="Plus Jakarta Sans, sans-serif">
            GIF
          </text>
          <path d="M46 10l1.5 3.5L51 15l-3.5 1.5L46 20l-1.5-3.5L41 15l3.5-1.5L46 10z" fill="#FACC15" />
        </svg>
      );

    case 'video-metadata-information':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="34" r="21" fill="#0F172A" fillOpacity="0.26" />
          <circle cx="32" cy="32" r="20" fill="#FFFFFF" />
          <circle cx="32" cy="22" r="3.4" fill="#0284C7" />
          <rect x="28.8" y="29" width="6.4" height="15" rx="3.2" fill="#0284C7" />
          <path d="M22 15a16 16 0 0120 0" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ai-video-creator-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="14" y="14" width="36" height="36" rx="9" fill="#FFFFFF" />
          <path d="M24 14V8M32 14V8M40 14V8M24 56v-6M32 56v-6M40 56v-6M14 24H8M14 32H8M14 40H8M56 24h-6M56 32h-6M56 40h-6" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="20" y="20" width="24" height="24" rx="5" fill="#6D28D9" />
          <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="Plus Jakarta Sans, sans-serif">
            AI
          </text>
        </svg>
      );

    case 'social-media-video-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M22 32l20-12M22 32l20 12" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <circle cx="19" cy="32" r="8" fill="#FFFFFF" />
          <circle cx="45" cy="18" r="8" fill="#FDE047" />
          <circle cx="45" cy="46" r="8" fill="#67E8F9" />
          <path d="M17.5 29l4 3-4 3v-6z" fill="#EC4899" />
        </svg>
      );
  }
}

/**
 * Crisp cross-platform circular SVG flags for all 10 countries.
 * Avoids missing emoji flags on Windows/Linux desktops.
 */
export function CountryFlagIcon({
  code,
  className = 'h-10 w-10',
}: {
  code: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const clip = `flag-${uid}`;

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <circle cx="20" cy="20" r="19" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {code === 'IN' && (
          <>
            <rect width="40" height="13.5" fill="#FF9933" />
            <rect y="13.5" width="40" height="13" fill="#FFFFFF" />
            <rect y="26.5" width="40" height="13.5" fill="#138808" />
            <circle cx="20" cy="20" r="4.5" stroke="#000080" strokeWidth="1.4" fill="none" />
            <circle cx="20" cy="20" r="1.2" fill="#000080" />
          </>
        )}
        {code === 'US' && (
          <>
            <rect width="40" height="40" fill="#FFFFFF" />
            {[0, 6, 12, 18, 24, 30, 36].map((y) => (
              <rect key={y} y={y} width="40" height="3.2" fill="#B22234" />
            ))}
            <rect width="20" height="21" fill="#3C3B6E" />
            <circle cx="5" cy="5" r="1.1" fill="#FFFFFF" />
            <circle cx="10" cy="5" r="1.1" fill="#FFFFFF" />
            <circle cx="15" cy="5" r="1.1" fill="#FFFFFF" />
            <circle cx="7.5" cy="10" r="1.1" fill="#FFFFFF" />
            <circle cx="12.5" cy="10" r="1.1" fill="#FFFFFF" />
            <circle cx="5" cy="15" r="1.1" fill="#FFFFFF" />
            <circle cx="10" cy="15" r="1.1" fill="#FFFFFF" />
            <circle cx="15" cy="15" r="1.1" fill="#FFFFFF" />
          </>
        )}
        {code === 'GB' && (
          <>
            <rect width="40" height="40" fill="#012169" />
            <path d="M0 0l40 40M40 0L0 40" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M0 0l40 40M40 0L0 40" stroke="#C8102E" strokeWidth="2.8" />
            <path d="M20 0v40M0 20h40" stroke="#FFFFFF" strokeWidth="9" />
            <path d="M20 0v40M0 20h40" stroke="#C8102E" strokeWidth="5" />
          </>
        )}
        {code === 'CA' && (
          <>
            <rect width="11" height="40" fill="#D52B1E" />
            <rect x="11" width="18" height="40" fill="#FFFFFF" />
            <rect x="29" width="11" height="40" fill="#D52B1E" />
            <path
              d="M20 11l1.8 4.4 3.5-1.2-1.4 3.6 3.1 1.4-2.2 2.2.8 2.4-4.6-.8V28h-2v-5l-4.6.8.8-2.4-2.2-2.2 3.1-1.4-1.4-3.6 3.5 1.2L20 11z"
              fill="#D52B1E"
            />
          </>
        )}
        {code === 'AU' && (
          <>
            <rect width="40" height="40" fill="#012169" />
            <rect width="20" height="19" fill="#012169" />
            <path d="M0 0l20 19M20 0L0 19" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M0 0l20 19M20 0L0 19" stroke="#C8102E" strokeWidth="1.5" />
            <path d="M10 0v19M0 9.5h20" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M10 0v19M0 9.5h20" stroke="#C8102E" strokeWidth="2.8" />
            <circle cx="11" cy="29" r="2.6" fill="#FFFFFF" />
            <circle cx="29" cy="14" r="1.5" fill="#FFFFFF" />
            <circle cx="33" cy="22" r="1.5" fill="#FFFFFF" />
            <circle cx="29" cy="30" r="1.8" fill="#FFFFFF" />
            <circle cx="24" cy="22" r="1.5" fill="#FFFFFF" />
          </>
        )}
        {code === 'DE' && (
          <>
            <rect width="40" height="13.5" fill="#000000" />
            <rect y="13.5" width="40" height="13" fill="#DD0000" />
            <rect y="26.5" width="40" height="13.5" fill="#FFCE00" />
          </>
        )}
        {code === 'FR' && (
          <>
            <rect width="13.5" height="40" fill="#002395" />
            <rect x="13.5" width="13" height="40" fill="#FFFFFF" />
            <rect x="26.5" width="13.5" height="40" fill="#ED2939" />
          </>
        )}
        {code === 'AE' && (
          <>
            <rect x="11" width="29" height="13.5" fill="#00732F" />
            <rect x="11" y="13.5" width="29" height="13" fill="#FFFFFF" />
            <rect x="11" y="26.5" width="29" height="13.5" fill="#000000" />
            <rect width="11" height="40" fill="#FF0000" />
          </>
        )}
        {code === 'SG' && (
          <>
            <rect width="40" height="20" fill="#EF3340" />
            <rect y="20" width="40" height="20" fill="#FFFFFF" />
            <circle cx="14" cy="11" r="5.5" fill="#FFFFFF" />
            <circle cx="16.2" cy="11" r="4.8" fill="#EF3340" />
            <circle cx="19" cy="8.5" r="0.9" fill="#FFFFFF" />
            <circle cx="21" cy="11" r="0.9" fill="#FFFFFF" />
            <circle cx="19" cy="13.5" r="0.9" fill="#FFFFFF" />
            <circle cx="16.5" cy="12.5" r="0.9" fill="#FFFFFF" />
            <circle cx="16.5" cy="9.5" r="0.9" fill="#FFFFFF" />
          </>
        )}
        {code === 'JP' && (
          <>
            <rect width="40" height="40" fill="#FFFFFF" />
            <circle cx="20" cy="20" r="9.5" fill="#BC002D" />
          </>
        )}
      </g>
      <circle cx="20" cy="20" r="19" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" fill="none" />
      <ellipse cx="15" cy="11" rx="8" ry="4" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}
