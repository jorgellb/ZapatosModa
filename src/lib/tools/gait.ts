/** Test de pisada orientativo (spec 6.4): no sustituye a un estudio biomecánico ni a un podólogo. */
export type GaitType = 'neutra' | 'pronadora' | 'supinadora';
type Points = Partial<Record<GaitType, number>>;
export type GaitOption = { id: string; label: string; points: Points; pain?: boolean };
export type GaitQuestion = { id: string; title: string; hint?: string; options: GaitOption[] };

export const GAIT_QUESTIONS: readonly GaitQuestion[] = [
  {
    id: 'desgaste',
    title: 'Mira la suela de unas zapatillas que uses mucho. ¿Dónde está más gastada?',
    options: [
      { id: 'interior', label: 'En el borde interior, sobre todo bajo el dedo gordo y el talón por dentro', points: { pronadora: 2 } },
      { id: 'centro', label: 'Bastante repartido: talón algo por fuera y el centro del antepié', points: { neutra: 2 } },
      { id: 'exterior', label: 'En el borde exterior, a lo largo de todo el lateral', points: { supinadora: 2 } },
      { id: 'nose', label: 'No lo sé o no tengo unas usadas', points: {} },
    ],
  },
  {
    id: 'huella',
    title: 'Mójate el pie y písalo sobre un cartón o papel oscuro. ¿Cómo es la huella?',
    options: [
      { id: 'plana', label: 'Se ve casi toda la planta: el arco apenas se marca', points: { pronadora: 2 } },
      { id: 'media', label: 'Talón y antepié unidos por una franja de anchura media', points: { neutra: 2 } },
      { id: 'cava', label: 'Solo talón y antepié, unidos por una línea fina o sin unir', points: { supinadora: 2 } },
      { id: 'nose', label: 'No lo he probado', points: {} },
    ],
  },
  {
    id: 'talon',
    title: 'Pon esas zapatillas sobre una mesa y míralas desde atrás. ¿Cómo está el talón?',
    options: [
      { id: 'dentro', label: 'Inclinado hacia dentro', points: { pronadora: 1 } },
      { id: 'recto', label: 'Recto', points: { neutra: 1 } },
      { id: 'fuera', label: 'Inclinado hacia fuera', points: { supinadora: 1 } },
      { id: 'nose', label: 'No lo sé', points: {} },
    ],
  },
  {
    id: 'molestias',
    title: '¿Tienes alguna molestia al andar o correr?',
    options: [
      { id: 'ninguna', label: 'Ninguna', points: { neutra: 1 } },
      { id: 'interior', label: 'En el arco, la cara interna del tobillo o de la rodilla', points: { pronadora: 1 }, pain: true },
      { id: 'exterior', label: 'En la cara externa del tobillo, o me tuerzo el tobillo con facilidad', points: { supinadora: 1 }, pain: true },
      { id: 'otra', label: 'Otra molestia', points: {}, pain: true },
    ],
  },
  {
    id: 'uso',
    title: '¿Para qué vas a usar el calzado sobre todo?',
    options: [
      { id: 'running', label: 'Correr por asfalto', points: {} },
      { id: 'trail', label: 'Correr o caminar por montaña', points: {} },
      { id: 'diario', label: 'Caminar y el día a día', points: {} },
    ],
  },
];

export type GaitResult = {
  type: GaitType;
  confidence: 'alta' | 'baja';
  pain: boolean;
  use: string;
  scores: Record<GaitType, number>;
};

// En caso de empate, la recomendación más prudente: calzado neutro.
const ORDER: GaitType[] = ['neutra', 'pronadora', 'supinadora'];

export function scoreGait(answers: Record<string, string>): GaitResult | null {
  const chosen = GAIT_QUESTIONS.map((q) => q.options.find((o) => o.id === answers[q.id]));
  if (chosen.some((o) => !o)) return null;
  const options = chosen as GaitOption[];
  const scores: Record<GaitType, number> = { neutra: 0, pronadora: 0, supinadora: 0 };
  for (const o of options) for (const t of ORDER) scores[t] += o.points[t] ?? 0;
  const ranked = [...ORDER].sort((a, b) => scores[b] - scores[a]);
  const [first, second] = ranked;
  const type: GaitType = scores[first] === scores[second] ? 'neutra' : first;
  const margin = scores[type] - Math.max(...ORDER.filter((t) => t !== type).map((t) => scores[t]));
  const confidence = scores[type] >= 3 && margin >= 2 ? 'alta' : 'baja';
  return { type, confidence, pain: options.some((o) => o.pain), use: answers.uso, scores };
}

export type GaitAdvice = { title: string; summary: string; shoe: string; insole: string };

export const GAIT_RESULTS: Record<GaitType, GaitAdvice> = {
  neutra: {
    title: 'Pisada neutra',
    summary: 'El pie apoya por el talón, rueda de forma bastante recta y se impulsa desde el centro del antepié.',
    shoe: 'Una zapatilla neutra, sin elementos de control de pronación. Elige la amortiguación según la distancia y tu peso.',
    insole: 'No necesitas plantilla especial si no tienes molestias.',
  },
  pronadora: {
    title: 'Tendencia pronadora',
    summary: 'Al apoyar, el pie rueda hacia dentro más de lo habitual y el arco tiende a hundirse.',
    shoe: 'Una zapatilla de estabilidad o con soporte medial moderado, con un contrafuerte firme en el talón.',
    insole: 'Si tienes molestias, una plantilla con soporte de arco puede ayudar. Lo ideal es que la valore un podólogo.',
  },
  supinadora: {
    title: 'Tendencia supinadora',
    summary: 'El pie apoya y se impulsa más por el borde exterior, y suele tener el arco alto.',
    shoe: 'Una zapatilla neutra con buena amortiguación y flexible. Evita las de control de pronación, que empujan aún más hacia fuera.',
    insole: 'Una plantilla que amortigüe y reparta la presión puede ayudar si hay molestias. Consúltalo con un podólogo.',
  },
};

export const USE_TIPS: Record<string, string> = {
  running: 'Para asfalto, busca una suela de goma resistente en las zonas de más desgaste y cambia las zapatillas cuando la amortiguación se note aplastada.',
  trail: 'Para montaña, añade una suela con tacos y una puntera reforzada. Si eres pronador, la estabilidad importa aún más en terreno irregular.',
  diario: 'Para el día a día, prioriza un contrafuerte firme, una base estable y espacio en la puntera. Alterna pares para que descansen.',
};
