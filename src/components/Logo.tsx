import { useId } from 'react';

interface LogoProps {
  variant?: 'main' | 'compact' | 'icon';
  className?: string;
}

export function Logo({ variant = 'main', className = '' }: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `rvb-bg-${uid}`;
  const timelineId = `rvb-tl-${uid}`;

  const markSize = variant === 'compact' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="52%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
          <linearGradient id={timelineId} x1="12" y1="49" x2="52" y2="49" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        {/* Rounded video-frame outer body */}
        <rect x="3" y="3" width="58" height="58" rx="16" fill={`url(#${gradId})`} />
        {/* Inner viewport frame */}
        <rect
          x="10.5"
          y="11"
          width="43"
          height="30.5"
          rx="7"
          fill="#100D1B"
          fillOpacity="0.22"
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        {/* Crisp rounded play button */}
        <path
          d="M27.2 20C27.2 18.75 28.58 18 29.62 18.68L39.6 25.08C40.55 25.69 40.55 27.11 39.6 27.72L29.62 34.12C28.58 34.8 27.2 34.05 27.2 32.8V20Z"
          fill="#FFFFFF"
        />
        {/* Editing timeline track + playhead */}
        <rect x="11" y="47.5" width="42" height="4.5" rx="2.25" fill="#FFFFFF" fillOpacity="0.24" />
        <rect x="11" y="47.5" width="22" height="4.5" rx="2.25" fill={`url(#${timelineId})`} />
        <rect x="36.5" y="47.5" width="8.5" height="4.5" rx="2.25" fill="#FFFFFF" fillOpacity="0.7" />
        <circle cx="33.5" cy="49.75" r="3.1" fill="#FFFFFF" />
      </svg>

      {variant !== 'icon' && (
        <span
          className={`font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA] ${
            variant === 'compact' ? 'text-[17px]' : 'text-[19px]'
          }`}
        >
          Raj
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#F43F5E] bg-clip-text text-transparent">
            Video
          </span>
          Box
        </span>
      )}
    </span>
  );
}
