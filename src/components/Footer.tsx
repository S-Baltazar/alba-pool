import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { buildWhatsappHref, useAlbaContent } from '../content/albaContent';

export default function Footer() {
  const { info } = useAlbaContent();
  const whatsappHref = buildWhatsappHref(info.whatsappUrl, info.whatsappMessage);

  return (
    <footer className="relative bg-[var(--bg-void)] py-14 sm:py-20">
      <div className="led-tube-red absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-[var(--border-hairline)] pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-[-0.04em] text-[var(--text-primary)] uppercase sm:text-6xl">
              {info.brand}
            </p>
            <p className="mt-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              {info.fullAddress}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <div>
              <span className="block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                HORARIO DIARIO
              </span>
              <span className="mt-1 block font-[family-name:var(--font-mono)] text-sm font-semibold text-[var(--led-green)]">
                {info.hoursShort} HS
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-[family-name:var(--font-mono)] text-xs tracking-[0.14em] uppercase">
              <a
                href={info.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-primary)] transition-colors hover:text-[var(--led-cyan)]"
              >
                Carta Digital
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={info.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-primary)] transition-colors hover:text-[var(--led-cyan)]"
              >
                Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-primary)] transition-colors hover:text-[var(--led-green)]"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#/admin"
                className="inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[var(--led-cyan)]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:flex-row">
          <span>{info.arrivalPolicy}</span>
          <span>{info.coordinates} · BUENOS AIRES</span>
        </div>
      </div>
    </footer>
  );
}
