import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsappHref, useAlbaContent } from '../content/albaContent';

export default function LocationSection() {
  const { info, texts, components } = useAlbaContent();
  if (!components.locationSection) return null;
  const whatsappHref = buildWhatsappHref(info.whatsappUrl, info.whatsappMessage);

  return (
    <section
      id="ubicacion"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(0,153,255,0.1),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="border-b border-[var(--border-hairline)] pb-8">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--led-cyan)] uppercase">
            {texts.locationEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-5xl">
            {info.address}.
          </h2>
        </div>

        {/* Two Asymmetric Columns Divided by Hairline */}
        <div className="relative mt-10 grid grid-cols-1 border border-[var(--border-strong)] bg-[var(--bg-void)] shadow-[0_0_32px_rgba(0,153,255,0.08)] lg:grid-cols-12">
          <div className="led-tube-cyan absolute inset-x-0 top-0 z-10" aria-hidden="true" />

          {/* Left Technical Spec Sheet */}
          <div className="flex flex-col justify-between border-b border-[var(--border-hairline)] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="divide-y divide-[var(--border-hairline)]">
              <div className="pb-5">
                <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  DIRECCIÓN
                </span>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                  {info.address} · {info.neighborhood}
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                  {info.subway}
                </p>
              </div>

              <div className="py-5">
                <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  HORARIOS DE ATENCIÓN
                </span>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                  {info.hoursFull}
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[var(--led-green)]">
                  {texts.locationHoursNote}
                </p>
              </div>

              <div className="py-5">
                <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  MODALIDAD DE INGRESO
                </span>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  {texts.locationArrivalTitle}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {texts.locationArrivalDesc}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 pt-4 sm:flex-row lg:flex-col">
              <a
                href={info.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[var(--led-cyan)] px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.12em] text-[var(--bg-void)] uppercase shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all duration-200 ease-arch hover:bg-white hover:shadow-[0_0_28px_rgba(0,229,255,0.5)]"
              >
                Abrir en Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-all duration-200 ease-arch hover:border-[var(--led-green)] hover:text-[var(--led-green)] hover:shadow-[0_0_18px_rgba(0,255,127,0.18)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--led-green)]" />
                WhatsApp {info.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Dark-Mode Google Maps Embed */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] uppercase">
              <span className="text-[var(--text-secondary)]">COORDENADAS GPS // ABASTO</span>
              <span className="text-[var(--led-cyan)]">{info.coordinates}</span>
            </div>

            <div className="relative min-h-[320px] flex-1 bg-[var(--bg-void)] sm:min-h-[440px]">
              <iframe
                title={`Mapa de ubicación de ${info.brand} en ${info.address}`}
                src={info.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[320px] border-0 grayscale invert-[92%] hue-rotate-180 contrast-[95%] brightness-[88%] sm:min-h-[440px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
