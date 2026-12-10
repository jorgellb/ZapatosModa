export type Point = [number, number];
export type Shoe = { name: string; meta: string; pts: Point[]; extra: Point[][] };

/** Coordenadas copiadas de docs/design/mockups/universo-v2.html (viewBox 0 40 600 400). */
export const SHOES: readonly Shoe[] = [
  {
    name: 'Zapatilla',
    meta: 'deportiva · 14 estrellas',
    pts: [[80, 318], [78, 292], [112, 262], [176, 242], [226, 218], [296, 178], [330, 160], [352, 182], [410, 166], [452, 200], [462, 262], [452, 318], [300, 326], [160, 326]],
    extra: [[[84, 300], [458, 292]], [[232, 236], [252, 210]], [[262, 222], [282, 196]], [[292, 206], [312, 182]]],
  },
  {
    name: 'Tacón',
    meta: 'salón · 16 estrellas',
    pts: [[78, 318], [96, 292], [150, 282], [230, 276], [320, 262], [408, 214], [480, 150], [496, 176], [490, 206], [476, 262], [470, 332], [462, 262], [466, 212], [380, 246], [250, 306], [150, 326]],
    extra: [[[236, 282], [480, 158]]],
  },
  {
    name: 'Bota',
    meta: 'chelsea · 14 estrellas',
    pts: [[78, 322], [82, 296], [130, 270], [206, 256], [262, 232], [282, 170], [286, 96], [352, 88], [404, 94], [410, 176], [430, 246], [434, 322], [300, 330], [150, 330]],
    extra: [[[84, 312], [432, 306]], [[318, 106], [338, 226]], [[384, 106], [366, 226]], [[352, 88], [358, 62], [374, 64], [372, 90]]],
  },
];

export function polylinePath(pts: Point[], close: boolean): string {
  const d = `M${pts.map((p) => p.join(',')).join(' L')}`;
  return close ? `${d} Z` : d;
}

/** PRNG mulberry32: misma semilla, mismo cielo (HTML determinista entre compilaciones). */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Dust = { cx: number; cy: number; r: number; t: number; d: number };

export function starDust(count: number, seed: number): Dust[] {
  const rnd = mulberry32(seed);
  const between = (a: number, b: number, digits: number) => Number((a + rnd() * (b - a)).toFixed(digits));
  return Array.from({ length: count }, () => ({
    cx: between(0, 600, 1),
    cy: between(40, 440, 1),
    r: between(0.5, 1.7, 2),
    t: between(2.5, 6, 2),
    d: between(0, 6, 2),
  }));
}
