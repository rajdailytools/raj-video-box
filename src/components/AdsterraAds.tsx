import { memo, useEffect, useState } from 'react';

/**
 * Isolated HTML documents for Adsterra IFRAME SYNC units.
 * Rendering each unit inside its own srcDoc iframe ensures:
 * 1. Exact global `atOptions` initialization immediately before the external script.
 * 2. Zero conflicts between multiple global `atOptions` configurations.
 * 3. Native synchronous script execution without breaking React SPA DOM.
 * 4. Complete fault isolation if an ad script is blocked or fails to load.
 */

const AD_300X250_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '283173bc8a50f2ff5f22cd5619eb4079',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/283173bc8a50f2ff5f22cd5619eb4079"></script>
  </body>
</html>`;

const AD_320X50_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 320px;
        height: 50px;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '7b47f993c858851294dcdda11b47d6a8',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/7b47f993c858851294dcdda11b47d6a8"></script>
  </body>
</html>`;

interface AdSlotProps {
  className?: string;
}

/**
 * Adsterra 300x250 Banner Ad (Ad Unit: 300x250_1)
 */
export const AdsterraBanner300x250 = memo(function AdsterraBanner300x250({
  className = '',
}: AdSlotProps) {
  return (
    <aside
      aria-label="Advertisement"
      data-ad-unit="300x250_1"
      className={`flex flex-col items-center justify-center max-w-full overflow-hidden ${className}`}
    >
      <span className="mb-2 text-[11px] font-medium tracking-wide text-[#77738A] dark:text-[#A7A2BD] select-none">
        Advertisement
      </span>
      <div className="w-[300px] max-w-full h-[250px] overflow-hidden rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] flex items-center justify-center">
        <iframe
          title="Advertisement 300x250"
          srcDoc={AD_300X250_SRCDOC}
          width={300}
          height={250}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-[300px] h-[250px] border-0 overflow-hidden shrink-0"
        />
      </div>
    </aside>
  );
});

/**
 * Adsterra 320x50 Banner Ad (Ad Unit: 320x50_1)
 */
export const AdsterraBanner320x50 = memo(function AdsterraBanner320x50({
  className = '',
}: AdSlotProps) {
  return (
    <aside
      aria-label="Advertisement"
      data-ad-unit="320x50_1"
      className={`flex flex-col items-center justify-center max-w-full overflow-hidden ${className}`}
    >
      <span className="mb-1.5 text-[11px] font-medium tracking-wide text-[#77738A] dark:text-[#A7A2BD] select-none">
        Advertisement
      </span>
      <div className="w-[320px] max-w-full h-[50px] overflow-hidden rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] flex items-center justify-center">
        <iframe
          title="Advertisement 320x50"
          srcDoc={AD_320X50_SRCDOC}
          width={320}
          height={50}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-[320px] h-[50px] border-0 overflow-hidden shrink-0"
        />
      </div>
    </aside>
  );
});

/**
 * Responsive viewport helper that mounts only the active ad format
 * to avoid duplicate or hidden script requests across desktop and mobile.
 */
export function useIsDesktopViewport(minWidthPx = 1024): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia(`(min-width: ${minWidthPx}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(`(min-width: ${minWidthPx}px)`);
    const update = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [minWidthPx]);

  return isDesktop;
}

/**
 * Renders 300x250_1 on desktop and 320x50_1 on mobile/tablet
 * without mounting both simultaneously.
 */
export function ResponsiveContentAd({ className = '' }: AdSlotProps) {
  const isDesktop = useIsDesktopViewport(768);
  return isDesktop ? (
    <AdsterraBanner300x250 className={className} />
  ) : (
    <AdsterraBanner320x50 className={className} />
  );
}
