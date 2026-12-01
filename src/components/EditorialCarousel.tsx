import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAlbaContent } from '../content/albaContent';
import type { EditorialSlide } from '../data/albaData';

const LED_ACCENT_CLASS: Record<EditorialSlide['ledColor'], string> = {
  cyan: 'border-[var(--led-cyan)]/70 shadow-[0_0_28px_rgba(0,229,255,0.16)]',
  blue: 'border-[var(--led-blue)]/70 shadow-[0_0_28px_rgba(0,153,255,0.18)]',
  green: 'border-[var(--led-green)]/70 shadow-[0_0_28px_rgba(0,255,127,0.15)]',
  red: 'border-[var(--led-red)]/70 shadow-[0_0_28px_rgba(255,36,91,0.16)]',
};

const LED_TUBE_CLASS: Record<EditorialSlide['ledColor'], string> = {
  cyan: 'led-tube-cyan',
  blue: 'led-tube-cyan',
  green: 'led-tube-green',
  red: 'led-tube-red',
};

export default function EditorialCarousel() {
  const { salonSlides, texts, components } = useAlbaContent();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const total = salonSlides.length;

  const updateIndexFromScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;

    const scrollCenter = el.scrollLeft + el.clientWidth * 0.25;
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollCenter + el.clientWidth * 0.15);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateIndexFromScroll, { passive: true });
    return () => el.removeEventListener('scroll', updateIndexFromScroll);
  }, [updateIndexFromScroll]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el || total === 0) return;
      const wrapped = ((index % total) + total) % total;
      const child = el.children[wrapped] as HTMLElement | undefined;
      if (!child) return;
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
      setActiveIndex(wrapped);
    },
    [total]
  );

  useEffect(() => {
    if (!components.salonCarousel || isPaused || isDragging || total <= 1) return;
    const timer = window.setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [components.salonCarousel, activeIndex, isPaused, isDragging, scrollToSlide, total]);

  if (!components.salonCarousel || total === 0) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const delta = e.clientX - dragState.current.startX;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - delta;
  };

  const stopDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  const progressPercent = ((activeIndex + 1) / total) * 100;
  const formattedCounter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      id="salon"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-16 sm:py-28"
    >
      {/* Ambient LED ceiling reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_70%_0%,rgba(0,153,255,0.12),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--led-cyan)] uppercase">
              {texts.salonEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-5xl">
              {texts.salonTitle}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-[var(--text-secondary)]">
              {formattedCounter}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Slide anterior del salón"
                onClick={() => scrollToSlide(activeIndex - 1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 ease-arch hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_14px_rgba(0,229,255,0.28)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Siguiente slide del salón"
                onClick={() => scrollToSlide(activeIndex + 1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 ease-arch hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_14px_rgba(0,229,255,0.28)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Continuous LED Progress Bar */}
        <div className="mt-4 h-px w-full bg-[var(--border-hairline)]">
          <div
            className="h-px bg-[var(--led-cyan)] shadow-[0_0_10px_var(--led-cyan)] transition-all duration-500 ease-arch"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Horizontal Touch / Drag / Autoplay Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Galería de equipamiento real del salón"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className={`no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 select-none focus:outline-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {salonSlides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={slide.id}
                className={`w-[88%] shrink-0 snap-start border bg-[var(--bg-surface)] transition-all duration-500 ease-arch sm:w-[72%] lg:w-[58%] ${
                  isActive
                    ? LED_ACCENT_CLASS[slide.ledColor]
                    : 'border-[var(--border-hairline)] opacity-80 hover:opacity-100'
                }`}
              >
                <div
                  className={`${isActive ? LED_TUBE_CLASS[slide.ledColor] : 'h-px bg-transparent'} w-full transition-opacity duration-500`}
                  aria-hidden="true"
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-void)]">
                  <img
                    src={slide.image}
                    alt={slide.alt || slide.title}
                    loading="lazy"
                    draggable={false}
                    className={`h-full w-full object-cover opacity-90 transition-transform duration-700 ease-arch ${
                      isActive ? 'ken-burns-active' : ''
                    }`}
                  />
                  <span className="absolute top-4 left-4 border border-[var(--border-strong)] bg-[var(--bg-void)]/90 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--led-cyan)] uppercase shadow-[0_0_12px_rgba(0,229,255,0.2)]">
                    {slide.code}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                    {slide.spec}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                    {slide.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {slide.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom LED Tube Separator */}
      <div className="led-tube-red relative z-10 mt-12 w-full" aria-hidden="true" />
    </section>
  );
}
