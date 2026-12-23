/**
 * Client-side re-ranking of Pagefind results.
 *
 * Pagefind (language zh-hant) splits Chinese queries into single characters,
 * so a page that merely shares characters with the query, or a transcript that
 * repeats an English term many times, can outrank the page about the term.
 * This scorer puts canonical explainers first:
 *
 *   exact title match > title contains the query > URL slug is the query
 *   > text contains the query
 *
 * and pushes transcripts, book pages, people pages and list pages down.
 * Pure function: no DOM, no Pagefind, so it can be unit-tested.
 */

export interface RankInput {
  url: string;
  title?: string;
  /** Full page text (Pagefind `content`); falls back to `excerpt`. */
  content?: string;
  excerpt?: string;
}

export const WEIGHTS = {
  titleExact: 10,
  titleContains: 6,
  titleLeads: 1,
  slugExact: 5,
  slugToken: 1,
  content: 2,
  contentRepeated: 1,
  list: -6,
  transcript: -4,
  book: -3,
  person: -2,
  blog: -1,
} as const;

/** Lowercase, NFKC (full-width → half-width), collapse whitespace. */
export function normalize(s: string): string {
  return s.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
}

/** Turn a query into the slug form used in this site's URLs. */
function slugify(q: string): string {
  return q.replace(/[\s_]+/g, '-');
}

/**
 * Forms of a title that count as "the title is the query":
 * the whole title, the part before the first colon ("PSBT：部分簽章交易" → "psbt"),
 * the name after a BIP number ("BIP-341: Taproot: …" → "taproot"), and each
 * bracketed or unbracketed half of "通道容量（Channel Capacity）".
 */
function titleForms(title: string): { forms: string[]; head: string } {
  const head = title.replace(/^bip-\d+[:：]\s*/, '');
  const forms = [title, head, head.split(/[:：]/)[0]];
  for (const part of head.split(/[()（）]/)) forms.push(part);
  return { forms: forms.map((f) => f.trim()).filter(Boolean), head };
}

function pathOf(url: string): string {
  try {
    return new URL(url, 'https://21dev.org').pathname;
  } catch {
    return url;
  }
}

/** Index and hub pages that only link to the page about a term. */
export function isListPage(path: string): boolean {
  return (
    path === '/' ||
    /^\/[a-z0-9-]+\/$/.test(path) ||
    /^\/(learn|tech)\/[a-z0-9-]+\/$/.test(path) ||
    /^\/books\/whitepapers\/$/.test(path)
  );
}

/**
 * @param aliasSlugs slugs that also mean the query, e.g. "silent-payments" for
 *   "靜默支付" once /glossary/silent-payments/ is known to be titled 靜默支付.
 */
export function scoreResult(
  query: string,
  r: RankInput,
  aliasSlugs: ReadonlySet<string> = new Set()
): number {
  const q = normalize(query);
  if (!q) return 0;
  const title = normalize(r.title || '');
  const text = normalize(r.content ?? r.excerpt ?? '');
  const path = pathOf(r.url).toLowerCase();
  const segments = path.split('/').filter(Boolean);
  const slug = segments[segments.length - 1] || '';
  const qSlug = slugify(q);

  let s = 0;
  const { forms, head } = titleForms(title);
  if (forms.includes(q)) s += WEIGHTS.titleExact;
  else if (title.includes(q)) s += WEIGHTS.titleContains;
  if (s > 0 && head.startsWith(q)) s += WEIGHTS.titleLeads;

  // Slug match counts only below the section level (/glossary/taproot/, not /taproot/ hubs).
  if (segments.length >= 2 && (slug === qSlug || aliasSlugs.has(slug))) s += WEIGHTS.slugExact;
  else if (segments.length >= 2 && slug.split('-').includes(qSlug)) s += WEIGHTS.slugToken;

  if (text.includes(q)) {
    s += WEIGHTS.content;
    if (text.split(q).length > 4) s += WEIGHTS.contentRepeated;
  }

  if (isListPage(path)) s += WEIGHTS.list;
  else if (path.startsWith('/videos/')) s += WEIGHTS.transcript;
  else if (path.startsWith('/books/')) s += WEIGHTS.book;
  else if (path.startsWith('/notable-figures/')) s += WEIGHTS.person;
  else if (path.startsWith('/blog/')) s += WEIGHTS.blog;
  return s;
}

/** Stable re-rank: higher score first, Pagefind's order breaks ties. */
export function rankResults<T extends RankInput>(query: string, results: T[]): T[] {
  // A page titled exactly the query lends its slug to the query, so a CJK
  // query also lifts the explainers that share that slug in other sections.
  const q = normalize(query);
  const aliasSlugs = new Set<string>();
  for (const r of results) {
    if (!titleForms(normalize(r.title || '')).forms.includes(q)) continue;
    const slug = pathOf(r.url).toLowerCase().split('/').filter(Boolean).pop();
    if (slug && !isListPage(pathOf(r.url)) && !/^(bip|nip)-\d+$/.test(slug)) aliasSlugs.add(slug);
  }
  return results
    .map((r, i) => ({ r, i, s: scoreResult(query, r, aliasSlugs) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.r);
}

/**
 * The leading run of ranked results whose title contains the query (at most
 * `max`), for showing in rank order ahead of the per-section groups.
 */
export function leadingTitleMatches<T extends RankInput>(query: string, ranked: T[], max = 5): T[] {
  const q = normalize(query);
  const out: T[] = [];
  if (!q) return out;
  for (const r of ranked) {
    if (out.length >= max || !normalize(r.title || '').includes(q)) break;
    const path = pathOf(r.url).toLowerCase();
    if (isListPage(path) || /^\/(videos|books|notable-figures)\//.test(path)) break;
    out.push(r);
  }
  return out;
}
