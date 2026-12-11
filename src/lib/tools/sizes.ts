/**
 * Conversión orientativa de tallas de calzado (spec 6.3 y 6.4).
 * - EU (punto de París): longitud de horma = EU × 2/3 cm.
 * - Pie = horma − 1,5 cm de holgura.
 * - UK (barleycorn): adulto = 3 × horma(pulgadas) − 25; niño = 3 × horma(pulgadas) − 12 (tras la 13,5 de niño, la 1 de adulto).
 * - US: hombre = UK + 1; mujer = UK + 2; niño ≈ UK niño + 0,5 (C), y en adulto "Y" (youth).
 * Cada marca puede variar media talla o más: la tabla es genérica.
 */
export type SizeGroup = 'hombre' | 'mujer' | 'infantil';
export type SizeSystem = 'cm' | 'eu' | 'uk' | 'us';
export type Sizes = { eu: number; uk: string; us: string; footCm: number };

export const SIZE_GROUPS: readonly { id: SizeGroup; label: string }[] = [
  { id: 'mujer', label: 'Mujer' },
  { id: 'hombre', label: 'Hombre' },
  { id: 'infantil', label: 'Infantil' },
];

/** Sistemas que admite cada grupo como entrada (en niños, UK y US tienen dos escalas ambiguas). */
export const INPUT_SYSTEMS: Record<SizeGroup, readonly SizeSystem[]> = {
  hombre: ['cm', 'eu', 'uk', 'us'],
  mujer: ['cm', 'eu', 'uk', 'us'],
  infantil: ['cm', 'eu'],
};

const TABLE_RANGE: Record<SizeGroup, [number, number]> = { hombre: [38, 48], mujer: [35, 43], infantil: [17, 35] };
const EU_LIMITS: [number, number] = [15, 52];
const ALLOWANCE_CM = 1.5;
const CM_PER_INCH = 2.54;

const roundHalf = (x: number): number => Math.round(x * 2) / 2;
const round1 = (x: number): number => Math.round(x * 10) / 10;

export const formatSize = (x: number): string => String(x).replace('.', ',');

function sizesFromEu(eu: number, group: SizeGroup): Sizes {
  const lastCm = (eu * 2) / 3;
  const lastIn = lastCm / CM_PER_INCH;
  const footCm = round1(lastCm - ALLOWANCE_CM);
  if (group === 'infantil') {
    const ukKid = roundHalf(3 * lastIn - 12);
    const usKid = roundHalf(3 * lastIn - 12 + 0.5);
    const uk = ukKid >= 14 ? `${formatSize(ukKid - 13)} (adulto)` : formatSize(ukKid);
    const us = usKid >= 14 ? `${formatSize(usKid - 13)}Y` : `${formatSize(usKid)}C`;
    return { eu, uk, us, footCm };
  }
  const uk = roundHalf(3 * lastIn - 25);
  const us = uk + (group === 'hombre' ? 1 : 2);
  return { eu, uk: formatSize(uk), us: formatSize(us), footCm };
}

function euFrom(system: SizeSystem, value: number, group: SizeGroup): number | null {
  switch (system) {
    case 'eu':
      return roundHalf(value);
    case 'cm':
      return roundHalf((value + ALLOWANCE_CM) * 1.5);
    case 'uk':
    case 'us': {
      if (group === 'infantil') return null;
      const uk = system === 'uk' ? value : value - (group === 'hombre' ? 1 : 2);
      const lastCm = ((uk + 25) / 3) * CM_PER_INCH;
      return roundHalf(lastCm * 1.5);
    }
  }
}

/** Convierte una medida o talla en las demás. Devuelve null si el valor no corresponde a un pie real. */
export function sizesFrom(system: SizeSystem, value: number, group: SizeGroup): Sizes | null {
  if (!Number.isFinite(value)) return null;
  const eu = euFrom(system, value, group);
  if (eu === null || eu < EU_LIMITS[0] || eu > EU_LIMITS[1]) return null;
  return sizesFromEu(eu, group);
}

/** Tabla de tallas EU enteras para un grupo (la misma fuente que el conversor). */
export function sizeTable(group: SizeGroup): Sizes[] {
  const [from, to] = TABLE_RANGE[group];
  return Array.from({ length: to - from + 1 }, (_, i) => sizesFromEu(from + i, group));
}
