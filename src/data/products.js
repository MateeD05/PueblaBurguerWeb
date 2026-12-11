// Catálogo. Precios en ARS (enteros).
// Las fotos son de stock (Unsplash): reemplazalas por fotos propias en /public/img
// y cambiá `image` por '/img/nombre.jpg'.

const unsplash = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`

export const CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'papas', label: 'Papas & Entradas' },
  { id: 'bebidas', label: 'Bebidas & Birras' },
]

export const PRODUCTS = [
  {
    id: 'puebla',
    name: 'Puebla',
    category: 'burgers',
    price: 11500,
    description: 'La de la casa. Doble smash, salsa barbacoa, panceta crocante y cebolla caramelizada.',
    tags: ['BARBACOA', 'PANCETA', 'CEBOLLA CARAMELIZADA'],
    image: unsplash('photo-1568901346375-23c9450c58cd'),
    badge: 'De la casa',
  },
  {
    id: 'gran-harry',
    name: 'La Gran Harry',
    category: 'burgers',
    price: 11800,
    description: 'Doble cheddar fundido, panceta, cebolla crispy y alioli casero. La que todos piden.',
    tags: ['CEBOLLA CRISPY', 'ALIOLI', 'DOBLE CHEDDAR'],
    image: unsplash('photo-1553979459-d2229ba7433b'),
    badge: 'La más pedida',
  },
  {
    id: 'bacon-cheese',
    name: 'Bacon Cheeseburger',
    category: 'burgers',
    price: 10800,
    description: 'Clásica y contundente: doble carne, doble cheddar y mucha panceta.',
    tags: ['PANCETA', 'DOBLE CHEDDAR'],
    image: unsplash('photo-1594212699903-ec8a3eca50f5'),
  },
  {
    id: 'la-fresca',
    name: 'La Fresca',
    category: 'burgers',
    price: 10900,
    description: 'Pepinillos, salsa mil islas y cebolla morada para cortar con lo pesado.',
    tags: ['PEPINILLOS', 'MIL ISLAS', 'CEBOLLA MORADA'],
    image: unsplash('photo-1550547660-d9450f859349'),
  },
  {
    id: 'cheese',
    name: 'Cheese Burger',
    category: 'burgers',
    price: 9500,
    description: 'Sin vueltas: doble carne smash y doble cheddar en pan de papa.',
    tags: ['DOBLE CARNE', 'DOBLE CHEDDAR'],
    image: unsplash('photo-1586190848861-99aa4a171e90'),
  },
  {
    id: 'veggie',
    name: 'Veggie Puebla',
    category: 'burgers',
    price: 9800,
    description: 'Medallón casero de legumbres y vegetales con alioli de la casa.',
    tags: ['MEDALLÓN CASERO', 'ALIOLI'],
    image: unsplash('photo-1525059696034-4967a8e1dca2'),
    badge: 'Veggie',
  },
  {
    id: 'papas-puebla',
    name: 'Papas Puebla',
    category: 'papas',
    price: 6900,
    description: 'Papas bañadas en salsa cheddar, panceta y verdeo. Para compartir (o no).',
    tags: ['SALSA CHEDDAR', 'PANCETA', 'VERDEO'],
    image: unsplash('photo-1585109649139-366815a0d713'),
  },
  {
    id: 'papas-clasicas',
    name: 'Papas Clásicas',
    category: 'papas',
    price: 4800,
    description: 'Papas fritas crocantes con sal. Simples y perfectas.',
    tags: [],
    image: unsplash('photo-1573080496219-bb080dd4f877'),
  },
  {
    id: 'pinta',
    name: 'Pinta Cerveza Artesanal 473ml',
    category: 'bebidas',
    price: 4200,
    description: 'Birra artesanal tirada. Preguntá por las variedades de la semana.',
    tags: [],
    image: unsplash('photo-1608270586620-248524c67de9'),
  },
  {
    id: 'gaseosa',
    name: 'Gaseosa Línea Coca-Cola 500ml',
    category: 'bebidas',
    price: 2800,
    description: 'Coca-Cola, Coca Zero, Sprite o Fanta. Indicá cuál en las notas.',
    tags: [],
    image: unsplash('photo-1622483767028-3f66f32aef97'),
  },
]

export const FEATURED_ID = 'gran-harry'

// Personalización de burgers
export const PATTY_OPTIONS = [
  { id: 'simple', label: 'Simple', delta: -1600 },
  { id: 'doble', label: 'Doble', delta: 0, hint: 'Estándar' },
  { id: 'triple', label: 'Triple', delta: 2200 },
]
export const DEFAULT_PATTY = 'doble'

export const EXTRAS = [
  { id: 'cheddar', label: 'Extra Cheddar', price: 1100 },
  { id: 'panceta', label: 'Extra Panceta', price: 1400 },
  { id: 'crispy', label: 'Cebolla Crispy', price: 900 },
  { id: 'dip', label: 'Dip Alioli / Mil Islas', price: 800 },
]

export const isCustomizable = (product) => product.category === 'burgers'
