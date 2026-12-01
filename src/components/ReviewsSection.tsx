import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useAlbaContent } from '../content/albaContent';

function getInitials(name: string): string {
  const parts = String(name || '').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
}

export default function ReviewsSection() {
  const { info, texts, reviews, components } = useAlbaContent();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || reviews.length === 0) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-review-card]');
    if (!cards.length) return;
    let closest = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - el.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, [reviews.length]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-review-card]');
    const target = cards[idx];
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    setActiveIndex(idx);
  }, []);

  const scrollTrack = useCallback(
    (direction: -1 | 1) => {
      if (reviews.length === 0) return;
      const next = (activeIndex + direction + reviews.length) % reviews.length;
      scrollToIndex(next);
    },
    [activeIndex, reviews.length, scrollToIndex]
  );

  useEffect(() => {
    if (!components.reviewsCarousel || isPaused || isDragging || reviews.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      scrollTrack(1);
    }, 5000);
    return () => window.clearInterval(id);
  }, [components.reviewsCarousel, isPaused, isDragging, reviews.length, scrollTrack]);

  if (!components.reviewsCarousel) return null;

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
    syncActiveIndex();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollTrack(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollTrack(-1);
    }
  };

  return (
    <section
      id="resenas"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-16 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_55%_45%_at_80%_10%,rgba(0,255,127,0.08),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header with 5.0 / 5.0 Metric */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 sm:gap-8 sm:pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--led-green)] uppercase">
              {texts.reviewsEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-5xl">
              {texts.reviewsTitlePrefix} {info.rating} en Google Maps.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--led-green)]/35 bg-[var(--bg-surface)] px-5 py-4 shadow-[0_0_24px_rgba(0,255,127,0.08)] sm:gap-6 sm:px-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                  {info.rating} / 5.0
                </span>
                <div className="flex text-[var(--led-green)]" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase sm:text-[11px]">
                {info.reviewCount} RESEÑAS VERIFICADAS EN GOOGLE MAPS
              </p>
            </div>

            <a
              href={info.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-4 py-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[var(--text-primary)] uppercase transition-all duration-200 hover:border-[var(--led-green)] hover:text-[var(--led-green)]"
            >
              Ver todas
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
            DESLIZÁ O USÁ LAS FLECHAS
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Reseña anterior"
              onClick={() => scrollTrack(-1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--led-green)] hover:text-[var(--led-green)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Siguiente reseña"
              onClick={() => scrollTrack(1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--led-green)] hover:text-[var(--led-green)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Ratings Carousel */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Carrusel de calificaciones y reseñas"
          onScroll={syncActiveIndex}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className={`no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 select-none focus:outline-none sm:gap-5 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              data-review-card
              className="relative flex w-[88%] shrink-0 snap-start flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 ease-arch hover:border-[var(--led-green)]/50 hover:shadow-[0_0_24px_rgba(0,255,127,0.1)] sm:w-[54%] sm:p-7 lg:w-[38%]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
                    {review.topic}
                  </span>
                  <div className="flex items-center gap-1 text-[var(--led-green)]" aria-label={`${review.rating || 5} estrellas`}>
                    {Array.from({ length: review.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--led-green)]/40 bg-[var(--led-green)]/10 font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--led-green)]"
                >
                  {getInitials(review.author)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    {review.platform || 'Google Maps'} · {review.date || 'Abasto'}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Indicator Dots */}
        {reviews.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-2" aria-label="Indicadores del carrusel">
            {reviews.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                aria-label={`Ir a la reseña ${idx + 1} de ${reviews.length}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 cursor-pointer transition-all duration-200 ${
                  idx === activeIndex
                    ? 'w-7 bg-[var(--led-green)] shadow-[0_0_10px_rgba(0,255,127,0.5)]'
                    : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-secondary)]'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom LED Tube Separator */}
      <div className="led-tube-cyan relative z-10 mt-14 w-full" aria-hidden="true" />
    </section>
  );
}
