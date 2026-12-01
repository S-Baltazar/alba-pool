import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { buildWhatsappHref, useAlbaContent } from '../content/albaContent';
import { useBuenosAiresStatus } from '../hooks/useBuenosAiresStatus';

const NAV_LINKS = [
  { href: '#salon', label: 'El Salón' },
  { href: '#carta', label: 'La Carta' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export default function Header() {
  const { info } = useAlbaContent();
  const status = useBuenosAiresStatus();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const whatsappHref = buildWhatsappHref(info.whatsappUrl, info.whatsappMessage);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-void)]/95 backdrop-blur-md">
        {/* Subtle architectural LED top line */}
        <div className="led-tube-cyan w-full" aria-hidden="true" />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          {/* Wordmark */}
          <a href="#top" className="group flex min-w-0 items-center gap-3">
            <span className="truncate font-[family-name:var(--font-display)] text-base font-extrabold tracking-[-0.03em] text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--led-cyan)] sm:text-lg">
              {info.brand}
            </span>
            <span className="hidden border-l border-[var(--border-hairline)] pl-3 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase sm:inline">
              ABASTO · CABA
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-xs font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors duration-200 ease-arch hover:text-[var(--led-cyan)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--led-cyan)] after:shadow-[0_0_8px_var(--led-cyan)] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Live Status + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] uppercase lg:flex"
              title={`Hora actual en Buenos Aires: ${status.timeString}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status.isOpen
                    ? 'animate-pulse bg-[var(--led-green)] shadow-[0_0_10px_var(--led-green)]'
                    : 'border border-[var(--led-red)] bg-[var(--led-red)]/30 shadow-[0_0_8px_var(--led-red)]'
                }`}
              />
              <span className="text-[var(--text-primary)]">{status.shortLabel}</span>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-[#25D366]/50 bg-[#25D366]/10 px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.1em] text-[#25D366] uppercase transition-all duration-200 hover:bg-[#25D366] hover:text-[var(--bg-void)] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>

            <a
              href={info.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-[var(--led-cyan)]/60 bg-[var(--text-primary)] px-4 py-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.1em] text-[var(--bg-void)] uppercase transition-all duration-200 ease-arch hover:bg-[var(--led-cyan)] hover:shadow-[0_0_18px_rgba(0,229,255,0.45)] sm:inline-flex"
            >
              Cómo llegar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="Abrir menú de navegación"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menú móvil"
        className={`fixed inset-0 z-50 flex flex-col bg-[var(--bg-void)]/98 backdrop-blur-xl transition-all duration-300 ease-arch md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="led-tube-cyan w-full" aria-hidden="true" />

        <div className="flex h-16 items-center justify-between border-b border-[var(--border-hairline)] px-4">
          <div className="flex items-center gap-2.5">
            <span className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-[-0.03em] text-[var(--text-primary)] uppercase">
              {info.brand}
            </span>
            <span className="border-l border-[var(--border-hairline)] pl-2.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
              MENÚ
            </span>
          </div>

          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live Status Banner */}
        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5">
          <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] uppercase">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpen
                    ? 'animate-pulse bg-[var(--led-green)] shadow-[0_0_10px_var(--led-green)]'
                    : 'bg-[var(--led-red)] shadow-[0_0_8px_var(--led-red)]'
                }`}
              />
              <span className="text-[var(--text-primary)]">{status.label}</span>
            </div>
            <span className="text-[var(--text-muted)]">{info.hoursShort} HS</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav aria-label="Navegación móvil" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="divide-y divide-[var(--border-hairline)]">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--led-cyan)]"
                >
                  <span>{item.label}</span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)]">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Drawer Actions */}
        <div className="space-y-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.12em] text-[#04060a] uppercase shadow-[0_0_24px_rgba(37,211,102,0.3)]"
          >
            <MessageCircle className="h-4 w-4" />
            Escribir por WhatsApp
          </a>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={info.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 border border-[var(--led-cyan)]/60 bg-[var(--bg-void)] px-4 py-3 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.1em] text-[var(--led-cyan)] uppercase"
            >
              Cómo llegar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="#/admin"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-void)] px-4 py-3 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.1em] text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
