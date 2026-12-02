export type TinSizeId = '150g' | '300g' | '500g';
export type TinThemeId = 'cobalt' | 'emerald' | 'crimson' | 'espresso';
export type ViewMode = 'tin' | 'closeup';
export type LidMode = 'open' | 'sealed';

export interface TinSizeOption {
  id: TinSizeId;
  label: string;
  price: number;
  cookieCount: number;
  scaleFactor: number;
  servingNote: string;
}

export interface TinTheme {
  id: TinThemeId;
  name: string;
  subtitle: string;
  stage: string;
  deep: string;
  vignette: string;
  glowInner: string;
  glowMid: string;
  ink: string;
  cream: string;
  mark: string;
  tinPaint: string;
  tinPaintDark: string;
  goldTrim: string;
  labelText: string;
}

export interface ScrollPose {
  x: number;
  y: number;
  h: number;
  roll: number;
  pitch: number;
}

export interface CartItem {
  id: string;
  brandName: string;
  subtitle: string;
  size: TinSizeId;
  themeId: TinThemeId;
  themeName: string;
  unitPrice: number;
  quantity: number;
}

export interface CartTotals {
  totalCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  qualifiesForFreeShipping: boolean;
  shippingCost: number;
  grandTotal: number;
}

export interface CheckoutFormInput {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export interface CookieVariety {
  id: 'swirl' | 'pretzel' | 'ridged';
  name: string;
  butterPercent: string;
  texture: string;
  tastingNote: string;
  craftDetail: string;
}

export interface StockistStore {
  id: string;
  name: string;
  city: string;
  region: 'Europe' | 'North America' | 'Asia';
  address: string;
  hours: string;
  tinsAvailable: string;
}

export const FREE_SHIPPING_THRESHOLD = 35;
export const STANDARD_SHIPPING_COST = 5.5;

export const TIN_SIZES: Record<TinSizeId, TinSizeOption> = {
  '150g': {
    id: '150g',
    label: '150g',
    price: 12.99,
    cookieCount: 18,
    scaleFactor: 0.91,
    servingNote: '18 hand-piped cookies · Tasting tin',
  },
  '300g': {
    id: '300g',
    label: '300g',
    price: 18.99,
    cookieCount: 36,
    scaleFactor: 1.0,
    servingNote: '36 hand-piped cookies · Signature tin',
  },
  '500g': {
    id: '500g',
    label: '500g',
    price: 28.99,
    cookieCount: 60,
    scaleFactor: 1.1,
    servingNote: '60 hand-piped cookies · Gathering tin',
  },
};

export const TIN_SIZE_LIST: TinSizeOption[] = [
  TIN_SIZES['150g'],
  TIN_SIZES['300g'],
  TIN_SIZES['500g'],
];

export const TIN_THEMES: Record<TinThemeId, TinTheme> = {
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt Classic',
    subtitle: 'Original Danish heritage enamel',
    stage: '#1F5FE0',
    deep: '#0B2E8A',
    vignette: '#123FA6',
    glowInner: 'rgba(86, 145, 250, 0.95)',
    glowMid: 'rgba(76, 134, 245, 0.55)',
    ink: '#071A4D',
    cream: '#F4EFE4',
    mark: '#1A4FD6',
    tinPaint: '#1B55DB',
    tinPaintDark: '#103596',
    goldTrim: '#E6B84C',
    labelText: '#1A3FA8',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Heritage',
    subtitle: 'Botanical patisserie lacquer',
    stage: '#0F6F57',
    deep: '#073B2E',
    vignette: '#0A5240',
    glowInner: 'rgba(54, 179, 142, 0.88)',
    glowMid: 'rgba(26, 143, 111, 0.52)',
    ink: '#05281F',
    cream: '#F4EFE4',
    mark: '#0E6650',
    tinPaint: '#11755B',
    tinPaintDark: '#094737',
    goldTrim: '#E8BD5A',
    labelText: '#0E5C48',
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson Reserve',
    subtitle: 'Holiday collector edition',
    stage: '#B8213E',
    deep: '#5C0B1C',
    vignette: '#8C152D',
    glowInner: 'rgba(235, 89, 117, 0.85)',
    glowMid: 'rgba(204, 53, 83, 0.5)',
    ink: '#3D0712',
    cream: '#F5EFE6',
    mark: '#A61B36',
    tinPaint: '#C22240',
    tinPaintDark: '#751024',
    goldTrim: '#ECC260',
    labelText: '#9B1932',
  },
  espresso: {
    id: 'espresso',
    name: 'Espresso Gold',
    subtitle: 'Roasted cacao & brushed brass',
    stage: '#382B25',
    deep: '#1A1310',
    vignette: '#261C18',
    glowInner: 'rgba(133, 102, 85, 0.78)',
    glowMid: 'rgba(92, 69, 57, 0.45)',
    ink: '#17100D',
    cream: '#F4EFE4',
    mark: '#3A2B24',
    tinPaint: '#3F2F28',
    tinPaintDark: '#231A15',
    goldTrim: '#EAB94F',
    labelText: '#3A2B24',
  },
};

export const TIN_THEME_LIST: TinTheme[] = [
  TIN_THEMES.cobalt,
  TIN_THEMES.emerald,
  TIN_THEMES.crimson,
  TIN_THEMES.espresso,
];

export const DESKTOP_POSES: readonly ScrollPose[] = [
  { x: 0.5, y: 0.48, h: 0.44, roll: 6, pitch: 18 },
  { x: 0.74, y: 0.58, h: 0.56, roll: 11, pitch: 12 },
  { x: 0.25, y: 0.5, h: 0.47, roll: -5, pitch: -3 },
  { x: 0.72, y: 0.55, h: 0.53, roll: 16, pitch: -14 },
];

export const COMPACT_POSES: readonly ScrollPose[] = [
  { x: 0.56, y: 0.35, h: 0.26, roll: 6, pitch: 18 },
  { x: 0.54, y: 0.74, h: 0.32, roll: 11, pitch: 12 },
  { x: 0.46, y: 0.74, h: 0.29, roll: -5, pitch: -3 },
  { x: 0.54, y: 0.75, h: 0.31, roll: 16, pitch: -14 },
];

export const COOKIE_ASSORTMENT: CookieVariety[] = [
  {
    id: 'swirl',
    name: 'Danish Swirl',
    butterPercent: '32% Cultured Butter',
    texture: 'Crisp fluted rim, tender melt',
    tastingNote: 'Caramelized vanilla bean & browned sweet cream.',
    craftDetail: 'Hand-piped through a 12-star brass nozzle onto cool stone trays.',
  },
  {
    id: 'pretzel',
    name: 'Sugared Pretzel',
    butterPercent: '29% Cultured Butter',
    texture: 'Delicate snap with sparkling crunch',
    tastingNote: 'Toasted dairy finish lifted by pearl cane sugar.',
    craftDetail: 'Folded in small loops and tumbled in coarse Scandinavian sanding sugar.',
  },
  {
    id: 'ridged',
    name: 'Sea Salt Round',
    butterPercent: '34% Cultured Butter',
    texture: 'Rich shortbread crumb',
    tastingNote: 'Deep golden butter balanced with flaky North Sea salt.',
    craftDetail: 'Slow-baked at low heat until the radial ridges turn amber.',
  },
];

export const STOCKIST_STORES: StockistStore[] = [
  {
    id: 'cph-1',
    name: 'Bredgade Bakery & Tasting Room',
    city: 'Copenhagen',
    region: 'Europe',
    address: 'Bredgade 42, 1260 København K',
    hours: 'Daily 08:30 – 19:00',
    tinsAvailable: '150g · 300g · 500g · Custom Embossing',
  },
  {
    id: 'lon-1',
    name: 'Marylebone Provisions',
    city: 'London',
    region: 'Europe',
    address: '68 Chiltern Street, London W1U 6NJ',
    hours: 'Mon–Sat 09:30 – 18:30',
    tinsAvailable: '150g · 300g · 500g',
  },
  {
    id: 'nyc-1',
    name: 'Mercer Confectionery',
    city: 'New York',
    region: 'North America',
    address: '114 Mercer Street, SoHo, NY 10012',
    hours: 'Daily 10:00 – 20:00',
    tinsAvailable: '150g · 300g · 500g · Custom Embossing',
  },
  {
    id: 'sf-1',
    name: 'Hayes Valley Larder',
    city: 'San Francisco',
    region: 'North America',
    address: '458 Octavia Street, San Francisco, CA 94102',
    hours: 'Tue–Sun 10:00 – 18:00',
    tinsAvailable: '150g · 300g',
  },
  {
    id: 'tyo-1',
    name: 'Aoyama Patisserie Counter',
    city: 'Tokyo',
    region: 'Asia',
    address: '5-7-21 Minami-Aoyama, Minato-ku',
    hours: 'Daily 11:00 – 20:00',
    tinsAvailable: '150g · 300g · 500g',
  },
];

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  dt: number
): number {
  const factor = 1 - Math.exp(-lambda * Math.max(0, dt));
  return current + (target - current) * factor;
}

export function clampQuantity(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return clamp(Math.round(qty), 1, 9);
}

export function computeScrollPose(
  scrollY: number,
  sectionTops: readonly number[],
  viewportHeight: number,
  isCompact: boolean,
  viewMode: ViewMode = 'tin'
): { pose: ScrollPose; activeSection: number; heroVisibility: number } {
  const anchors = isCompact ? COMPACT_POSES : DESKTOP_POSES;
  const safeVh = Math.max(viewportHeight, 1);
  const tops =
    sectionTops.length >= 4
      ? sectionTops
      : [0, safeVh, safeVh * 2, safeVh * 3];

  const y = Math.max(0, scrollY);

  let seg = 0;
  for (let i = 0; i < 3; i++) {
    if (y >= tops[i]) {
      seg = i;
    }
  }

  const startTop = tops[seg];
  const endTop = tops[seg + 1];
  const span = Math.max(endTop - startTop, 1);
  const u = clamp((y - startTop) / span, 0, 1);
  const k = easeInOutCubic(clamp((u - 0.04) / 0.68, 0, 1));

  const a = anchors[seg];
  const b = anchors[seg + 1];

  let px = a.x + (b.x - a.x) * k;
  let py = a.y + (b.y - a.y) * k;
  let ph = a.h + (b.h - a.h) * k;
  let proll = a.roll + (b.roll - a.roll) * k;
  let ppitch = a.pitch + (b.pitch - a.pitch) * k;

  // Scroll away smoothly past section 4's top
  if (y > tops[3]) {
    py -= (y - tops[3]) / safeVh;
  }

  // Hero visibility (1 at top, fades to 0 as user enters section 2)
  const heroSpan = Math.max(tops[1] - tops[0], 1);
  const heroVisibility = clamp(1 - (y - tops[0]) / (heroSpan * 0.55), 0, 1);

  // Close-up thumbnail view tilts tin forward and zooms subtly in Hero
  if (viewMode === 'closeup' && heroVisibility > 0.01) {
    ph += 0.08 * heroVisibility;
    ppitch += 20 * heroVisibility;
    py += 0.02 * heroVisibility;
  }

  // Determine nearest active section index (0..3)
  let activeSection = 0;
  let minDistance = Infinity;
  for (let i = 0; i < 4; i++) {
    const dist = Math.abs(y - tops[i]);
    if (dist < minDistance) {
      minDistance = dist;
      activeSection = i;
    }
  }

  return {
    pose: { x: px, y: py, h: ph, roll: proll, pitch: ppitch },
    activeSection,
    heroVisibility,
  };
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function buildCartItemId(
  brandName: string,
  size: TinSizeId,
  themeId: TinThemeId
): string {
  return `${brandName.trim().toLowerCase() || 'butterly'}__${size}__${themeId}`;
}

export function addOrMergeCartItem(
  items: readonly CartItem[],
  incoming: Omit<CartItem, 'id'>
): CartItem[] {
  const id = buildCartItemId(
    incoming.brandName,
    incoming.size,
    incoming.themeId
  );
  const existing = items.find((item) => item.id === id);
  if (existing) {
    return items.map((item) =>
      item.id === id
        ? { ...item, quantity: clampQuantity(item.quantity + incoming.quantity) }
        : item
    );
  }
  return [
    ...items,
    {
      ...incoming,
      id,
      quantity: clampQuantity(incoming.quantity),
    },
  ];
}

export function updateCartItemQuantity(
  items: readonly CartItem[],
  id: string,
  delta: number
): CartItem[] {
  return items
    .map((item) => {
      if (item.id !== id) return item;
      const nextQty = item.quantity + delta;
      if (nextQty <= 0) return null;
      return { ...item, quantity: clampQuantity(nextQty) };
    })
    .filter((item): item is CartItem => item !== null);
}

export function calculateCartTotals(items: readonly CartItem[]): CartTotals {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items
      .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
      .toFixed(2)
  );
  const qualifiesForFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || totalCount === 0;
  const remainingForFreeShipping =
    totalCount === 0
      ? FREE_SHIPPING_THRESHOLD
      : Math.max(0, Number((FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)));
  const shippingCost =
    totalCount === 0 || qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_COST;
  const grandTotal = Number((subtotal + shippingCost).toFixed(2));

  return {
    totalCount,
    subtotal,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping,
    qualifiesForFreeShipping: totalCount > 0 && qualifiesForFreeShipping,
    shippingCost,
    grandTotal,
  };
}

export function validateCheckoutForm(
  form: CheckoutFormInput
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (form.address.trim().length < 5) {
    errors.address = 'Please enter a street delivery address.';
  }

  if (form.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (form.postalCode.trim().length < 3) {
    errors.postalCode = 'Please enter a valid postal code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
