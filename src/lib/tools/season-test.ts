import type { SeasonId } from './color';

/** Test de estación (colorimetría personal): 5 preguntas → temperatura (cálida/fría) e intensidad (clara/profunda). */
export type Option = { id: string; label: string; warm: number; deep: number };
export type Question = { id: string; title: string; hint?: string; options: Option[] };

export const SEASON_QUESTIONS: readonly Question[] = [
  {
    id: 'venas',
    title: '¿De qué color ves las venas de tu muñeca con luz natural?',
    options: [
      { id: 'verdes', label: 'Verdosas', warm: 1, deep: 0 },
      { id: 'azules', label: 'Azuladas o moradas', warm: -1, deep: 0 },
      { id: 'mezcla', label: 'Una mezcla, no lo tengo claro', warm: 0, deep: 0 },
    ],
  },
  {
    id: 'joyas',
    title: '¿Qué joyas te favorecen más?',
    options: [
      { id: 'oro', label: 'Oro', warm: 1, deep: 0 },
      { id: 'plata', label: 'Plata', warm: -1, deep: 0 },
      { id: 'ambas', label: 'Las dos por igual', warm: 0, deep: 0 },
    ],
  },
  {
    id: 'blanco',
    title: 'Junto a tu cara, ¿qué blanco te sienta mejor?',
    hint: 'Ponte una camiseta o una hoja de cada tono delante de un espejo, sin maquillaje.',
    options: [
      { id: 'marfil', label: 'Marfil o crudo', warm: 1, deep: 0 },
      { id: 'optico', label: 'Blanco óptico', warm: -1, deep: 0 },
    ],
  },
  {
    id: 'contraste',
    title: '¿Cuánto contraste hay entre tu piel, tu pelo y tus ojos?',
    options: [
      { id: 'alto', label: 'Mucho: pelo oscuro con piel clara, u ojos muy intensos', warm: 0, deep: 1 },
      { id: 'medio', label: 'Medio', warm: 0, deep: 0 },
      { id: 'bajo', label: 'Poco: tonos suaves y parecidos entre sí', warm: 0, deep: -1 },
    ],
  },
  {
    id: 'pelo',
    title: '¿Cuál es tu color de pelo natural?',
    options: [
      { id: 'rubio-dorado', label: 'Rubio dorado o pelirrojo claro', warm: 1, deep: -1 },
      { id: 'rubio-ceniza', label: 'Rubio ceniza o castaño claro sin reflejos', warm: -1, deep: -1 },
      { id: 'castano-calido', label: 'Castaño cálido, cobrizo o pelirrojo oscuro', warm: 1, deep: 1 },
      { id: 'oscuro', label: 'Castaño muy oscuro o negro', warm: 0, deep: 1 },
    ],
  },
];

export type SeasonResult = { season: SeasonId; warm: boolean; deep: boolean };

const SEASON_BY: Record<'warm' | 'cool', Record<'deep' | 'light', SeasonId>> = {
  warm: { light: 'primavera', deep: 'otono' },
  cool: { light: 'verano', deep: 'invierno' },
};

/** Devuelve la estación, o null si falta alguna respuesta. */
export function scoreSeason(answers: Record<string, string>): SeasonResult | null {
  const chosen = SEASON_QUESTIONS.map((q) => q.options.find((o) => o.id === answers[q.id]));
  if (chosen.some((o) => !o)) return null;
  const options = chosen as Option[];
  const warmScore = options.reduce((s, o) => s + o.warm, 0);
  const deepScore = options.reduce((s, o) => s + o.deep, 0);
  // Empate de temperatura: decide el blanco junto a la cara (la única pregunta sin respuesta neutra).
  const tieBreak = options[SEASON_QUESTIONS.findIndex((q) => q.id === 'blanco')].warm;
  const warm = warmScore !== 0 ? warmScore > 0 : tieBreak > 0;
  const deep = deepScore > 0;
  return { season: SEASON_BY[warm ? 'warm' : 'cool'][deep ? 'deep' : 'light'], warm, deep };
}
