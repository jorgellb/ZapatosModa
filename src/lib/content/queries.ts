import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from '../../config/site';
import { assertValidSlugs, isPublished, relatedArticles } from './publish';

export type Article = CollectionEntry<'articulos'>;

const includeDrafts = (): boolean => import.meta.env.DEV || import.meta.env.PUBLIC_INCLUDE_DRAFTS === 'true';

/** Artículos visibles en esta compilación, del más reciente al más antiguo. Falla si algún slug es inválido. */
export async function getPublishedArticles(): Promise<Article[]> {
  const all = await getCollection('articulos');
  assertValidSlugs(
    all.map((a) => a.id),
    RESERVED_SLUGS,
  );
  const now = new Date();
  return all
    .filter((a) => isPublished(a.data, now, includeDrafts()))
    .sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export function relatedTo(current: Article, all: Article[], n = 3): Article[] {
  const shape = (a: Article) => ({ id: a.id, category: a.data.category, tags: a.data.tags, publishDate: a.data.publishDate, a });
  return relatedArticles(shape(current), all.map(shape), n).map((r) => r.a);
}
