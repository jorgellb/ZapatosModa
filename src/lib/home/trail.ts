/** Sendero de huellas de "5 pasos" (maqueta universo-v2): se calcula al compilar, sin JS en el navegador. */
export const TRAIL_D = 'M20,120 C120,40 220,40 330,110 S540,180 660,100 S880,30 990,100 S1050,130 1072,112';

type Pt = { x: number; y: number };
type Cubic = [Pt, Pt, Pt, Pt];

// Las curvas "S" de TRAIL_D, expandidas: el primer control es el reflejo del último control anterior.
const SEGMENTS: Cubic[] = [
  [{ x: 20, y: 120 }, { x: 120, y: 40 }, { x: 220, y: 40 }, { x: 330, y: 110 }],
  [{ x: 330, y: 110 }, { x: 440, y: 180 }, { x: 540, y: 180 }, { x: 660, y: 100 }],
  [{ x: 660, y: 100 }, { x: 780, y: 20 }, { x: 880, y: 30 }, { x: 990, y: 100 }],
  [{ x: 990, y: 100 }, { x: 1100, y: 170 }, { x: 1050, y: 130 }, { x: 1072, y: 112 }],
];

const STATION_X = [110, 330, 550, 770, 990];
const STEP = 23;
const START = 14;
const SIDE_OFFSET = 7;
const STATION_CLEARANCE = 30;

function bezier([p0, p1, p2, p3]: Cubic, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

/** Muestreo denso de la curva con su longitud acumulada, para colocar puntos a una distancia dada. */
function sample(): { pts: Pt[]; len: number[] } {
  const pts: Pt[] = [];
  for (const seg of SEGMENTS) for (let i = pts.length ? 1 : 0; i <= 400; i++) pts.push(bezier(seg, i / 400));
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { pts, len };
}

function pointAt(s: number, pts: Pt[], len: number[]): Pt {
  let i = len.findIndex((l) => l >= s);
  if (i <= 0) return pts[Math.max(i, 0)];
  const f = (s - len[i - 1]) / (len[i] - len[i - 1]);
  return { x: pts[i - 1].x + f * (pts[i].x - pts[i - 1].x), y: pts[i - 1].y + f * (pts[i].y - pts[i - 1].y) };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export type FootPrint = { x: number; y: number; angle: number; flip: boolean; i: number };
export type FootTrail = { d: string; stations: Pt[]; prints: FootPrint[]; total: number };

export function footTrail(): FootTrail {
  const { pts, len } = sample();
  const total = len[len.length - 1];
  const stations = STATION_X.map((x) => {
    const best = pts.reduce((b, p) => (Math.abs(p.x - x) < Math.abs(b.x - x) ? p : b));
    return { x: r1(best.x), y: r1(best.y) };
  });
  const prints: FootPrint[] = [];
  for (let s = START; s < total - 10; s += STEP) {
    const a = pointAt(s, pts, len);
    const b = pointAt(s + 1, pts, len);
    if (stations.some((st) => Math.hypot(st.x - a.x, st.y - a.y) < STATION_CLEARANCE)) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const k = prints.length;
    const side = k % 2 ? 1 : -1;
    prints.push({
      x: r1(a.x + (-dy / d) * side * SIDE_OFFSET),
      y: r1(a.y + (dx / d) * side * SIDE_OFFSET),
      angle: r1((Math.atan2(dy, dx) * 180) / Math.PI + 90),
      flip: side > 0,
      i: k,
    });
  }
  return { d: TRAIL_D, stations, prints, total: r1(total) };
}
