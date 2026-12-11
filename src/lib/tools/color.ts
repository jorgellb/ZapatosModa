/** Rueda de color de la prenda → 3 tonos de zapato, y paletas de calzado por estación (spec 6.3 y 6.4). */

const NAMES = ['rojo', 'naranja', 'mostaza', 'lima', 'verde', 'esmeralda', 'turquesa', 'azul cielo', 'azul', 'violeta', 'magenta', 'frambuesa'] as const;

export type Hue = { name: string; hue: number; hex: string };

export function hslToHex(h: number, s: number, l: number): string {
  const sat = s / 100;
  const lig = l / 100;
  const a = sat * Math.min(lig, 1 - lig);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = lig - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(c * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

export const WHEEL: readonly Hue[] = NAMES.map((name, i) => ({ name, hue: i * 30, hex: hslToHex(i * 30, 70, 58) }));

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Tonos cálidos: de rojo a lima, más magenta y frambuesa. */
export const isWarm = (index: number): boolean => {
  const hue = WHEEL[index].hue;
  return hue <= 90 || hue >= 300;
};

export type ShoePickKind = 'complementario' | 'analogo' | 'neutro';
export type ShoePick = { kind: ShoePickKind; label: string; name: string; hex: string; why: string };

const NEUTRALS = {
  warm: { name: 'Camel', hex: '#c19a6b' },
  cool: { name: 'Gris perla', hex: '#9aa3b5' },
};

export function shoePicks(index: number): ShoePick[] {
  const comp = (index + 6) % 12;
  const ana = (index + 1) % 12;
  const neutral = isWarm(index) ? NEUTRALS.warm : NEUTRALS.cool;
  return [
    {
      kind: 'complementario',
      label: 'Complementario',
      name: capitalize(WHEEL[comp].name),
      hex: hslToHex(WHEEL[comp].hue, 58, 52),
      why: 'Contraste con carácter: el zapato es el protagonista.',
    },
    {
      kind: 'analogo',
      label: 'Análogo',
      name: capitalize(WHEEL[ana].name),
      hex: hslToHex(WHEEL[ana].hue, 55, 56),
      why: 'Armonía suave, de la misma familia de color.',
    },
    {
      kind: 'neutro',
      label: 'Neutro',
      name: neutral.name,
      hex: neutral.hex,
      why: 'Nunca falla: deja que tu prenda brille.',
    },
  ];
}

export type SeasonId = 'primavera' | 'verano' | 'otono' | 'invierno';
export type Season = {
  name: string;
  traits: string;
  swatches: { name: string; hex: string }[];
  avoid: string;
  basics: string;
};

export const SEASONS: Record<SeasonId, Season> = {
  primavera: {
    name: 'Primavera',
    traits: 'Cálida y clara',
    swatches: [
      { name: 'Camel claro', hex: '#D2A679' },
      { name: 'Coñac claro', hex: '#B8733D' },
      { name: 'Nude cálido', hex: '#E3B58F' },
      { name: 'Marfil', hex: '#F3E9D2' },
      { name: 'Coral', hex: '#F08A6C' },
      { name: 'Dorado', hex: '#D4AF37' },
    ],
    avoid: 'Negro puro y grises fríos: apagan tu luz.',
    basics: 'Unas zapatillas marfil, unos mocasines coñac claro y unas sandalias nude cálido.',
  },
  verano: {
    name: 'Verano',
    traits: 'Fría y suave',
    swatches: [
      { name: 'Gris perla', hex: '#B9BEC7' },
      { name: 'Taupe rosado', hex: '#A89290' },
      { name: 'Azul empolvado', hex: '#9DB4CF' },
      { name: 'Malva', hex: '#B59AB8' },
      { name: 'Burdeos suave', hex: '#8E4A5B' },
      { name: 'Plata', hex: '#C9CCD2' },
    ],
    avoid: 'Naranja y camel amarillento: endurecen tus rasgos.',
    basics: 'Unos botines taupe, unas bailarinas gris perla y unas zapatillas blanco roto.',
  },
  otono: {
    name: 'Otoño',
    traits: 'Cálida y profunda',
    swatches: [
      { name: 'Coñac', hex: '#9A4E1C' },
      { name: 'Chocolate', hex: '#5A3522' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Verde oliva', hex: '#6B6B2E' },
      { name: 'Mostaza', hex: '#C9A227' },
      { name: 'Bronce', hex: '#A46628' },
    ],
    avoid: 'Gris frío y negro muy duro: mejor marrón oscuro.',
    basics: 'Unas botas coñac, unos mocasines chocolate y unas zapatillas camel o crudo.',
  },
  invierno: {
    name: 'Invierno',
    traits: 'Fría e intensa',
    swatches: [
      { name: 'Negro', hex: '#111111' },
      { name: 'Blanco óptico', hex: '#FFFFFF' },
      { name: 'Azul marino', hex: '#1F2A5A' },
      { name: 'Frambuesa', hex: '#C2185B' },
      { name: 'Gris carbón', hex: '#36393F' },
      { name: 'Plata', hex: '#C0C4CC' },
    ],
    avoid: 'Camel amarillento y naranja: te restan contraste.',
    basics: 'Unos botines negros, unas zapatillas blanco óptico y unos salones azul marino o charol.',
  },
};

export const SEASON_IDS = Object.keys(SEASONS) as SeasonId[];
