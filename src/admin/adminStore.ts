import {
  PREFIX,
  STORE_KEYS as KEYS,
  defaultContent,
  makeId,
  normalizeContent,
  notifyContentChange,
  type AlbaSiteContent,
} from '../content/albaContent';

export { defaultContent, makeId };

export const DEMO_USER = 'admin';
export const DEMO_PASSWORD = 'alba-demo';
export const MAX_VERSIONS = 20;
export const MAX_MEDIA = 30;

export const BUILTIN_IMAGES = [
  { id: 'builtin-mesasfinal', name: 'Portada Mesas Final', src: '/images/mesasfinal.jpg' },
  { id: 'builtin-lugar2', name: 'Salón Starway LED', src: '/images/lugar2.jpg' },
  { id: 'builtin-bolas2', name: 'Bolas LED Verde', src: '/images/bolas2.jpg' },
  { id: 'builtin-mesas2', name: 'Luminarias Cenitales', src: '/images/mesas2.jpg' },
  { id: 'builtin-mesas', name: 'Zona Lounge & Sillones', src: '/images/mesas.jpg' },
  { id: 'builtin-mesapool', name: 'Salón General & Barra', src: '/images/mesapool.jpg' },
  { id: 'builtin-lugar', name: 'Boxes Laterales', src: '/images/lugar.jpg' },
  { id: 'builtin-bolas', name: 'Bolas de Torneo', src: '/images/bolas.jpg' },
];

export interface MediaItem {
  id: string;
  name: string;
  src: string;
  createdAt: string;
}

export interface AdminSession {
  user: string;
  expires: number;
}

export interface PublishedSnapshot {
  content: AlbaSiteContent;
  version: number;
  publishedAt: string;
  publishedBy: string;
}

export interface VersionEntry extends PublishedSnapshot {
  id: string;
  summary: {
    categories: number;
    products: number;
    reviews: number;
    slides: number;
  };
}

export interface DraftState {
  content: AlbaSiteContent;
  version: number;
  updatedAt: string;
  published: PublishedSnapshot | null;
  unpublished: boolean;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    throw new Error('No hay más espacio en el navegador. Borrá imágenes o reseteá la demo.');
  }
}

const stats = (c: AlbaSiteContent) => ({
  categories: c.categories.length,
  products: c.categories.reduce((n, cat) => n + cat.items.length, 0),
  reviews: c.reviews.length,
  slides: c.salonSlides.length,
});

export function getSession(): AdminSession | null {
  const s = read<AdminSession | null>(KEYS.session, null);
  if (!s || s.expires < Date.now()) return null;
  return s;
}

export function login(user: string, password: string): AdminSession | null {
  if (user.trim() === DEMO_USER && password === DEMO_PASSWORD) {
    const s: AdminSession = { user: DEMO_USER, expires: Date.now() + 8 * 3600 * 1000 };
    write(KEYS.session, s);
    return s;
  }
  return null;
}

export function logout() {
  localStorage.removeItem(PREFIX + KEYS.session);
}

export function getDraft(): DraftState {
  const draft = read<{ content: AlbaSiteContent; version: number; updatedAt: string } | null>(
    KEYS.draft,
    null
  );
  const published = read<PublishedSnapshot | null>(KEYS.published, null);

  if (!draft) {
    const content = defaultContent();
    const now = new Date().toISOString();
    write(KEYS.draft, { content, version: 1, updatedAt: now });
    write(KEYS.published, { content, version: 1, publishedAt: now, publishedBy: 'sistema' });
    notifyContentChange();
    return getDraft();
  }

  return {
    content: normalizeContent(draft.content),
    version: draft.version,
    updatedAt: draft.updatedAt,
    published,
    unpublished: JSON.stringify(draft.content) !== JSON.stringify(published?.content),
  };
}

export function saveDraft(content: AlbaSiteContent) {
  const current = read<{ version: number }>(KEYS.draft, { version: 1 });
  const next = {
    content,
    version: current.version + 1,
    updatedAt: new Date().toISOString(),
  };
  write(KEYS.draft, next);
  notifyContentChange();
  return next;
}

export function publish(user: string): PublishedSnapshot {
  const draft = read<{ content: AlbaSiteContent; version: number } | null>(KEYS.draft, null);
  const content = normalizeContent(draft?.content);
  const version = draft?.version ?? 1;
  const published: PublishedSnapshot = {
    content,
    version,
    publishedAt: new Date().toISOString(),
    publishedBy: user,
  };
  write(KEYS.published, published);
  const history = [
    { id: makeId('v'), ...published, summary: stats(content) },
    ...read<VersionEntry[]>(KEYS.history, []),
  ].slice(0, MAX_VERSIONS);
  write(KEYS.history, history);
  notifyContentChange();
  return published;
}

export function getVersions(): VersionEntry[] {
  return read<VersionEntry[]>(KEYS.history, []);
}

export function restoreVersion(id: string) {
  const v = getVersions().find((x) => x.id === id);
  if (!v) return null;
  return saveDraft(v.content);
}

/* ---------- Biblioteca de Imágenes ---------- */
export function getMedia(): MediaItem[] {
  return read<MediaItem[]>(KEYS.media, []);
}

export function addMedia(item: MediaItem) {
  const list = getMedia();
  if (list.length >= MAX_MEDIA) {
    throw new Error(`Máximo ${MAX_MEDIA} imágenes subidas en la demo.`);
  }
  write(KEYS.media, [item, ...list]);
}

export function deleteMedia(id: string) {
  write(
    KEYS.media,
    getMedia().filter((m) => m.id !== id)
  );
}

export function fileToDataUrl(file: File, maxWidth = 1000): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('No se pudo procesar la imagen.'));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo leer el archivo de imagen.'));
    };
    img.src = url;
  });
}

export function clearLocalData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(PREFIX + k));
  notifyContentChange();
}
