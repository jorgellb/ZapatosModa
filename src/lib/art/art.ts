import type { CategoryId } from '../../config/site';

/** Ilustraciones SVG animadas disponibles (una por fichero en src/components/art/). */
export const ART_NAMES = [
  'medir',
  'tallas',
  'pisada',
  'arco',
  'color',
  'estaciones',
  'horma',
  'materiales',
  'cosido',
  'running',
  'pasarela',
  'brujula',
  'caja',
  'latido',
  'huellas',
  'perdido',
] as const;
export type ArtName = (typeof ART_NAMES)[number];

/** Ilustración por defecto de cada sección. */
export const CATEGORY_ART: Record<CategoryId, ArtName> = {
  guias: 'brujula',
  tendencias: 'pasarela',
  'salud-del-pie': 'latido',
  marcas: 'caja',
  running: 'running',
};

/** La ilustración que elige el artículo o, si no elige ninguna, la de su sección. */
export const artFor = (category: CategoryId, art?: ArtName): ArtName => art ?? CATEGORY_ART[category];

/** Fichero del componente de una ilustración en src/components/art/ (p. ej. 'brujula' → 'Brujula.astro'). */
export const artComponentFile = (name: ArtName): string => `${name[0].toUpperCase()}${name.slice(1)}.astro`;
