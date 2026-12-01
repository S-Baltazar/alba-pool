import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { buildWhatsappHref, useAlbaContent } from '../content/albaContent';

function WhatsAppSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.58-1.72a12.75 12.75 0 0 0 6.33 1.68h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm7.45 18.18c-.31.88-1.82 1.68-2.53 1.79-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.74-.19-.26-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51.01.73.02.23.01.55-.09.86.66.31.76 1.07 2.62 1.16 2.81.1.19.16.41.03.67-.13.26-.19.41-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.99 1.63 2.12 2.64 1.46 1.3 2.69 1.7 3.07 1.89.38.19.6.16.82-.1.22-.26.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.29.73.45.09.16.09.94-.22 1.82Z" />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const { info, components } = useAlbaContent();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsappHref(info.whatsappUrl, info.whatsappMessage);

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
      aria-label="Accesos rápidos"
    >
      {/* Scroll to top */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Volver arriba"
        tabIndex={showTop ? 0 : -1}
        className={`flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)] backdrop-blur-md transition-all duration-300 ease-arch hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] hover:shadow-[0_0_16px_rgba(0,229,255,0.28)] ${
          showTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {/* WhatsApp Floating Action Button */}
      {components.whatsapp && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribinos por WhatsApp"
          className="group relative flex items-center gap-2.5 border border-[#25D366]/60 bg-[#0b1f14]/95 px-3.5 py-3 text-[#25D366] shadow-[0_0_24px_rgba(37,211,102,0.28)] backdrop-blur-md transition-all duration-300 ease-arch hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#04060a] hover:shadow-[0_0_32px_rgba(37,211,102,0.55)] sm:px-4"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-0.5 -z-10 animate-pulse bg-[#25D366]/15 blur-sm group-hover:opacity-0"
          />
          <WhatsAppSvg className="h-6 w-6 shrink-0" />
          <span className="hidden font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.12em] uppercase sm:inline">
            WhatsApp
          </span>
        </a>
      )}
    </div>
  );
}
