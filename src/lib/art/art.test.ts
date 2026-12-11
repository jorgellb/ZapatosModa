import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ART_NAMES, CATEGORY_ART, artFor, artComponentFile } from './art';
import { CATEGORY_IDS } from '../../config/site';

describe('artFor', () => {
  it('gives every category its own known illustration', () => {
    for (const id of CATEGORY_IDS) expect(ART_NAMES).toContain(CATEGORY_ART[id]);
  });
  it('falls back to the category illustration when the article picks none', () => {
    expect(artFor('marcas')).toBe('caja');
    expect(artFor('salud-del-pie')).toBe('latido');
  });
  it('uses the illustration the article picks', () => {
    expect(artFor('marcas', 'horma')).toBe('horma');
  });
  it('has no duplicate names', () => {
    expect(new Set(ART_NAMES).size).toBe(ART_NAMES.length);
  });
});

describe('artComponentFile', () => {
  it('names the component file in PascalCase', () => {
    expect(artComponentFile('brujula')).toBe('Brujula.astro');
  });
  it('has a component file for every illustration', () => {
    const dir = fileURLToPath(new URL('../../components/art/', import.meta.url));
    const missing = ART_NAMES.filter((n) => !existsSync(dir + artComponentFile(n)));
    expect(missing).toEqual([]);
  });
});
