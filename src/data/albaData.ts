export const ALBA_INFO = {
  brand: 'ALBA POOL',
  subtitle: 'Salón de Pool & Bar',
  address: 'Av. Corrientes 3328',
  neighborhood: 'Abasto (C1171), CABA',
  fullAddress: 'Av. Corrientes 3328, Abasto (C1171), Buenos Aires',
  subway: 'Subte B · Estación Carlos Gardel (a 150 m)',
  coordinates: '-34.6042, -58.4121',
  hoursShort: '14:00 — 08:00',
  hoursFull: 'Lunes a Domingo · 14:00 a 08:00 hs',
  arrivalPolicy: 'INGRESO POR ORDEN DE LLEGADA · SIN TURNOS PREVIOS',
  phoneDisplay: '+54 11 7612-2855',
  whatsappUrl: 'https://wa.me/5491176122855',
  menuUrl: 'https://menu-albapool.vercel.app/#carta',
  mapsUrl:
    'https://www.google.com/maps/place/ALBA+POOL/@-34.6042177,-58.4147703,17z/data=!3m1!4b1!4m6!3m5!1s0x95bccb0030d4aed9:0x3e0b0f631405eb4e!8m2!3d-34.6042177!4d-58.4121954!16s%2Fg%2F11zcnwl1sb',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=-34.6042177,-58.4121954&z=17&output=embed',
  rating: '5.0',
  reviewCount: 28,
} as const;

export interface EditorialSlide {
  id: string;
  code: string;
  title: string;
  spec: string;
  description: string;
  image: string;
  alt: string;
  ledColor: 'cyan' | 'green' | 'red' | 'blue';
}

export const SALON_SLIDES: EditorialSlide[] = [
  {
    id: 'slide-01',
    code: 'SPEC // 01',
    title: 'Mesas Starway calibradas de precisión',
    spec: 'PAÑO AZUL ELÉCTRICO · NIVELACIÓN MILIMÉTRICA',
    description:
      'Mesas Starway con paños rápidos mantenidos a diario para garantizar rodamiento limpio y respuesta uniforme en cada banda.',
    image: '/images/lugar2.jpg',
    alt: 'Mesas Starway con paño azul bajo marcos LED azules y magenta en Alba Pool',
    ledColor: 'blue',
  },
  {
    id: 'slide-02',
    code: 'SPEC // 02',
    title: 'Bolas de torneo y tiza en cada mesa',
    spec: 'EQUIPAMIENTO COMPLETO · TACOS NUEVOS',
    description:
      'Juegos de bolas pulidos, tacos nuevos con suelas en óptimo estado y paños impecables para jugar en serio toda la noche.',
    image: '/images/bolas2.jpg',
    alt: 'Bolas de pool sobre paño azul bajo iluminación LED verde en Alba Pool',
    ledColor: 'green',
  },
  {
    id: 'slide-03',
    code: 'SPEC // 03',
    title: 'Iluminación cenital LED sin sombras',
    spec: 'MARCOS HEXAGONALES · ÓPTICA DEDICADA',
    description:
      'Plafones cenitales rodeados por marcos LED perimetrales que iluminan toda la superficie de juego sin encandilar.',
    image: '/images/mesas2.jpg',
    alt: 'Luminarias cenitales y marcos LED azules sobre mesas Starway en Alba Pool',
    ledColor: 'cyan',
  },
  {
    id: 'slide-04',
    code: 'SPEC // 04',
    title: 'Zona Lounge, sillones y neón lineal',
    spec: 'DESCANSO ENTRE PARTIDAS · BARRA INTEGRADA',
    description:
      'Boxes con sillones de cuero, mesas de mármol negro e iluminación LED lineal roja y cyan a metros de la barra.',
    image: '/images/mesas.jpg',
    alt: 'Zona lounge con sillones, mesas de mármol y tubos LED en Alba Pool',
    ledColor: 'red',
  },
  {
    id: 'slide-05',
    code: 'SPEC // 05',
    title: 'Salón amplio, carambola y barra activa',
    spec: 'ABIERTO TODOS LOS DÍAS · 14:00 A 08:00 HS',
    description:
      'Espacio generoso entre mesas, sector de snooker/carambola verde y heladeras iluminadas activas hasta las 8 de la mañana.',
    image: '/images/mesapool.jpg',
    alt: 'Vista general del salón de Alba Pool con mesas azules, mesa verde y barra al fondo',
    ledColor: 'cyan',
  },
  {
    id: 'slide-06',
    code: 'SPEC // 06',
    title: 'Limpieza y orden sobresaliente',
    spec: 'MANTENIMIENTO CONTINUO · ABASTO, CABA',
    description:
      'Salón y baños impecables desde la apertura a las 14:00 hasta el cierre de la madrugada en Av. Corrientes 3328.',
    image: '/images/lugar.jpg',
    alt: 'Perspectiva de las mesas Starway y boxes laterales en Alba Pool',
    ledColor: 'blue',
  },
];

export interface FeaturedBarItem {
  id: string;
  category: string;
  name: string;
  description: string;
  price?: number;
  image: string;
}

export const FEATURED_BAR_ITEMS: FeaturedBarItem[] = [
  {
    id: 'feat-lounge',
    category: 'LOUNGE',
    name: 'Zona Lounge & Sillones',
    description: 'Boxes con sillones de cuero, mesas de mármol e iluminación LED lineal.',
    image: '/images/mesas.jpg',
  },
  {
    id: 'feat-salon',
    category: 'SALÓN',
    name: 'Salón Principal & Barra',
    description: 'Mesas azules, sector de carambola y barra activa hasta las 08:00 hs.',
    image: '/images/mesapool.jpg',
  },
  {
    id: 'feat-torneo',
    category: 'EQUIPAMIENTO',
    name: 'Bolas & Paños de Torneo',
    description: 'Juegos de bolas pulidos y paños rápidos mantenidos a diario.',
    image: '/images/bolas.jpg',
  },
  {
    id: 'feat-starway',
    category: 'MESAS',
    name: 'Mesas Starway Calibradas',
    description: 'Espacio generoso entre mesas para jugar cómodo toda la noche.',
    image: '/images/lugar.jpg',
  },
  {
    id: 'feat-iluminacion',
    category: 'ILUMINACIÓN',
    name: 'Óptica LED Sin Sombras',
    description: 'Marcos LED perimetrales que iluminan de forma uniforme cada jugada.',
    image: '/images/bolas2.jpg',
  },
];

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  tag?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  code: string;
  subtitle: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'tragos',
    label: 'Tragos con Alcohol',
    code: '01 / BARRA',
    subtitle: 'Clásicos directos de barra servidos al momento.',
    items: [
      {
        id: 'fernet',
        name: 'Fernet con Coca',
        description: 'Vaso de fernet con 1 lata de Coca Cola.',
        price: 11000,
        tag: 'Clásico',
      },
      {
        id: 'aperol',
        name: 'Aperol',
        description: 'Aperol, espumante y soda.',
        price: 10000,
      },
      {
        id: 'campari',
        name: 'Campari',
        description: 'Campari con jugo de naranja.',
        price: 10000,
      },
      {
        id: 'gin-tonic',
        name: 'Gin Tonic',
        description: 'Vaso de gin con agua tónica.',
        price: 10000,
      },
      {
        id: 'smirnoff-speed',
        name: 'Smirnoff con Speed',
        description: 'Vaso de vodka con 1 lata de Speed.',
        price: 10000,
      },
      {
        id: 'cuba-libre',
        name: 'Cuba Libre',
        description: 'Ron, cola y limón.',
        price: 10000,
      },
    ],
  },
  {
    id: 'cervezas',
    label: 'Cervezas, Soju & Whisky',
    code: '02 / ALCOHOL',
    subtitle: 'Latas, porrones, soju coreano y medidas de whisky.',
    items: [
      { id: 'corona', name: 'Corona Porrón', price: 7500 },
      { id: 'heineken', name: 'Heineken Lata', price: 7000 },
      { id: 'stella', name: 'Stella Artois Lata', price: 7000 },
      { id: 'miller', name: 'Miller Lata', price: 7000 },
      {
        id: 'andes',
        name: 'Andes Origen Lata',
        description: 'IPA, Negra, Roja o Rubia.',
        price: 6500,
      },
      { id: 'brahma', name: 'Brahma Lata', price: 6000 },
      {
        id: 'jinro',
        name: 'Jinro Soju',
        description: 'Chamisul, Durazno, Limón o Pomelo.',
        price: 9000,
        tag: 'Destacado',
      },
      {
        id: 'soju-sabores',
        name: 'Soju Durazno / Maracuyá',
        price: 9000,
      },
      { id: 'black-label', name: 'Black Label (Medida)', price: 12000 },
      { id: 'red-label', name: 'Red Label (Medida)', price: 9000 },
      {
        id: 'chandon-speed',
        name: 'Chandon Extra Brut + 2 Speed',
        description: 'Un Chandon Extra Brut con 2 latas de Speed.',
        price: 48000,
      },
    ],
  },
  {
    id: 'comidas',
    label: 'Comidas & Minutas',
    code: '03 / COCINA',
    subtitle: 'Platos al plato, hamburguesas y minutas calientes.',
    items: [
      {
        id: 'churrasco',
        name: 'Churrasco al plato con guarnición',
        description: 'Churrasco con papas o ensalada.',
        price: 20000,
      },
      {
        id: 'hamburguesa',
        name: 'Hamburguesa con papas',
        description: 'Hamburguesa doble con jamón y queso, con papas.',
        price: 15000,
        tag: 'Recomendado',
      },
      {
        id: 'milanesa',
        name: 'Milanesa al plato con guarnición',
        description: 'Milanesa de carne o pollo con papas o ensalada.',
        price: 15000,
      },
      { id: 'nuggets', name: 'Nuggets x6 + papas', price: 12000 },
      {
        id: 'ramen',
        name: 'Ramen',
        description: 'Consultá los sabores. Sale con salchicha y huevo.',
        price: 8000,
      },
      {
        id: 'pancho',
        name: 'Pancho x2',
        description: '2 panchos chicos con aderezo a elección.',
        price: 4000,
      },
    ],
  },
  {
    id: 'bebidas',
    label: 'Sin Alcohol, Café & Snacks',
    code: '04 / EXTRAS',
    subtitle: 'Energizantes, gaseosas, té chino, cafetería y snacks.',
    items: [
      { id: 'red-bull', name: 'Red Bull', price: 8000 },
      {
        id: 'monster',
        name: 'Monster Energy',
        description: 'Green, Blanco, Ananá, Durazno, Strawberry o Watermelon.',
        price: 6500,
      },
      { id: 'coca-600', name: 'Coca Cola 600 ml', price: 5500 },
      { id: 'pepsi', name: 'Pepsi / Coca Cola Lata', price: 4500 },
      { id: 'speed', name: 'Speed', price: 5000 },
      {
        id: 'te-chino',
        name: 'Té Chino Frío',
        description: 'Naranja, Jazmín verde o Rojo miel jazmín.',
        price: 5000,
      },
      { id: 'agua', name: 'Agua 500 ml (con o sin gas)', price: 3000 },
      { id: 'cafe-doble', name: 'Café Doble / Café con leche', price: 4500 },
      { id: 'cafe-jarrito', name: 'Café en jarrito', price: 3000 },
      {
        id: 'papas-lays',
        name: "Papas Lay's",
        description: 'Consultá los sabores disponibles.',
        price: 6000,
      },
      { id: 'mani-japones', name: 'Maní Japonés', price: 2000 },
    ],
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  topic: string;
  quote: string;
  rating: number;
  date: string;
  platform: string;
}

export interface RatingHighlight {
  id: string;
  label: string;
  rating: string;
  detail: string;
}

export const RATING_HIGHLIGHTS: RatingHighlight[] = [
  {
    id: 'google',
    label: 'Google Maps',
    rating: '5.0',
    detail: '28 opiniones verificadas',
  },
  {
    id: 'mesas',
    label: 'Mesas Starway',
    rating: '5.0',
    detail: 'Paños rápidos y nivelación',
  },
  {
    id: 'limpieza',
    label: 'Limpieza & Salón',
    rating: '5.0',
    detail: 'Salón y baños impecables',
  },
  {
    id: 'barra',
    label: 'Barra & Trasnoche',
    rating: '5.0',
    detail: 'Abierto de 14:00 a 08:00 hs',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Matías R.',
    topic: 'MESAS Y PAÑOS',
    rating: 5,
    date: 'Hace 2 semanas',
    platform: 'Google Maps',
    quote:
      'Las mesas están impecables y perfectamente niveladas. Se nota que cuidan los paños y los tacos son nuevos, algo difícil de encontrar en Buenos Aires.',
  },
  {
    id: 'rev-2',
    author: 'Camila G.',
    topic: 'LIMPIEZA Y BARRA',
    rating: 5,
    date: 'Hace 3 semanas',
    platform: 'Google Maps',
    quote:
      'Limpieza 10 puntos tanto en el salón como en los baños. La barra tiene de todo, los tragos salen rápido y el horario hasta las 8 AM es clave.',
  },
  {
    id: 'rev-3',
    author: 'Lucas F.',
    topic: 'ATENCIÓN Y AMBIENTE',
    rating: 5,
    date: 'Hace 1 mes',
    platform: 'Google Maps',
    quote:
      'El mejor salón de pool de la zona. Vas directo por orden de llegada, la atención es excelente y el ambiente súper cómodo para jugar tranquilo.',
  },
  {
    id: 'rev-4',
    author: 'Tomás V.',
    topic: 'EQUIPAMIENTO',
    rating: 5,
    date: 'Hace 1 mes',
    platform: 'Google Maps',
    quote:
      'Tacos nuevos, bolas limpias y buena distancia entre mesas para tirar cómodo sin chocarte con nadie. Vale totalmente la pena.',
  },
  {
    id: 'rev-5',
    author: 'Sofía M.',
    topic: 'ILUMINACIÓN Y LOUNGE',
    rating: 5,
    date: 'Hace 2 meses',
    platform: 'Google Maps',
    quote:
      'La iluminación LED sobre las mesas es increíble, cero sombras al apuntar. Los sillones y la música acompañan perfecto para pasar la noche.',
  },
  {
    id: 'rev-6',
    author: 'Julián P.',
    topic: 'TRASNOCHE ABASTO',
    rating: 5,
    date: 'Hace 2 meses',
    platform: 'Google Maps',
    quote:
      'Fuimos a las 3 de la mañana y estaba impecable. Pedimos hamburguesas y fernet mientras jugábamos, todo de diez y a buen precio.',
  },
];
