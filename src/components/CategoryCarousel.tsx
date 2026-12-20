import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, ToolCategory } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { Category3DIcon } from './Category3DIcons';

/**
 * Smooth, slow, infinitely looping horizontal category carousel.
 * - Full cycle: ~38 seconds via compositor translateX on rAF
 * - Seamless loop with zero jumps
 * - Manual mouse drag & touch swipe
 * - Prev / Next buttons + pagination dots
 * - Pauses during interaction and when outside viewport
 * - Respects prefers-reduced-motion
 */
export function CategoryCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const isInteractingRef = useRef(false);
  const isVisibleRef = useRef(true);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragMovedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  const [translateX, setTranslateX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const cardWidth = 178; // px including gap on desktop/mobile
  const totalCount = CATEGORIES.length;
  const loopWidth = cardWidth * totalCount;

  const items = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        toolCount: getToolsByCategory(cat.slug).length,
      })),
    []
  );

  // Triple the list for completely seamless infinite wrapping in both directions
  const trackItems = useMemo(() => [...items, ...items, ...items], [items]);

  // Intersection observer to pause loop outside viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Main continuous auto-scroll rAF (~38 seconds per full 15-category cycle)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const speedPxPerMs = loopWidth / 38000;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      if (isVisibleRef.current && !isInteractingRef.current) {
        offsetRef.current += speedPxPerMs * dt;
        if (offsetRef.current >= loopWidth) {
          offsetRef.current -= loopWidth;
        } else if (offsetRef.current < 0) {
          offsetRef.current += loopWidth;
        }
        setTranslateX(offsetRef.current);
        setActiveIndex(Math.floor((offsetRef.current + cardWidth * 2) / cardWidth) % totalCount);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [loopWidth, totalCount]);

  const pauseTemporarily = (ms = 2600) => {
    isInteractingRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
    }, ms);
  };

  const stepBy = (dir: -1 | 1) => {
    pauseTemporarily(3200);
    let next = offsetRef.current + dir * cardWidth * 1.5;
    if (next >= loopWidth) next -= loopWidth;
    if (next < 0) next += loopWidth;
    offsetRef.current = next;
    setTranslateX(next);
    setActiveIndex(Math.floor((next + cardWidth * 2) / cardWidth) % totalCount);
  };

  const jumpToPage = (dotIdx: number) => {
    pauseTemporarily(3500);
    const pageSize = Math.ceil(totalCount / 4);
    const target = ((dotIdx * pageSize) % totalCount) * cardWidth;
    offsetRef.current = target;
    setTranslateX(target);
    setActiveIndex((dotIdx * pageSize) % totalCount);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isInteractingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    dragMovedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    let next = dragStartOffsetRef.current - dx;
    while (next >= loopWidth) next -= loopWidth;
    while (next < 0) next += loopWidth;
    offsetRef.current = next;
    setTranslateX(next);
  };

  const onPointerUp = () => {
    setIsDragging(false);
    pauseTemporarily(2400);
  };

  const activeDot = Math.floor(activeIndex / Math.ceil(totalCount / 4)) % 4;

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        isInteractingRef.current = true;
      }}
      onMouseLeave={() => {
        if (!isDragging) pauseTemporarily(600);
      }}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => stepBy(-1)}
        aria-label="Previous categories"
        className="absolute left-1 sm:left-2 top-[44%] -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-[#0B1638] border border-[#D8E5F5] dark:border-[#243B5E] text-[#101B3D] dark:text-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => stepBy(1)}
        aria-label="Next categories"
        className="absolute right-1 sm:right-2 top-[44%] -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-[#0B1638] border border-[#D8E5F5] dark:border-[#243B5E] text-[#101B3D] dark:text-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Viewport mask */}
      <div
        className={`overflow-hidden px-4 py-4 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ touchAction: 'pan-y' }}
      >
        <div
          className="flex items-center will-change-transform"
          style={{
            transform: `translate3d(-${loopWidth + translateX}px, 0, 0)`,
            transition: isDragging ? 'none' : 'transform 0.08s linear',
          }}
        >
          {trackItems.map((entry, idx) => {
            const catIdx = idx % totalCount;
            const isHighlighted = catIdx === activeIndex;
            return (
              <CarouselCard
                key={`${entry.cat.slug}-${idx}`}
                cat={entry.cat}
                toolCount={entry.toolCount}
                isHighlighted={isHighlighted}
                preventClick={() => dragMovedRef.current}
              />
            );
          })}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="mt-2 flex items-center justify-center gap-2.5" role="tablist" aria-label="Category carousel pages">
        {[0, 1, 2, 3].map((dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            role="tab"
            aria-selected={activeDot === dotIdx}
            aria-label={`Jump to categories section ${dotIdx + 1}`}
            onClick={() => jumpToPage(dotIdx)}
            className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
              activeDot === dotIdx
                ? 'w-7 bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] shadow-[0_0_12px_rgba(147,51,234,0.5)]'
                : 'w-2.5 bg-[#CBD5E1] dark:bg-[#243B5E] hover:bg-[#9333EA]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function CarouselCard({
  cat,
  toolCount,
  isHighlighted,
  preventClick,
}: {
  cat: ToolCategory;
  toolCount: number;
  isHighlighted: boolean;
  preventClick: () => boolean;
}) {
  return (
    <div className="shrink-0 px-2" style={{ width: '178px' }}>
      <Link
        to={`/category/${cat.slug}`}
        draggable={false}
        onClick={(e) => {
          if (preventClick()) e.preventDefault();
        }}
        className={`rvb-gloss group flex flex-col items-center justify-between rounded-[26px] bg-gradient-to-br ${cat.gradientClass} p-4 text-center text-white border-2 transition-transform duration-300 ${
          isHighlighted
            ? 'scale-[1.06] border-white/85'
            : 'scale-[0.98] border-white/40 hover:scale-[1.04]'
        }`}
        style={{
          boxShadow: cat.glowShadow,
          minHeight: '190px',
        }}
      >
        <div className="relative z-10 flex h-16 w-16 items-center justify-center transition-transform duration-200 group-hover:scale-110">
          <Category3DIcon slug={cat.slug} className="h-16 w-16 drop-shadow-[0_8px_14px_rgba(7,26,45,0.35)]" />
        </div>

        <div className="relative z-10 space-y-1">
          <p className="text-[13px] font-extrabold leading-tight drop-shadow-sm">
            {cat.name}
          </p>
          <p className="font-mono text-[11px] font-bold text-[#FEF08A] tabular-nums">
            {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
          </p>
        </div>
      </Link>
    </div>
  );
}
