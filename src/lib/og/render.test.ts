import { it, expect } from 'vitest';
import { renderOgImage } from './render';

const PNG = [0x89, 0x50, 0x4e, 0x47];
it('renders a PNG', async () => {
  const png = await renderOgImage({ title: 'Cómo medirte el pie en casa', eyebrow: 'Guías' });
  expect([...png.slice(0, 4)]).toEqual(PNG);
}, 20000);
it('handles a 90-char title without throwing', async () => {
  const title = 'Pisada pronadora, supinadora o neutra: cómo saber la tuya y qué zapatilla necesitas hoy ya';
  expect(title.length).toBe(90);
  await expect(renderOgImage({ title, eyebrow: 'Running' })).resolves.toBeInstanceOf(Uint8Array);
}, 20000);

it('keeps every glyph inside the 630px-high canvas', async () => {
  const { renderOgSvg } = await import('./render');
  const svg = await renderOgSvg({ title: 'Cómo medirte el pie en casa', eyebrow: 'Guías' });
  const startYs = [...svg.matchAll(/<path[^>]*\sd="M[\d.]+ ([\d.]+)/g)].map((m) => Number(m[1]));
  expect(startYs.length).toBeGreaterThan(2);
  expect(Math.max(...startYs)).toBeLessThan(630);
}, 20000);
