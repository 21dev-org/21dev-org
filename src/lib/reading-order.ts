/**
 * Prev/next links derived from one ordered list per section, so the two
 * directions can never disagree. Each section module globs its own pages
 * (import.meta.glob needs a literal pattern) and calls makeNeighbors.
 */
export type Link = { title: string; href: string };
export type Groups = Record<string, { label: string; slugs: string[] }>;

export function titlesFrom(raw: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(raw).map(([path, src]) => [
      path.split('/').pop()!.replace('.astro', ''),
      src.match(/\btitle="([^"]+)"/)?.[1] ?? '',
    ])
  );
}

export function makeNeighbors(base: string, order: string[], titles: Record<string, string>) {
  const re = new RegExp(`^${base.replace(/\//g, '\\/')}\\/([^/]+)\\/?$`);
  return (pathname: string): { prev?: Link; next?: Link } | null => {
    const slug = pathname.match(re)?.[1];
    if (!slug) return null;
    const i = order.indexOf(slug);
    if (i < 0) return null;
    const link = (s?: string): Link | undefined =>
      s ? { title: titles[s] || s, href: `${base}/${s}` } : undefined;
    return { prev: link(order[i - 1]), next: link(order[i + 1]) };
  };
}
