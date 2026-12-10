import { relForLink } from './links.ts';
import type { LinkRel } from './schema.ts';

type Node = {
  type: string;
  tagName?: string;
  name?: string | null;
  properties?: Record<string, unknown>;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Node[];
};
type VFileLike = { data: { astro?: { frontmatter?: Record<string, unknown> } } };

/** Política de enlaces del artículo a partir del frontmatter sin procesar (el esquema aún no ha puesto el default). */
const linkRelOf = (frontmatter: Record<string, unknown> = {}): LinkRel | undefined => {
  const sponsored = frontmatter.sponsored as { linkRel?: LinkRel } | undefined;
  if (!sponsored) return undefined;
  return sponsored.linkRel ?? 'sponsored';
};

const addToken = (tokens: string[], token: string): string[] => (tokens.includes(token) ? tokens : [...tokens, token]);

function markElement(node: Node, siteHost: string, linkRel: LinkRel) {
  const props = (node.properties ??= {});
  if (typeof props.href !== 'string') return;
  const rel = relForLink(props.href, siteHost, linkRel);
  if (!rel) return;
  const current = Array.isArray(props.rel) ? (props.rel as string[]) : typeof props.rel === 'string' ? props.rel.split(/\s+/) : [];
  props.rel = addToken(current, rel);
}

function markJsx(node: Node, siteHost: string, linkRel: LinkRel) {
  const attrs = (node.attributes ??= []);
  const href = attrs.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'href')?.value;
  if (typeof href !== 'string') return;
  const rel = relForLink(href, siteHost, linkRel);
  if (!rel) return;
  const relAttr = attrs.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'rel');
  if (!relAttr) {
    attrs.push({ type: 'mdxJsxAttribute', name: 'rel', value: rel });
    return;
  }
  const current = typeof relAttr.value === 'string' ? relAttr.value.split(/\s+/).filter(Boolean) : [];
  relAttr.value = addToken(current, rel).join(' ');
}

function walk(node: Node, visit: (n: Node) => void) {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
}

/**
 * Plugin rehype: en artículos patrocinados añade el `rel` de su política a TODOS los enlaces externos,
 * tanto los de markdown como los `<a>` escritos en HTML/JSX dentro del MDX.
 */
export function rehypeLinkRel({ siteHost }: { siteHost: string }) {
  return (tree: Node, file: VFileLike) => {
    const linkRel = linkRelOf(file.data.astro?.frontmatter);
    if (!linkRel || linkRel === 'follow') return;
    walk(tree, (node) => {
      if (node.type === 'element' && node.tagName === 'a') markElement(node, siteHost, linkRel);
      if ((node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === 'a')
        markJsx(node, siteHost, linkRel);
    });
  };
}
