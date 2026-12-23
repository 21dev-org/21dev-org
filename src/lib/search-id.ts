/**
 * Queries that name a document by number: 「bip341」, 「BIP 352」, 「nip-57」.
 * Pagefind indexes "BIP-341" as separate tokens, so the page itself can miss
 * the top results or the results altogether; its URL follows from the number.
 */
export function identifierPath(query: string): string | null {
  const m = query
    .normalize('NFKC')
    .trim()
    .match(/^(bip|nip)[\s-]*0*(\d{1,4})$/i);
  if (!m) return null;
  return m[1].toLowerCase() === 'bip'
    ? `/bips/bip-${m[2].padStart(4, '0')}/`
    : `/tech/nostr/nip-${m[2].padStart(2, '0')}/`;
}

export interface IdentifierHit {
  id: string;
  data: () => Promise<{ url: string; excerpt: string; meta: { title: string } }>;
}

/** The page a numbered query names, as a Pagefind-like hit; null if the site has none. */
export async function identifierHit(query: string): Promise<IdentifierHit | null> {
  const path = identifierPath(query);
  if (!path) return null;
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const esc = document.createElement('i');
    esc.textContent = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    const result = {
      url: path,
      excerpt: esc.innerHTML,
      meta: {
        title: (doc.querySelector('h1')?.textContent ?? doc.title).replace(/\s+/g, ' ').trim(),
      },
    };
    return { id: `identifier:${path}`, data: async () => result };
  } catch {
    return null;
  }
}

/** Put the named page first and drop Pagefind's own copy of it. */
export function pinIdentifier<T extends { url: string }>(query: string, results: T[]): T[] {
  const path = identifierPath(query);
  if (!path) return results;
  const same = (r: T) => r.url.replace(/^https?:\/\/[^/]+/, '').toLowerCase() === path;
  const own = results.find(same);
  return own ? [own, ...results.filter((r) => !same(r))] : results;
}
