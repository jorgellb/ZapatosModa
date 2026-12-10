import { describe, it, expect } from 'vitest';
import { SITE, CATEGORIES, CATEGORY_IDS, RESERVED_SLUGS } from './site';

describe('site config', () => {
  it('uses the apex https origin without trailing slash', () => {
    expect(SITE.url).toBe('https://zapatosmoda.org');
    expect(new URL(SITE.url).host).toBe(SITE.host);
  });
  it('declares the five launch categories in order', () => {
    expect(CATEGORY_IDS).toEqual(['guias', 'tendencias', 'salud-del-pie', 'marcas', 'running']);
    expect(CATEGORIES.map((c) => c.label)).toEqual(['Guías', 'Tendencias', 'Salud del pie', 'Marcas', 'Running']);
  });
  it('reserves every top-level route so articles cannot collide', () => {
    for (const s of ['herramientas', 'pasos', 'autor', 'buscar', 'og', 'pagefind', 'sobre-nosotros',
      'politica-editorial', 'publicidad', 'contacto', 'aviso-legal', 'privacidad', 'cookies', '404'])
      expect(RESERVED_SLUGS).toContain(s);
    for (const id of CATEGORY_IDS) expect(RESERVED_SLUGS).toContain(id);
  });
});
