const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isPublished(a: { draft: boolean; publishDate: Date }, now: Date, includeDrafts: boolean): boolean {
  if (includeDrafts) return true;
  return !a.draft && a.publishDate.getTime() <= now.getTime();
}

/** Rompe la compilación si algún artículo tendría una URL inválida o choca con una ruta reservada. */
export function assertValidSlugs(ids: string[], reserved: readonly string[]): void {
  const problems = ids.flatMap((id) => {
    if (reserved.includes(id)) return [`"${id}" choca con una ruta reservada de la web`];
    if (!SLUG_RE.test(id)) return [`"${id}" no es un slug válido (solo a-z, 0-9 y guiones; sin mayúsculas, acentos ni ñ)`];
    return [];
  });
  if (problems.length > 0) {
    throw new Error(`Slugs de artículos inválidos:\n- ${problems.join('\n- ')}`);
  }
}

export function sortByDateDesc<T extends { publishDate: Date }>(xs: T[]): T[] {
  return [...xs].sort((a, b) => b.publishDate.getTime() - a.publishDate.getTime());
}

export function relatedArticles<T extends { id: string; category: string; tags: string[]; publishDate: Date }>(
  current: T,
  all: T[],
  n = 3,
): T[] {
  const score = (a: T) =>
    (a.category === current.category ? 2 : 0) + a.tags.filter((t) => current.tags.includes(t)).length;
  return all
    .filter((a) => a.id !== current.id)
    .map((a) => ({ a, s: score(a) }))
    .filter(({ s }) => s > 0)
    .sort((x, y) => y.s - x.s || y.a.publishDate.getTime() - x.a.publishDate.getTime())
    .slice(0, n)
    .map(({ a }) => a);
}
