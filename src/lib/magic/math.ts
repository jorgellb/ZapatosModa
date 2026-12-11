// Cálculos puros de la capa mágica (src/components/Magic.astro): sin DOM, para poder probarlos.

export type Rand = () => number;

/** Generador pseudoaleatorio con semilla (mulberry32): el mismo cielo en cada visita. */
export const seeded = (seed: number): Rand => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
// Redondea a 2 decimales y convierte -0 en 0.
const round2 = (v: number): number => Math.round(v * 100) / 100 + 0;

export type Box = { left: number; top: number; width: number; height: number };

/** Inclinación (grados) de una tarjeta y posición del brillo (%) según dónde está el puntero. */
export const tiltFor = (rect: Box, x: number, y: number, max = 8) => {
  const px = clamp((x - rect.left) / rect.width, 0, 1);
  const py = clamp((y - rect.top) / rect.height, 0, 1);
  return { rx: round2((0.5 - py) * 2 * max), ry: round2((px - 0.5) * 2 * max), mx: round2(px * 100), my: round2(py * 100) };
};

/** Cuánto se ha leído (0–1) de un bloque que empieza en `top` y mide `height`. */
export const readProgress = (scrollY: number, viewportH: number, top: number, height: number): number => {
  const total = height - viewportH;
  if (total <= 0) return 1;
  return clamp((scrollY - top) / total, 0, 1);
};

export type Star = { x: number; y: number; r: number; phase: number; speed: number; depth: number };

/** Estrellas en coordenadas 0–1 (se escalan al tamaño de la pantalla al dibujar). */
export const makeStars = (n: number, rand: Rand): Star[] =>
  Array.from({ length: n }, () => ({
    x: rand(),
    y: rand(),
    r: 0.4 + rand() * 1.2,
    phase: rand() * Math.PI * 2,
    speed: 0.4 + rand(),
    depth: 0.2 + rand() * 0.8,
  }));

export type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; tone: number };

/** Ráfaga de chispas que sale en círculo desde (x, y). `tone` elige color de la paleta iris (0–3). */
export const spawnBurst = (x: number, y: number, n: number, rand: Rand): Particle[] =>
  Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 + rand() * 0.5;
    const speed = 60 + rand() * 120;
    const life = 0.6 + rand() * 0.4;
    return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, max: life, size: 2 + rand() * 2, tone: Math.floor(rand() * 4) };
  });

const DRAG = 0.9; // fracción de velocidad que queda cada 1/60 s
const GRAVITY = 90; // px/s², caen un poco como polvo

/** Avanza las chispas `dt` segundos y quita las que se han apagado. */
export const stepParticles = (ps: Particle[], dt: number): Particle[] => {
  const keep = Math.pow(DRAG, dt * 60);
  return ps
    .map((p) => ({ ...p, vx: p.vx * keep, vy: p.vy * keep + GRAVITY * dt, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt }))
    .filter((p) => p.life > 0);
};
