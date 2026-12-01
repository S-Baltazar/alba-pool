import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useAlbaContent } from '../content/albaContent';

const ROTATE_MS = 3400;

export default function RatingsStrip() {
  const { ratingHighlights, info, components } = useAlbaContent();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!components.ratingsStrip || paused || ratingHighlights.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % ratingHighlights.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [components.ratingsStrip, paused, ratingHighlights.length]);

  if (!components.ratingsStrip || ratingHighlights.length === 0) return null;

  const slide = ratingHighlights[index % ratingHighlights.length];

  return (
    <a
      href="#resenas"
      aria-label={`Calificación ${info.rating} en ${info.reviewCount} reseñas. Ver carrusel de calificaciones`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="group inline-flex items-center gap-3 border border-[var(--led-green)]/35 bg-[var(--bg-surface)]/95 px-3.5 py-2 transition-all duration-200 hover:border-[var(--led-green)] hover:shadow-[0_0_20px_rgba(0,255,127,0.18)]"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--led-green)]/40 bg-[var(--led-green)]/10 text-[var(--led-green)]">
        <Star className="h-3.5 w-3.5 fill-current" />
      </span>

      <span key={slide.id} className="flex flex-col leading-tight">
        <span className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
          <span>{slide.label}</span>
          <span className="text-[var(--led-green)]">{slide.rating} ★</span>
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[var(--text-secondary)] uppercase">
          {slide.detail}
        </span>
      </span>
    </a>
  );
}
