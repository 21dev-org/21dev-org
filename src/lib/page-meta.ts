import { readFileSync, existsSync } from 'node:fs';

/**
 * Title, description and reading time of an .astro page, read from its own
 * ArticleLayout props so index pages never drift from the article.
 */
export function pageMeta(href: string) {
  const path = `src/pages${href.replace(/\/$/, '')}.astro`;
  if (!existsSync(path)) return {};
  const src = readFileSync(path, 'utf8');
  const prop = (key: string) =>
    src.match(new RegExp(`\\n  ${key}="([^"]+)"`))?.[1]?.replace(/&amp;/g, '&');
  const out: { title?: string; description?: string; readTime?: string } = {};
  const t = prop('title');
  const d = prop('description');
  const r = prop('readingTime');
  if (t) out.title = t;
  if (d) out.description = d;
  if (r) out.readTime = r;
  return out;
}

/** Overlay each entry with its page's own meta and give it a trailing slash. */
export function withPageMeta<T extends { href: string }>(items: T[]): T[] {
  return items.map((a) => {
    const href = a.href.endsWith('/') ? a.href : `${a.href}/`;
    return { ...a, ...pageMeta(href), href };
  });
}
