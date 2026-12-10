// Revisa dist/ tras compilar: enlaces internos, rel de patrocinados, canonical y h1.
// Usa la carga nativa de TypeScript de Node (>= 22.18 / 24) para reutilizar la lógica probada.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { checkDist } from '../src/lib/quality/check-dist.ts';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE_HOST = 'zapatosmoda.org';

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const pages = new Map();
const files = new Set();
for await (const file of walk(DIST)) {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  if (rel.endsWith('/index.html')) pages.set(rel.slice(0, -'index.html'.length), await readFile(file, 'utf8'));
  else if (rel === '/404.html') pages.set(rel, await readFile(file, 'utf8'));
  else files.add(rel);
}

const problems = checkDist(pages, files, SITE_HOST);
if (problems.length > 0) {
  console.error(`\n✗ check-dist: ${problems.length} problema(s) en dist/:\n- ${problems.join('\n- ')}\n`);
  process.exit(1);
}
console.log(`✓ check-dist: ${pages.size} páginas y ${files.size} ficheros revisados sin problemas.`);
