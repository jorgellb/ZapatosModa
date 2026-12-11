// Valida el frontmatter de los artículos sin compilar la web: node scripts/check-articles.mjs [ficheros...]
// Sin argumentos revisa todos los .mdx de src/content/articulos/. Sale con código 1 si hay problemas.
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const DIR = fileURLToPath(new URL('../src/content/articulos/', import.meta.url));
const CATEGORIES = ['guias', 'tendencias', 'salud-del-pie', 'marcas', 'running'];
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(DIR).filter((f) => f.endsWith('.mdx')).map((f) => join(DIR, f));

let failed = false;
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const problems = [];
  if (!m) problems.push('no tiene frontmatter entre ---');
  else {
    const fm = parse(m[1]);
    const body = m[2];
    const len = (s) => [...(s ?? '')].length;
    if (len(fm.title) < 10 || len(fm.title) > 90) problems.push(`title mide ${len(fm.title)} (10–90)`);
    if (len(fm.description) < 140 || len(fm.description) > 160) problems.push(`description mide ${len(fm.description)} (140–160)`);
    if (!CATEGORIES.includes(fm.category)) problems.push(`category "${fm.category}" no es válida`);
    if (!['dolores-martinez', 'redaccion'].includes(fm.author)) problems.push(`author "${fm.author}" no existe`);
    if (!(fm.publishDate instanceof Date) && Number.isNaN(Date.parse(fm.publishDate))) problems.push('publishDate no es una fecha');
    for (const [i, f] of (fm.faq ?? []).entries()) if (!f.q || !f.a) problems.push(`faq[${i}] necesita q y a`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.mdx$/.test(basename(file))) problems.push('nombre de fichero no es un slug válido');
    if (/<!--/.test(body)) problems.push('MDX no admite comentarios HTML <!-- -->');
    if (/^# /m.test(body)) problems.push('no uses "# " (h1): el título ya es el h1');
    const words = body.replace(/^import .*$/gm, '').split(/\s+/).filter(Boolean).length;
    console.log(`${basename(file)}: ${words} palabras`);
  }
  if (problems.length) {
    failed = true;
    console.log(`  ✗ ${problems.join('\n  ✗ ')}`);
  }
}
process.exit(failed ? 1 : 0);
