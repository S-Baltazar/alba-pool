import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useAlbaContent } from '../content/albaContent';
import { useBuenosAiresStatus } from '../hooks/useBuenosAiresStatus';
import RatingsStrip from './RatingsStrip';

export default function HeroSection() {
  const { info, hero, components } = useAlbaContent();
  const status = useBuenosAiresStatus();

  if (!components.hero) return null;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-void)] pt-16"
    >
      {/* Full-bleed real photography of Alba Pool */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="h-full w-full object-cover object-center opacity-50 contrast-110 saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-void)]/88 via-[var(--bg-void)]/50 to-[var(--bg-void)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_22%_30%,rgba(0,153,255,0.18),transparent_70%),radial-gradient(ellipse_45%_35%_at_80%_22%,rgba(255,36,91,0.12),transparent_68%)]" />
      </div>

      {/* Subtle architectural grid */}
      <div className="architectural-grid pointer-events-none absolute inset-0" />

      {/* Top Live Status Strip + Rotating Ratings Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-8 sm:pt-10">
        <div className="inline-flex flex-wrap items-center gap-3 border border-[var(--led-cyan)]/35 bg-[var(--bg-surface)]/95 px-3.5 py-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] uppercase shadow-[0_0_24px_rgba(0,229,255,0.12)] sm:px-4">
          <span
            className={`h-2 w-2 rounded-full ${
              status.isOpen
                ? 'animate-pulse bg-[var(--led-green)] shadow-[0_0_12px_var(--led-green)]'
                : 'border border-[var(--led-red)] bg-[var(--led-red)]/40 shadow-[0_0_10px_var(--led-red)]'
            }`}
          />
          <span className="text-[var(--text-primary)]">{status.label}</span>
          <span className="hidden text-[var(--text-muted)] sm:inline">|</span>
          <span className="hidden text-[var(--led-cyan)] sm:inline">{hero.noTurnsLabel}</span>
        </div>

        <RatingsStrip />
      </div>

      {/* Asymmetric Editorial Display Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[var(--led-cyan)] uppercase drop-shadow-[0_0_10px_rgba(0,229,255,0.45)] sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
              {info.address} · {info.neighborhood}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.25rem,12vw,8.25rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-[var(--text-primary)] uppercase">
              {hero.headlineLine1}
              <br />
              {hero.headlineLine2}
            </h1>
          </div>

          <div className="relative flex flex-col gap-5 border-l-0 border-[var(--led-cyan)]/40 pl-0 lg:col-span-4 lg:gap-6 lg:border-l lg:pl-8">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {hero.description}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#carta"
                className="inline-flex items-center justify-center gap-2 bg-[var(--led-cyan)] px-6 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.12em] text-[var(--bg-void)] uppercase shadow-[0_0_24px_rgba(0,229,255,0.32)] transition-all duration-200 ease-arch hover:bg-white hover:shadow-[0_0_30px_rgba(0,229,255,0.55)]"
              >
                {hero.ctaPrimary}
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={info.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-all duration-200 ease-arch hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_18px_rgba(0,229,255,0.2)]"
              >
                {hero.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Telemetry Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-8">
        <div className="grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.12em] uppercase sm:grid-cols-4 sm:text-[11px] sm:tracking-[0.14em]">
          <div>
            <span className="block text-[var(--text-muted)]">MODALIDAD</span>
            <span className="mt-1 block text-[var(--text-primary)]">ORDEN DE LLEGADA</span>
          </div>
          <div>
            <span className="block text-[var(--text-muted)]">HORARIO CONTINUO</span>
            <span className="mt-1 block text-[var(--led-green)]">{info.hoursShort} HS</span>
          </div>
          <div>
            <span className="block text-[var(--text-muted)]">GOOGLE MAPS</span>
            <span className="mt-1 block text-[var(--text-primary)]">
              {info.rating} / 5.0 ({info.reviewCount} RESEÑAS)
            </span>
          </div>
          <div>
            <span className="block text-[var(--text-muted)]">COORDENADAS</span>
            <span className="mt-1 block text-[var(--text-secondary)]">{info.coordinates}</span>
          </div>
        </div>
      </div>

      {/* Bottom LED Tube Separator */}
      <div className="led-tube-cyan relative z-10 w-full" aria-hidden="true" />
    </section>
  );
}
