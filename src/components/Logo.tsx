import { useId } from 'react';

interface LogoProps {
  variant?: 'main' | 'compact' | 'icon';
  onDarkHeader?: boolean;
  className?: string;
}

/**
 * RajVideoBox 3D Video Camera / Play Button Logo.
 * Uses RajVideo in crisp white (dark/header) or deep navy (light) + Box in neon purple.
 */
export function Logo({ variant = 'main', onDarkHeader = false, className = '' }: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `rvb-grad-${uid}`;
  const shineId = `rvb-shine-${uid}`;

  const markSize = variant === 'compact' ? 'w-9 h-8' : 'w-11 h-9';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 72 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0 drop-shadow-[0_4px_12px_rgba(147,51,234,0.55)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="68" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id={shineId} x1="10" y1="6" x2="48" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* 3D Video camera body + side lens */}
        <path d="M52 21l14-8a3.5 3.5 0 015.2 3v24a3.5 3.5 0 01-5.2 3l-14-8V21z" fill={`url(#${gradId})`} />
        <rect x="2" y="6" width="52" height="44" rx="13" fill="#2E1065" fillOpacity="0.45" transform="translate(0 3)" />
        <rect x="2" y="4" width="52" height="44" rx="13" fill={`url(#${gradId})`} />
        {/* Top glossy sheen */}
        <rect x="6" y="7" width="44" height="17" rx="9" fill={`url(#${shineId})`} />
        {/* Crisp Play Triangle */}
        <path
          d="M22.5 16.5c0-1.5 1.7-2.4 3-1.6L39 24.1c1.2.8 1.2 2.6 0 3.4L25.5 36.7c-1.3.8-3-.1-3-1.6V16.5z"
          fill="#FFFFFF"
        />
      </svg>

      {variant !== 'icon' && (
        <span
          className={`font-extrabold tracking-tight leading-none ${
            variant === 'compact' ? 'text-[19px]' : 'text-[22px]'
          } ${onDarkHeader ? 'text-white' : 'text-[#101B3D] dark:text-white'}`}
        >
          RajVideo
          <span className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#EC4899] bg-clip-text text-transparent">
            Box
          </span>
        </span>
      )}
    </span>
  );
}
