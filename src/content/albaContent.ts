import { useSyncExternalStore } from 'react';
import {
  ALBA_INFO,
  FEATURED_BAR_ITEMS,
  MENU_CATEGORIES,
  RATING_HIGHLIGHTS,
  REVIEWS,
  SALON_SLIDES,
  type EditorialSlide,
  type FeaturedBarItem,
  type MenuCategory,
  type MenuItem,
  type RatingHighlight,
  type ReviewItem,
} from '../data/albaData';

export const PREFIX = 'alba_admin_v1_';
export const STORE_KEYS = {
  draft: 'draft',
  published: 'published',
  history: 'history',
  media: 'media',
  session: 'session',
} as const;

export interface AlbaMenuItem extends MenuItem {
  visible?: boolean;
}

export interface AlbaMenuCategory extends Omit<MenuCategory, 'items'> {
  items: AlbaMenuItem[];
}

export interface AlbaSiteInfo {
  brand: string;
  subtitle: string;
  address: string;
  neighborhood: string;
  fullAddress: string;
  subway: string;
  coordinates: string;
  hoursShort: string;
  hoursFull: string;
  arrivalPolicy: string;
  phoneDisplay: string;
  whatsappUrl: string;
  whatsappMessage: string;
  menuUrl: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  rating: string;
  reviewCount: number;
}

export interface AlbaHeroContent {
  image: string;
  imageAlt: string;
  noTurnsLabel: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface AlbaSectionTexts {
  salonEyebrow: string;
  salonTitle: string;
  menuEyebrow: string;
  menuTitle: string;
  featuredTitle: string;
  reviewsEyebrow: string;
  reviewsTitlePrefix: string;
  locationEyebrow: string;
  locationHoursNote: string;
  locationArrivalTitle: string;
  locationArrivalDesc: string;
}

export interface AlbaComponentsToggle {
  hero: boolean;
  salonCarousel: boolean;
  featuredMenu: boolean;
  menuSection: boolean;
  reviewsCarousel: boolean;
  ratingsStrip: boolean;
  locationSection: boolean;
  whatsapp: boolean;
}

export interface AlbaSiteContent {
  info: AlbaSiteInfo;
  hero: AlbaHeroContent;
  texts: AlbaSectionTexts;
  components: AlbaComponentsToggle;
  salonSlides: EditorialSlide[];
  categories: AlbaMenuCategory[];
  featured: FeaturedBarItem[];
  reviews: ReviewItem[];
  ratingHighlights: RatingHighlight[];
}

let idCounter = 0;
export const makeId = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}${(idCounter += 1)}`;

export function defaultContent(): AlbaSiteContent {
  return {
    info: {
      ...ALBA_INFO,
      whatsappMessage: 'Hola Alba Pool! Quiero consultar por mesas y horarios.',
    },
    hero: {
      image: '/images/mesasfinal.jpg',
      imageAlt: 'Mesas Starway con paño azul eléctrico bajo iluminación LED arquitectónica en Alba Pool',
      noTurnsLabel: 'SIN TURNOS PREVIOS',
      headlineLine1: 'ALBA',
      headlineLine2: 'POOL',
      description:
        'Mesas calibradas, tacos nuevos y trasnoche hasta las 8 AM en Av. Corrientes. Vení directo, el ingreso es por orden de llegada.',
      ctaPrimary: 'Explorar la Carta',
      ctaSecondary: 'Cómo llegar',
    },
    texts: {
      salonEyebrow: '01 // EL SALÓN & EQUIPAMIENTO',
      salonTitle: 'Estándar de juego.',
      menuEyebrow: '02 // LA CARTA & BARRA',
      menuTitle: 'Barra activa hasta las 08:00.',
      featuredTitle: 'EL SALÓN EN IMÁGENES',
      reviewsEyebrow: '03 // CARRUSEL DE CALIFICACIONES',
      reviewsTitlePrefix: 'Estándar',
      locationEyebrow: '04 // UBICACIÓN, HORARIOS & CÓMO LLEGAR',
      locationHoursNote: '18 HORAS CORRIDAS TODOS LOS DÍAS',
      locationArrivalTitle: 'INGRESO POR ORDEN DE LLEGADA',
      locationArrivalDesc:
        'No trabajamos con turnos previos. Vení directo al salón y las mesas se asignan por orden de llegada.',
    },
    components: {
      hero: true,
      salonCarousel: true,
      featuredMenu: true,
      menuSection: true,
      reviewsCarousel: true,
      ratingsStrip: true,
      locationSection: true,
      whatsapp: true,
    },
    salonSlides: structuredClone(SALON_SLIDES),
    categories: MENU_CATEGORIES.map((c) => ({
      ...structuredClone(c),
      items: c.items.map((item) => ({ ...item, visible: true })),
    })),
    featured: structuredClone(FEATURED_BAR_ITEMS),
    reviews: structuredClone(REVIEWS),
    ratingHighlights: structuredClone(RATING_HIGHLIGHTS),
  };
}

export function normalizeContent(raw?: Partial<AlbaSiteContent> | null): AlbaSiteContent {
  const base = defaultContent();
  if (!raw || typeof raw !== 'object') return base;

  return {
    info: { ...base.info, ...(raw.info || {}) },
    hero: { ...base.hero, ...(raw.hero || {}) },
    texts: { ...base.texts, ...(raw.texts || {}) },
    components: { ...base.components, ...(raw.components || {}) },
    salonSlides:
      Array.isArray(raw.salonSlides) && raw.salonSlides.length > 0
        ? raw.salonSlides
        : base.salonSlides,
    categories:
      Array.isArray(raw.categories) && raw.categories.length > 0
        ? raw.categories
        : base.categories,
    featured:
      Array.isArray(raw.featured) && raw.featured.length > 0 ? raw.featured : base.featured,
    reviews: Array.isArray(raw.reviews) && raw.reviews.length > 0 ? raw.reviews : base.reviews,
    ratingHighlights:
      Array.isArray(raw.ratingHighlights) && raw.ratingHighlights.length > 0
        ? raw.ratingHighlights
        : base.ratingHighlights,
  };
}

export function buildWhatsappHref(url: string, message?: string): string {
  const cleanUrl = (url || ALBA_INFO.whatsappUrl).trim();
  if (!message?.trim()) return cleanUrl;
  const sep = cleanUrl.includes('?') ? '&' : '?';
  return `${cleanUrl}${sep}text=${encodeURIComponent(message.trim())}`;
}

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: AlbaSiteContent = defaultContent();

function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('preview') === 'local';
}

function readRawFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  const key = PREFIX + (isPreviewMode() ? STORE_KEYS.draft : STORE_KEYS.published);
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function notifyContentChange() {
  cachedRaw = null;
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key.startsWith(PREFIX)) {
      cachedRaw = null;
      cb();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): AlbaSiteContent {
  const raw = readRawFromStorage();
  if (raw === cachedRaw && cachedSnapshot) return cachedSnapshot;
  cachedRaw = raw;
  if (!raw) {
    cachedSnapshot = defaultContent();
    return cachedSnapshot;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedSnapshot = normalizeContent(parsed?.content ?? parsed);
  } catch {
    cachedSnapshot = defaultContent();
  }
  return cachedSnapshot;
}

export function useAlbaContent(): AlbaSiteContent {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
