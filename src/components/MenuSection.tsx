import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Search, X } from 'lucide-react';
import { buildWhatsappHref, useAlbaContent } from '../content/albaContent';

function formatArs(value: number): string {
  return `$ ${value.toLocaleString('es-AR')}`;
}

export default function MenuSection() {
  const { info, texts, categories, featured, components } = useAlbaContent();
  const [activeCatId, setActiveCatId] = useState(categories[0]?.id ?? '');
  const [query, setQuery] = useState('');
  const featuredTrackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const activeCategory =
    categories.find((category) => category.id === activeCatId) ?? categories[0];

  const normalizedQuery = query.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    if (!activeCategory) return [];
    if (normalizedQuery) {
      return categories.flatMap((cat) =>
        cat.items
          .filter((item) => item.visible !== false)
          .filter(
            (item) =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              (item.description || '').toLowerCase().includes(normalizedQuery) ||
              cat.label.toLowerCase().includes(normalizedQuery)
          )
          .map((item) => ({ ...item, categoryLabel: cat.label }))
      );
    }
    return activeCategory.items
      .filter((item) => item.visible !== false)
      .map((item) => ({ ...item, categoryLabel: activeCategory.label }));
  }, [activeCategory, categories, normalizedQuery]);

  const scrollFeatured = (direction: -1 | 1) => {
    const el = featuredTrackRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.45);
    const half = el.scrollWidth / 2;
    if (direction === -1 && el.scrollLeft <= 16 && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Continuous smooth infinite motion for "EL SALÓN EN IMÁGENES", pauses on hover/drag
  useEffect(() => {
    if (!components.featuredMenu || isPaused || isDragging || featured.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const SPEED_PX_PER_SEC = 48;

    const tick = (now: number) => {
      const el = featuredTrackRef.current;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (el) {
        const half = el.scrollWidth / 2;
        if (half > el.clientWidth) {
          carry += SPEED_PX_PER_SEC * dt;
          const wholePx = Math.floor(carry);
          if (wholePx >= 1) {
            carry -= wholePx;
            el.scrollLeft += wholePx;
            if (el.scrollLeft >= half) {
              el.scrollLeft -= half;
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [components.featuredMenu, isPaused, isDragging, featured.length]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = featuredTrackRef.current;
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
    if (!dragState.current.active || !featuredTrackRef.current) return;
    const delta = e.clientX - dragState.current.startX;
    featuredTrackRef.current.scrollLeft = dragState.current.scrollLeft - delta;
  };

  const stopDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleFeaturedKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollFeatured(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollFeatured(-1);
    }
  };

  const whatsappHref = buildWhatsappHref(
    info.whatsappUrl,
    'Hola Alba Pool! Quiero consultar por la carta y tragos.'
  );

  if (!components.menuSection) return null;

  return (
    <section
      id="carta"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 sm:py-28"
    >
      {/* Ambient LED red/blue bar reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_55%_45%_at_18%_12%,rgba(255,36,91,0.10),transparent_70%),radial-gradient(ellipse_50%_40%_at_85%_20%,rgba(0,229,255,0.09),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--led-red)] uppercase">
              {texts.menuEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-5xl">
              {texts.menuTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#25D366]/60 bg-[#25D366]/10 px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.12em] text-[#25D366] uppercase transition-all duration-200 hover:bg-[#25D366] hover:text-[var(--bg-void)]"
            >
              <MessageCircle className="h-4 w-4" />
              Consultar por WhatsApp
            </a>

            <a
              href={info.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 border border-[var(--led-cyan)] bg-[var(--led-cyan)]/10 px-5 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.12em] text-[var(--led-cyan)] uppercase shadow-[0_0_20px_rgba(0,229,255,0.18)] transition-all duration-200 ease-arch hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)] hover:shadow-[0_0_28px_rgba(0,229,255,0.45)]"
            >
              Abrir Carta Oficial
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Featured Horizontal Autoplay Carousel */}
        {components.featuredMenu && featured.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                {texts.featuredTitle}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Imagen anterior del salón"
                  onClick={() => scrollFeatured(-1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-void)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_12px_rgba(0,229,255,0.25)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente imagen del salón"
                  onClick={() => scrollFeatured(1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-void)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_12px_rgba(0,229,255,0.25)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={featuredTrackRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Galería de imágenes del salón"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              onKeyDown={handleFeaturedKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDrag}
              onPointerLeave={stopDrag}
              className={`no-scrollbar mt-5 flex gap-4 overflow-x-auto pb-3 select-none focus:outline-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {[...featured, ...featured].map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  aria-hidden={idx >= featured.length ? true : undefined}
                  className="group w-[78%] shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-void)] transition-all duration-300 ease-arch hover:border-[var(--led-cyan)]/60 hover:shadow-[0_0_24px_rgba(0,229,255,0.14)] sm:w-[44%] lg:w-[30%]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-500 ease-arch group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 border border-[var(--led-cyan)]/50 bg-[var(--bg-void)]/90 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Category Tabs + Mobile Horizontal Scroll + Search */}
        {activeCategory && (
          <div className="mt-12 border-t border-[var(--border-hairline)] pt-8 sm:mt-14 sm:pt-10">
            <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Categorías de la carta"
                className="no-scrollbar flex flex-nowrap gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              >
                {categories.map((category) => {
                  const isActive = !normalizedQuery && category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        setQuery('');
                        setActiveCatId(category.id);
                      }}
                      className={`shrink-0 cursor-pointer border px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.1em] uppercase transition-all duration-200 ease-arch ${
                        isActive
                          ? 'border-[var(--led-cyan)] bg-[var(--led-cyan)] font-semibold text-[var(--bg-void)] shadow-[0_0_20px_rgba(0,229,255,0.35)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--text-secondary)] hover:border-[var(--led-cyan)]/40 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar en la carta..."
                  aria-label="Buscar productos en la carta"
                  className="w-full border border-[var(--border-strong)] bg-[var(--bg-void)] py-2.5 pr-9 pl-10 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--led-cyan)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Limpiar búsqueda"
                    onClick={() => setQuery('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Asymmetric Scannable Menu Panel */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-void)] p-5 sm:p-6 lg:col-span-4">
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-[var(--led-cyan)] uppercase">
                    {normalizedQuery ? 'BÚSQUEDA GLOBAL' : activeCategory.code}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
                    {normalizedQuery ? `Resultados: "${query}"` : activeCategory.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {normalizedQuery
                      ? `${visibleItems.length} producto${visibleItems.length === 1 ? '' : 's'} encontrado${visibleItems.length === 1 ? '' : 's'} en toda la carta.`
                      : activeCategory.subtitle}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                    PRECIOS ACTUALIZADOS EN SALÓN · QR OFICIAL
                  </p>
                </div>
              </div>

              <div className="relative border border-[var(--border-hairline)] bg-[var(--bg-void)] p-5 sm:p-7 lg:col-span-8">
                <div className="led-tube-cyan absolute inset-x-0 top-0" aria-hidden="true" />
                {visibleItems.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      No encontramos productos para "{query}".
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="mt-4 cursor-pointer border border-[var(--led-cyan)] px-4 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
                    >
                      Ver toda la categoría
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--border-hairline)]">
                    {visibleItems.map((item) => (
                      <div
                        key={item.id}
                        className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--led-cyan)]">
                              {item.name}
                            </h4>
                            {item.tag && (
                              <span className="border border-[var(--led-cyan)]/40 bg-[var(--led-cyan)]/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--led-cyan)] uppercase">
                                {item.tag}
                              </span>
                            )}
                            {normalizedQuery && (
                              <span className="border border-[var(--border-hairline)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                                {item.categoryLabel}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <span className="shrink-0 font-[family-name:var(--font-mono)] text-sm font-semibold text-[var(--led-green)] sm:text-base">
                          {formatArs(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom LED Tube Separator */}
      <div className="led-tube-green relative z-10 mt-14 w-full" aria-hidden="true" />
    </section>
  );
}
