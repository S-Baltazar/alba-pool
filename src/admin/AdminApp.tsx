import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Clock,
  Eye,
  EyeOff,
  History,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  RotateCcw,
  Send,
  Star,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { AlbaMenuCategory, AlbaSiteContent } from '../content/albaContent';
import type { EditorialSlide, FeaturedBarItem, ReviewItem } from '../data/albaData';
import * as store from './adminStore';
import ImagePicker from './ImagePicker';
import LoginScreen from './LoginScreen';

type TabId =
  | 'hero'
  | 'salon'
  | 'gallery'
  | 'menu'
  | 'reviews'
  | 'hours'
  | 'whatsapp'
  | 'media'
  | 'history';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof UtensilsCrossed }[] = [
  { id: 'hero', label: 'Portada (Hero)', icon: LayoutTemplate },
  { id: 'salon', label: 'El Salón (Slides)', icon: Layers },
  { id: 'gallery', label: 'Galería en Carta', icon: ImageIcon },
  { id: 'menu', label: 'Menú y precios', icon: UtensilsCrossed },
  { id: 'reviews', label: 'Calificaciones', icon: Star },
  { id: 'hours', label: 'Ubicación y horarios', icon: MapPin },
  { id: 'whatsapp', label: 'WhatsApp y módulos', icon: MessageCircle },
  { id: 'media', label: 'Biblioteca imágenes', icon: Clock },
  { id: 'history', label: 'Historial', icon: History },
];

const AUTOSAVE_MS = 250;

export default function AdminApp() {
  const [session, setSession] = useState(() => store.getSession());

  useEffect(() => {
    document.title = 'Panel Admin — Alba Pool';
  }, []);

  if (!session) {
    return <LoginScreen onLoggedIn={(s) => setSession(s)} />;
  }

  return <AdminShell user={session.user} onLoggedOut={() => setSession(null)} />;
}

function AdminShell({ user, onLoggedOut }: { user: string; onLoggedOut: () => void }) {
  const [tab, setTab] = useState<TabId>('hero');
  const [navOpen, setNavOpen] = useState(false);
  const [draft, setDraft] = useState(() => store.getDraft());
  const [saveState, setSaveState] = useState<'saved' | 'dirty'>('saved');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [historyKey, setHistoryKey] = useState(0);

  const contentRef = useRef<AlbaSiteContent>(draft.content);
  const timerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 3200);
  }, []);

  const refresh = useCallback(() => {
    const d = store.getDraft();
    contentRef.current = d.content;
    setDraft(d);
    setSaveState('saved');
  }, []);

  const saveNow = useCallback(() => {
    window.clearTimeout(timerRef.current);
    store.saveDraft(contentRef.current);
    setDraft((d) => ({
      ...d,
      unpublished: JSON.stringify(contentRef.current) !== JSON.stringify(d.published?.content),
    }));
    setSaveState('saved');
  }, []);

  const update = useCallback(
    (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => {
      const nextContent = fn(contentRef.current);
      contentRef.current = nextContent;
      setDraft((d) => ({ ...d, content: nextContent }));
      setSaveState('dirty');
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(saveNow, AUTOSAVE_MS);
    },
    [saveNow]
  );

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handlePublish = () => {
    saveNow();
    const pub = store.publish(user);
    setDraft((d) => ({ ...d, published: pub, unpublished: false }));
    setHistoryKey((k) => k + 1);
    showToast('Cambios publicados en el sitio.');
  };

  const handleLogout = () => {
    saveNow();
    store.logout();
    onLoggedOut();
  };

  const handleResetDemo = () => {
    store.clearLocalData();
    refresh();
    setHistoryKey((k) => k + 1);
    showToast('Datos restaurados a la configuración original.');
  };

  const statusText =
    saveState === 'dirty'
      ? 'Guardando…'
      : draft.unpublished
        ? 'Cambios sin publicar'
        : 'Todo publicado';

  const statusTone =
    saveState === 'dirty' || draft.unpublished
      ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
      : 'border-[var(--led-green)]/40 bg-[var(--led-green)]/10 text-[var(--led-green)]';

  return (
    <div className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] lg:flex">
      {navOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-transform duration-300 lg:static lg:translate-x-0 ${
          navOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-hairline)] px-5">
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight uppercase">
              ALBA POOL
            </p>
            <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
              PANEL DE CONTROL
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar menú admin"
            onClick={() => setNavOpen(false)}
            className="p-1.5 text-[var(--text-secondary)] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setNavOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-3 px-3.5 py-2.5 text-left font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] uppercase transition-colors ${
                  active
                    ? 'border border-[var(--led-cyan)]/50 bg-[var(--led-cyan)]/15 text-[var(--led-cyan)]'
                    : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[var(--border-hairline)] p-4">
          <a
            href="/?preview=local"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)] uppercase hover:border-[var(--led-cyan)] hover:text-[var(--led-cyan)]"
          >
            <Eye className="h-3.5 w-3.5" />
            Vista previa en vivo
          </a>

          <a
            href="/"
            className="flex w-full items-center justify-center gap-2 border border-[var(--border-hairline)] px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]"
          >
            Ir al sitio público
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-red)] uppercase hover:bg-[var(--led-red)]/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-void)]/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Abrir navegación admin"
              onClick={() => setNavOpen(true)}
              className="flex h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span
              className={`border px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] uppercase ${statusTone}`}
            >
              {statusText}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resetear</span>
            </button>

            <button
              type="button"
              onClick={handlePublish}
              className="inline-flex cursor-pointer items-center gap-1.5 bg-[var(--led-cyan)] px-4 py-2 font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.1em] text-[var(--bg-void)] uppercase shadow-[0_0_16px_rgba(0,229,255,0.3)] hover:bg-white"
            >
              <Send className="h-3.5 w-3.5" />
              Publicar cambios
            </button>
          </div>
        </header>

        {toastMsg && (
          <div className="mx-4 mt-4 border border-[var(--led-green)]/50 bg-[var(--led-green)]/10 px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--led-green)] sm:mx-6">
            {toastMsg}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6">
          {tab === 'hero' && <HeroPanel content={draft.content} update={update} />}
          {tab === 'salon' && <SalonPanel content={draft.content} update={update} />}
          {tab === 'gallery' && <GalleryPanel content={draft.content} update={update} />}
          {tab === 'menu' && <MenuPanel content={draft.content} update={update} />}
          {tab === 'reviews' && <ReviewsPanel content={draft.content} update={update} />}
          {tab === 'hours' && <HoursPanel content={draft.content} update={update} />}
          {tab === 'whatsapp' && <WhatsAppPanel content={draft.content} update={update} />}
          {tab === 'media' && <MediaPanel onFeedback={showToast} />}
          {tab === 'history' && (
            <HistoryPanel
              key={historyKey}
              onRestored={() => {
                refresh();
                showToast('Versión restaurada en el borrador. Publicá para aplicarla.');
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

/* ---------- Panel: Portada (Hero) ---------- */
function HeroPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const setHero = (patch: Partial<AlbaSiteContent['hero']>) =>
    update((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
          Portada (Hero)
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Editá la foto de fondo, el título principal, la bajada y los botones de la portada.
        </p>
      </div>

      <div className="space-y-5 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
        <ImagePicker
          label="Foto de fondo de la portada"
          value={content.hero.image}
          onChange={(image) => setHero({ image })}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Título Línea 1
            </label>
            <input
              type="text"
              value={content.hero.headlineLine1}
              onChange={(e) => setHero({ headlineLine1: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Título Línea 2
            </label>
            <input
              type="text"
              value={content.hero.headlineLine2}
              onChange={(e) => setHero({ headlineLine2: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Etiqueta superior (sin turnos)
            </label>
            <input
              type="text"
              value={content.hero.noTurnsLabel}
              onChange={(e) => setHero({ noTurnsLabel: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--led-cyan)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Texto alternativo (Alt) de foto
            </label>
            <input
              type="text"
              value={content.hero.imageAlt}
              onChange={(e) => setHero({ imageAlt: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-secondary)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Botón primario
            </label>
            <input
              type="text"
              value={content.hero.ctaPrimary}
              onChange={(e) => setHero({ ctaPrimary: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Botón secundario
            </label>
            <input
              type="text"
              value={content.hero.ctaSecondary}
              onChange={(e) => setHero({ ctaSecondary: e.target.value })}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Descripción de portada
          </label>
          <textarea
            rows={2}
            value={content.hero.description}
            onChange={(e) => setHero({ description: e.target.value })}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Panel: El Salón (Slides) ---------- */
function SalonPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const addSlide = () => {
    const next: EditorialSlide = {
      id: store.makeId('slide'),
      code: `SPEC // 0${content.salonSlides.length + 1}`,
      title: 'Nuevo espacio del salón',
      spec: 'EQUIPAMIENTO · ABASTO',
      description: 'Descripción del sector o equipamiento.',
      image: '/images/lugar2.jpg',
      alt: 'Vista del salón Alba Pool',
      ledColor: 'cyan',
    };
    update((prev) => ({ ...prev, salonSlides: [next, ...prev.salonSlides] }));
  };

  const updateSlide = (id: string, patch: Partial<EditorialSlide>) => {
    update((prev) => ({
      ...prev,
      salonSlides: prev.salonSlides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const deleteSlide = (id: string) => {
    update((prev) => ({
      ...prev,
      salonSlides: prev.salonSlides.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
            El Salón &amp; Equipamiento
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Editá los títulos de la sección y todas las fotos/slides del carrusel principal.
          </p>
        </div>

        <button
          type="button"
          onClick={addSlide}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--led-cyan)] bg-[var(--led-cyan)]/10 px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
        >
          <Plus className="h-4 w-4" />
          Agregar slide
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Eyebrow de sección
          </label>
          <input
            type="text"
            value={content.texts.salonEyebrow}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, salonEyebrow: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-cyan)]"
          />
        </div>
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Título de sección
          </label>
          <input
            type="text"
            value={content.texts.salonTitle}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, salonTitle: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      <div className="space-y-4">
        {content.salonSlides.map((slide) => (
          <div
            key={slide.id}
            className="space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4"
          >
            <ImagePicker
              label={`Foto · ${slide.title}`}
              value={slide.image}
              onChange={(image) => updateSlide(slide.id, { image })}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Código
                </label>
                <input
                  type="text"
                  value={slide.code}
                  onChange={(e) => updateSlide(slide.id, { code: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)]"
                />
              </div>
              <div className="sm:col-span-5">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Título
                </label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateSlide(slide.id, { title: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Color LED
                </label>
                <select
                  value={slide.ledColor}
                  onChange={(e) =>
                    updateSlide(slide.id, {
                      ledColor: e.target.value as EditorialSlide['ledColor'],
                    })
                  }
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-2.5 py-2 text-xs text-[var(--text-primary)]"
                >
                  <option value="cyan">Cyan</option>
                  <option value="blue">Azul</option>
                  <option value="green">Verde</option>
                  <option value="red">Rojo</option>
                </select>
              </div>
              <div className="flex items-end sm:col-span-2">
                <button
                  type="button"
                  onClick={() => deleteSlide(slide.id)}
                  className="flex h-9 w-full cursor-pointer items-center justify-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-void)] font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-red)] uppercase hover:bg-[var(--led-red)]/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Borrar
                </button>
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Especificación (subtítulo)
                </label>
                <input
                  type="text"
                  value={slide.spec}
                  onChange={(e) => updateSlide(slide.id, { spec: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]"
                />
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={slide.description}
                  onChange={(e) => updateSlide(slide.id, { description: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--text-primary)]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Panel: Galería en Carta (El Salón en Imágenes) ---------- */
function GalleryPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const addCard = () => {
    const next: FeaturedBarItem = {
      id: store.makeId('feat'),
      category: 'SALÓN',
      name: 'Nuevo sector',
      description: 'Descripción del sector del salón.',
      image: '/images/mesas.jpg',
    };
    update((prev) => ({ ...prev, featured: [next, ...prev.featured] }));
  };

  const updateCard = (id: string, patch: Partial<FeaturedBarItem>) => {
    update((prev) => ({
      ...prev,
      featured: prev.featured.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  };

  const deleteCard = (id: string) => {
    update((prev) => ({
      ...prev,
      featured: prev.featured.filter((f) => f.id !== id),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
            Galería en Carta
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Editá el título y las tarjetas con fotos del salón dentro de la sección La Carta.
          </p>
        </div>

        <button
          type="button"
          onClick={addCard}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--led-cyan)] bg-[var(--led-cyan)]/10 px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
        >
          <Plus className="h-4 w-4" />
          Agregar tarjeta
        </button>
      </div>

      <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
        <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
          Título del carrusel
        </label>
        <input
          type="text"
          value={content.texts.featuredTitle}
          onChange={(e) =>
            update((prev) => ({
              ...prev,
              texts: { ...prev.texts, featuredTitle: e.target.value },
            }))
          }
          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
        />
      </div>

      <div className="space-y-4">
        {content.featured.map((item) => (
          <div
            key={item.id}
            className="space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4"
          >
            <ImagePicker
              label={`Foto · ${item.name}`}
              value={item.image}
              onChange={(image) => updateCard(item.id, { image })}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Etiqueta
                </label>
                <input
                  type="text"
                  value={item.category}
                  onChange={(e) => updateCard(item.id, { category: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)]"
                />
              </div>
              <div className="sm:col-span-7">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Nombre
                </label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateCard(item.id, { name: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div className="flex items-end sm:col-span-2">
                <button
                  type="button"
                  onClick={() => deleteCard(item.id)}
                  className="flex h-9 w-full cursor-pointer items-center justify-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-void)] font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-red)] uppercase hover:bg-[var(--led-red)]/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Borrar
                </button>
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Descripción
                </label>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateCard(item.id, { description: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--text-secondary)]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Panel: Menú y precios ---------- */
function MenuPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const [selectedCatId, setSelectedCatId] = useState(content.categories[0]?.id ?? '');
  const activeCat: AlbaMenuCategory | undefined =
    content.categories.find((c) => c.id === selectedCatId) ?? content.categories[0];

  const updateCategory = (catId: string, patch: Partial<AlbaMenuCategory>) => {
    update((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) => (cat.id === catId ? { ...cat, ...patch } : cat)),
    }));
  };

  const updateItem = (catId: string, itemId: string, patch: Record<string, unknown>) => {
    update((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) =>
        cat.id !== catId
          ? cat
          : {
              ...cat,
              items: cat.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)),
            }
      ),
    }));
  };

  const addItem = (catId: string) => {
    update((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) =>
        cat.id !== catId
          ? cat
          : {
              ...cat,
              items: [
                {
                  id: store.makeId('item'),
                  name: 'Nuevo producto',
                  description: '',
                  price: 5000,
                  visible: true,
                },
                ...cat.items,
              ],
            }
      ),
    }));
  };

  const deleteItem = (catId: string, itemId: string) => {
    update((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) =>
        cat.id !== catId ? cat : { ...cat, items: cat.items.filter((it) => it.id !== itemId) }
      ),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
            Menú y Precios
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Editá los títulos de La Carta, categorías, precios o visibilidad de productos.
          </p>
        </div>

        {activeCat && (
          <button
            type="button"
            onClick={() => addItem(activeCat.id)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--led-cyan)] bg-[var(--led-cyan)]/10 px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
          >
            <Plus className="h-4 w-4" />
            Agregar producto
          </button>
        )}
      </div>

      {/* Section Title Editor */}
      <div className="grid grid-cols-1 gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Eyebrow de sección
          </label>
          <input
            type="text"
            value={content.texts.menuEyebrow}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, menuEyebrow: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-red)]"
          />
        </div>
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Título de sección
          </label>
          <input
            type="text"
            value={content.texts.menuTitle}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, menuTitle: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      {/* Category Selector */}
      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto border-b border-[var(--border-hairline)] pb-4 sm:flex-wrap">
        {content.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCatId(cat.id)}
            className={`shrink-0 cursor-pointer border px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs uppercase ${
              activeCat?.id === cat.id
                ? 'border-[var(--led-cyan)] bg-[var(--led-cyan)] font-bold text-[var(--bg-void)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat.label} ({cat.items.length})
          </button>
        ))}
      </div>

      {/* Category Metadata + Items */}
      {activeCat && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                Nombre de categoría
              </label>
              <input
                type="text"
                value={activeCat.label}
                onChange={(e) => updateCategory(activeCat.id, { label: e.target.value })}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                Código
              </label>
              <input
                type="text"
                value={activeCat.code}
                onChange={(e) => updateCategory(activeCat.id, { code: e.target.value })}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-cyan)]"
              />
            </div>
            <div>
              <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                Subtítulo
              </label>
              <input
                type="text"
                value={activeCat.subtitle}
                onChange={(e) => updateCategory(activeCat.id, { subtitle: e.target.value })}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--text-secondary)]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {activeCat.items.map((item) => (
              <div
                key={item.id}
                className={`border bg-[var(--bg-surface)] p-4 ${
                  item.visible === false
                    ? 'border-[var(--border-hairline)] opacity-60'
                    : 'border-[var(--border-strong)]'
                }`}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                      Nombre
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(activeCat.id, item.id, { name: e.target.value })}
                      className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                      Precio ($)
                    </label>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(activeCat.id, item.id, { price: Number(e.target.value) || 0 })
                      }
                      className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-sm text-[var(--led-green)] focus:border-[var(--led-cyan)] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                      Etiqueta
                    </label>
                    <input
                      type="text"
                      value={item.tag || ''}
                      placeholder="Clásico"
                      onChange={(e) => updateItem(activeCat.id, item.id, { tag: e.target.value })}
                      className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-end gap-2 sm:col-span-2">
                    <button
                      type="button"
                      title={item.visible === false ? 'Mostrar producto' : 'Ocultar producto'}
                      onClick={() =>
                        updateItem(activeCat.id, item.id, { visible: item.visible === false })
                      }
                      className="flex h-9 flex-1 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--text-secondary)] hover:text-[var(--led-cyan)]"
                    >
                      {item.visible === false ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      title="Eliminar producto"
                      onClick={() => deleteItem(activeCat.id, item.id)}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--led-red)] hover:bg-[var(--led-red)]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="sm:col-span-12">
                    <input
                      type="text"
                      value={item.description || ''}
                      placeholder="Descripción corta (opcional)"
                      onChange={(e) =>
                        updateItem(activeCat.id, item.id, { description: e.target.value })
                      }
                      className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-1.5 text-xs text-[var(--text-secondary)] focus:border-[var(--led-cyan)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Panel: Calificaciones y Reseñas ---------- */
function ReviewsPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const addReview = () => {
    const newRev: ReviewItem = {
      id: store.makeId('rev'),
      author: 'Nuevo Cliente',
      topic: 'EXPERIENCIA',
      rating: 5,
      date: 'Hoy',
      platform: 'Google Maps',
      quote: 'Excelente lugar y mesas impecables.',
    };
    update((prev) => ({ ...prev, reviews: [newRev, ...prev.reviews] }));
  };

  const updateReview = (id: string, patch: Partial<ReviewItem>) => {
    update((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  };

  const deleteReview = (id: string) => {
    update((prev) => ({ ...prev, reviews: prev.reviews.filter((r) => r.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
            Carrusel de Calificaciones
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Administrá títulos, puntuación general y reseñas del carrusel.
          </p>
        </div>

        <button
          type="button"
          onClick={addReview}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--led-green)] bg-[var(--led-green)]/10 px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--led-green)] uppercase hover:bg-[var(--led-green)] hover:text-[var(--bg-void)]"
        >
          <Plus className="h-4 w-4" />
          Agregar reseña
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Eyebrow
          </label>
          <input
            type="text"
            value={content.texts.reviewsEyebrow}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, reviewsEyebrow: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-green)]"
          />
        </div>
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Prefijo título
          </label>
          <input
            type="text"
            value={content.texts.reviewsTitlePrefix}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                texts: { ...prev.texts, reviewsTitlePrefix: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Puntaje General
          </label>
          <input
            type="text"
            value={content.info.rating}
            onChange={(e) =>
              update((prev) => ({ ...prev, info: { ...prev.info, rating: e.target.value } }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-sm text-[var(--led-green)]"
          />
        </div>
        <div>
          <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Cantidad de Reseñas
          </label>
          <input
            type="number"
            value={content.info.reviewCount}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                info: { ...prev.info, reviewCount: Number(e.target.value) || 0 },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      <div className="space-y-3">
        {content.reviews.map((rev) => (
          <div
            key={rev.id}
            className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Autor
                </label>
                <input
                  type="text"
                  value={rev.author}
                  onChange={(e) => updateReview(rev.id, { author: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Categoría / Tema
                </label>
                <input
                  type="text"
                  value={rev.topic}
                  onChange={(e) => updateReview(rev.id, { topic: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--led-cyan)]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Estrellas (1-5)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={rev.rating || 5}
                  onChange={(e) =>
                    updateReview(rev.id, {
                      rating: Math.max(1, Math.min(5, Number(e.target.value) || 5)),
                    })
                  }
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 font-[family-name:var(--font-mono)] text-sm text-[var(--led-green)]"
                />
              </div>
              <div className="flex items-end justify-end sm:col-span-2">
                <button
                  type="button"
                  onClick={() => deleteReview(rev.id)}
                  className="flex h-9 w-full cursor-pointer items-center justify-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-void)] font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-red)] uppercase hover:bg-[var(--led-red)]/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Borrar
                </button>
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
                  Testimonio
                </label>
                <textarea
                  rows={2}
                  value={rev.quote}
                  onChange={(e) => updateReview(rev.id, { quote: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Panel: Ubicación y Horarios ---------- */
function HoursPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const infoFields: { key: keyof AlbaSiteContent['info']; label: string }[] = [
    { key: 'brand', label: 'Nombre de marca' },
    { key: 'address', label: 'Dirección' },
    { key: 'neighborhood', label: 'Barrio / Ciudad' },
    { key: 'fullAddress', label: 'Dirección completa (Footer)' },
    { key: 'subway', label: 'Subte / Transporte' },
    { key: 'coordinates', label: 'Coordenadas GPS' },
    { key: 'hoursShort', label: 'Horario corto (ej: 14:00 — 08:00)' },
    { key: 'hoursFull', label: 'Horario completo' },
    { key: 'arrivalPolicy', label: 'Política de ingreso (Footer)' },
    { key: 'menuUrl', label: 'URL Carta Oficial' },
    { key: 'mapsUrl', label: 'URL Google Maps' },
    { key: 'mapsEmbedUrl', label: 'URL Embed Google Maps' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
          Ubicación, Horarios &amp; Footer
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Editá dirección, horarios, mapa, textos de ingreso y enlaces del sitio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2">
        {infoFields.map(({ key, label }) => (
          <div key={key}>
            <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {label}
            </label>
            <input
              type="text"
              value={String(content.info[key])}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  info: { ...prev.info, [key]: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div className="space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Eyebrow de ubicación
            </label>
            <input
              type="text"
              value={content.texts.locationEyebrow}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  texts: { ...prev.texts, locationEyebrow: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-cyan)]"
            />
          </div>
          <div>
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Nota de horario
            </label>
            <input
              type="text"
              value={content.texts.locationHoursNote}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  texts: { ...prev.texts, locationHoursNote: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-xs text-[var(--led-green)]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Título modalidad de ingreso
            </label>
            <input
              type="text"
              value={content.texts.locationArrivalTitle}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  texts: { ...prev.texts, locationArrivalTitle: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Descripción modalidad de ingreso
            </label>
            <textarea
              rows={2}
              value={content.texts.locationArrivalDesc}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  texts: { ...prev.texts, locationArrivalDesc: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-secondary)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Panel: WhatsApp y Módulos ---------- */
function WhatsAppPanel({
  content,
  update,
}: {
  content: AlbaSiteContent;
  update: (fn: (prev: AlbaSiteContent) => AlbaSiteContent) => void;
}) {
  const toggles: { key: keyof AlbaSiteContent['components']; label: string }[] = [
    { key: 'hero', label: 'Portada principal (Hero)' },
    { key: 'ratingsStrip', label: 'Franja rotativa de calificaciones (Hero)' },
    { key: 'salonCarousel', label: 'Sección 01: El Salón & Equipamiento' },
    { key: 'menuSection', label: 'Sección 02: La Carta & Barra' },
    { key: 'featuredMenu', label: 'Galería de fotos dentro de La Carta' },
    { key: 'reviewsCarousel', label: 'Sección 03: Carrusel de Calificaciones' },
    { key: 'locationSection', label: 'Sección 04: Ubicación & Horarios' },
    { key: 'whatsapp', label: 'Botón flotante de WhatsApp' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
          WhatsApp y Secciones Visibles
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Configurá el enlace de WhatsApp, mensaje predeterminado y activá o desactivá cada apartado
          de la web.
        </p>
      </div>

      <div className="space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              Teléfono visible
            </label>
            <input
              type="text"
              value={content.info.phoneDisplay}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  info: { ...prev.info, phoneDisplay: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
              URL WhatsApp (wa.me/...)
            </label>
            <input
              type="text"
              value={content.info.whatsappUrl}
              onChange={(e) =>
                update((prev) => ({
                  ...prev,
                  info: { ...prev.info, whatsappUrl: e.target.value },
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)] uppercase">
            Mensaje predefinido de WhatsApp
          </label>
          <input
            type="text"
            value={content.info.whatsappMessage}
            onChange={(e) =>
              update((prev) => ({
                ...prev,
                info: { ...prev.info, whatsappMessage: e.target.value },
              }))
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-strong)] bg-[var(--bg-surface)]">
        {toggles.map(({ key, label }) => {
          const enabled = content.components[key];
          return (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 hover:bg-[var(--bg-elevated)]"
            >
              <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) =>
                  update((prev) => ({
                    ...prev,
                    components: { ...prev.components, [key]: e.target.checked },
                  }))
                }
                className="h-5 w-5 accent-[var(--led-cyan)]"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Panel: Biblioteca de Imágenes ---------- */
function MediaPanel({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const [media, setMedia] = useState(() => store.getMedia());
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const dataUrl = await store.fileToDataUrl(file);
        store.addMedia({
          id: store.makeId('img'),
          name: file.name.replace(/\.[^.]+$/, ''),
          src: dataUrl,
          createdAt: new Date().toISOString(),
        });
      }
      setMedia(store.getMedia());
      onFeedback(`${files.length} imagen(es) subida(s) a la biblioteca.`);
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Error al subir la imagen.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
            Biblioteca de Imágenes
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Subí fotos nuevas desde tu dispositivo para usarlas en la portada, el salón o la
            galería.
          </p>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-1.5 bg-[var(--led-cyan)] px-4 py-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--bg-void)] uppercase hover:bg-white"
        >
          <Upload className="h-4 w-4" />
          {uploading ? 'Subiendo…' : 'Subir imágenes'}
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          className="hidden"
        />
      </div>

      {media.length > 0 && (
        <div className="space-y-3">
          <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--led-green)] uppercase">
            IMÁGENES SUBIDAS ({media.length})
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {media.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)]"
              >
                <img src={item.src} alt={item.name} className="aspect-[16/10] w-full object-cover" />
                <div className="flex items-center justify-between gap-2 p-2.5">
                  <span className="truncate font-[family-name:var(--font-mono)] text-[11px]">
                    {item.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Borrar ${item.name}`}
                    onClick={() => {
                      store.deleteMedia(item.id);
                      setMedia(store.getMedia());
                    }}
                    className="cursor-pointer p-1 text-[var(--led-red)] hover:bg-[var(--led-red)]/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
          FOTOS ORIGINALES DEL SALÓN ({store.BUILTIN_IMAGES.length})
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {store.BUILTIN_IMAGES.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              <img src={item.src} alt={item.name} className="aspect-[16/10] w-full object-cover" />
              <div className="p-2.5">
                <p className="truncate font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)]">
                  {item.name}
                </p>
                <p className="truncate font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                  {item.src}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Panel: Historial ---------- */
function HistoryPanel({ onRestored }: { onRestored: () => void }) {
  const versions = store.getVersions();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
          Historial de Publicaciones
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Cada vez que publicás cambios se guarda una copia para que puedas restaurarla.
        </p>
      </div>

      {versions.length === 0 ? (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          Todavía no publicaste versiones nuevas. Hacé clic en “Publicar cambios” arriba.
        </div>
      ) : (
        <div className="space-y-3">
          {versions.map((v) => (
            <div
              key={v.id}
              className="flex flex-wrap items-center justify-between gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--led-cyan)] uppercase">
                  Versión #{v.version} · {new Date(v.publishedAt).toLocaleString('es-AR')}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Publicado por {v.publishedBy} · {v.summary.slides} slides · {v.summary.products}{' '}
                  productos · {v.summary.reviews} reseñas
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  store.restoreVersion(v.id);
                  onRestored();
                }}
                className="cursor-pointer border border-[var(--led-cyan)] px-3.5 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
              >
                Restaurar borrador
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
