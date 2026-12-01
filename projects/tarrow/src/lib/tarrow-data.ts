export const MODEL_SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103836_0757222f-18b8-4b37-a307-4c9e9aa92f0b.png&w=3504&q=85';

export const PACKSHOT_SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103837_02085cf8-5983-4df4-b754-7ed73f211852.png&w=2000&q=85';

export const STUDIO_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_103836_d2b0109f-45f7-4474-b910-f7523683299e.png&w=1920&q=85';

export const MODEL_SHEET_WIDTH = 3504;
export const MODEL_SHEET_HEIGHT = 2336;
export const REF_CROP_HEIGHT = 1064;

export const PACKSHOT_SPACE_WIDTH = 3200;
export const PACKSHOT_SPACE_HEIGHT = 2560;

export interface RectBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ProductDef {
  name: string;
  description: string;
  price: number;
  box: RectBox;
}

export interface LookDef {
  index: number;
  name: string;
  crop: RectBox;
  pieces: string[];
  shadowCenter: number;
  shadowWidth: number;
  cutouts: Array<Array<[number, number]>>;
}

export const PRODUCTS_BY_NAME: Record<string, ProductDef> = {
  'Harbour Duck Jacket': {
    name: 'Harbour Duck Jacket',
    description: 'Dense cotton duck, built to last.',
    price: 165,
    box: { x: 56, y: 100, w: 536, h: 488 },
  },
  'Double-Knee Pant': {
    name: 'Double-Knee Pant',
    description: 'Reinforced knees, roomy straight leg.',
    price: 128,
    box: { x: 776, y: 68, w: 312, h: 556 },
  },
  'Heavy Crew Tee': {
    name: 'Heavy Crew Tee',
    description: 'Thick ecru jersey with a tight collar.',
    price: 48,
    box: { x: 1324, y: 108, w: 512, h: 484 },
  },
  'Foreman Lace Boot': {
    name: 'Foreman Lace Boot',
    description: 'Full-grain leather on a welted sole.',
    price: 240,
    box: { x: 2028, y: 212, w: 396, h: 352 },
  },
  'Kiln Chore Jacket': {
    name: 'Kiln Chore Jacket',
    description: 'Brick canvas with three patch pockets.',
    price: 172,
    box: { x: 2608, y: 96, w: 532, h: 492 },
  },
  'Plaster Canvas Pant': {
    name: 'Plaster Canvas Pant',
    description: 'Undyed canvas, cut wide and straight.',
    price: 118,
    box: { x: 164, y: 700, w: 320, h: 580 },
  },
  'Kiln Watch Cap': {
    name: 'Kiln Watch Cap',
    description: 'Ribbed merino with a deep turn-up.',
    price: 42,
    box: { x: 744, y: 796, w: 384, h: 360 },
  },
  'Quarry Overshirt': {
    name: 'Quarry Overshirt',
    description: 'Washed sand twill, worn open or shut.',
    price: 154,
    box: { x: 1324, y: 712, w: 520, h: 516 },
  },
  'Yard Work Pant': {
    name: 'Yard Work Pant',
    description: 'Navy twill with a hammer-ready seat.',
    price: 112,
    box: { x: 2072, y: 708, w: 324, h: 572 },
  },
  'Dock Watch Cap': {
    name: 'Dock Watch Cap',
    description: 'Close-knit wool for early starts.',
    price: 42,
    box: { x: 2672, y: 796, w: 384, h: 360 },
  },
  'Night Shift Tee': {
    name: 'Night Shift Tee',
    description: 'Midnight jersey, soft from day one.',
    price: 48,
    box: { x: 80, y: 1384, w: 492, h: 472 },
  },
  'Rigger Bib Overall': {
    name: 'Rigger Bib Overall',
    description: 'Navy duck with brass side buttons.',
    price: 186,
    box: { x: 804, y: 1284, w: 264, h: 636 },
  },
  'Long Shift Crew': {
    name: 'Long Shift Crew',
    description: 'Long-sleeve jersey with ribbed cuffs.',
    price: 64,
    box: { x: 1340, y: 1364, w: 476, h: 496 },
  },
  'Plaster Zip Jacket': {
    name: 'Plaster Zip Jacket',
    description: 'Light canvas, full zip, two pockets.',
    price: 158,
    box: { x: 1964, y: 1368, w: 540, h: 496 },
  },
  'Timber Crew Tee': {
    name: 'Timber Crew Tee',
    description: 'Earth-brown cotton in a boxy cut.',
    price: 48,
    box: { x: 2628, y: 1380, w: 488, h: 468 },
  },
  'Kiln Tool Tote': {
    name: 'Kiln Tool Tote',
    description: 'Waxed canvas with six outer pockets.',
    price: 78,
    box: { x: 128, y: 1960, w: 380, h: 496 },
  },
  'Brickyard Overshirt': {
    name: 'Brickyard Overshirt',
    description: 'Brushed cotton, heavy as a jacket.',
    price: 138,
    box: { x: 684, y: 1964, w: 504, h: 508 },
  },
  'Gravel Crew Tee': {
    name: 'Gravel Crew Tee',
    description: 'Sand jersey that hides the dust.',
    price: 48,
    box: { x: 1336, y: 1984, w: 488, h: 460 },
  },
  'Siteline Cap': {
    name: 'Siteline Cap',
    description: 'Six-panel twill with a curved brim.',
    price: 38,
    box: { x: 2032, y: 2056, w: 400, h: 356 },
  },
  'Carpenter Pant': {
    name: 'Carpenter Pant',
    description: 'Khaki drill with a side tool loop.',
    price: 124,
    box: { x: 2712, y: 1936, w: 300, h: 556 },
  },
};

export const LOOKS: LookDef[] = [
  {
    index: 0,
    name: 'Dock Walker',
    crop: { x: 264, y: 48, w: 588, h: 1064 },
    pieces: [
      'Harbour Duck Jacket',
      'Double-Knee Pant',
      'Heavy Crew Tee',
      'Foreman Lace Boot',
    ],
    shadowCenter: 0.5,
    shadowWidth: 1.2,
    cutouts: [],
  },
  {
    index: 1,
    name: 'Brick Shift',
    crop: { x: 1556, y: 60, w: 372, h: 1048 },
    pieces: ['Kiln Chore Jacket', 'Plaster Canvas Pant', 'Kiln Watch Cap'],
    shadowCenter: 0.49,
    shadowWidth: 1.35,
    cutouts: [
      [
        [1608, 645],
        [1615, 645],
        [1616, 663],
        [1618, 672],
        [1611, 670],
        [1606, 660],
      ],
    ],
  },
  {
    index: 2,
    name: 'Quarry Hand',
    crop: { x: 2696, y: 60, w: 388, h: 1056 },
    pieces: [
      'Quarry Overshirt',
      'Yard Work Pant',
      'Night Shift Tee',
      'Dock Watch Cap',
    ],
    shadowCenter: 0.5,
    shadowWidth: 1.1,
    cutouts: [],
  },
  {
    index: 3,
    name: 'Night Rig',
    crop: { x: 384, y: 1204, w: 336, h: 1052 },
    pieces: ['Rigger Bib Overall', 'Long Shift Crew', 'Foreman Lace Boot'],
    shadowCenter: 0.5,
    shadowWidth: 1.15,
    cutouts: [
      [
        [470, 1480],
        [491, 1469],
        [500, 1469],
        [512, 1491],
        [515, 1520],
        [505, 1526],
        [494, 1514],
        [481, 1499],
      ],
      [
        [489, 1569],
        [500, 1574],
        [512, 1589],
        [508, 1590],
        [499, 1582],
      ],
    ],
  },
  {
    index: 4,
    name: 'Plaster Run',
    crop: { x: 1500, y: 1204, w: 416, h: 1044 },
    pieces: [
      'Plaster Zip Jacket',
      'Timber Crew Tee',
      'Carpenter Pant',
      'Kiln Tool Tote',
    ],
    shadowCenter: 0.55,
    shadowWidth: 1.15,
    cutouts: [],
  },
  {
    index: 5,
    name: 'Kiln Break',
    crop: { x: 2688, y: 1200, w: 388, h: 1044 },
    pieces: ['Brickyard Overshirt', 'Gravel Crew Tee', 'Siteline Cap'],
    shadowCenter: 0.58,
    shadowWidth: 1.2,
    cutouts: [],
  },
];
