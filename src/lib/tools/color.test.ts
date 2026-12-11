import { describe, expect, it } from 'vitest';
import { SEASONS, WHEEL, hslToHex, shoePicks } from './color';

it('has the 12 named hues of the wheel, 30 degrees apart', () => {
  expect(WHEEL).toHaveLength(12);
  expect(WHEEL[0]).toMatchObject({ name: 'rojo', hue: 0 });
  expect(WHEEL[4]).toMatchObject({ name: 'verde', hue: 120 });
  expect(WHEEL[11]).toMatchObject({ name: 'frambuesa', hue: 330 });
});

it('converts HSL to hex', () => {
  expect(hslToHex(0, 100, 50)).toBe('#ff0000');
  expect(hslToHex(120, 100, 25)).toBe('#008000');
  expect(hslToHex(0, 0, 100)).toBe('#ffffff');
});

describe('shoePicks', () => {
  it('proposes complementary, analogous and neutral shoes', () => {
    const picks = shoePicks(4); // verde
    expect(picks.map((p) => p.kind)).toEqual(['complementario', 'analogo', 'neutro']);
    expect(picks[0].name).toBe('Magenta');
    expect(picks[1].name).toBe('Esmeralda');
  });
  it('uses camel for warm garments and pearl grey for cool ones', () => {
    expect(shoePicks(0)[2].name).toBe('Camel'); // rojo
    expect(shoePicks(3)[2].name).toBe('Camel'); // lima
    expect(shoePicks(11)[2].name).toBe('Camel'); // frambuesa
    expect(shoePicks(8)[2].name).toBe('Gris perla'); // azul
  });
  it('wraps around the wheel', () => {
    expect(shoePicks(11)[1].name).toBe('Rojo');
    expect(shoePicks(8)[0].name).toBe('Mostaza'); // azul 240° → 60°
  });
  it('every pick has a valid hex colour', () => {
    for (let i = 0; i < 12; i++) for (const p of shoePicks(i)) expect(p.hex).toMatch(/^#[0-9a-f]{6}$/);
  });
});

it('has the four seasons with shoe swatches', () => {
  expect(Object.keys(SEASONS)).toEqual(['primavera', 'verano', 'otono', 'invierno']);
  for (const s of Object.values(SEASONS)) {
    expect(s.swatches.length).toBeGreaterThanOrEqual(4);
    for (const sw of s.swatches) expect(sw.hex).toMatch(/^#[0-9A-F]{6}$/);
  }
});
