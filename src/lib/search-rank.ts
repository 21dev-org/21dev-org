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
 *
 * For a Chinese query the longest piece of it that a title or the text holds
 * as a phrase counts in proportion to its length (「通道儲備金」 is 5/7 of
 * 「閃電通道儲備金」), so a page titled with a sub-term outranks pages that
 * only share characters; a page sharing nothing longer than single
 * characters is penalised.
 * Pure function: no DOM, no Pagefind, so it can be unit-tested.
 */

import { identifierPath } from './search-id';
import { hanLength, hasHan, longestSharedRun } from './search-cjk';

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
  /**
   * × (sub-term length / query length), for Chinese queries. A long sub-term
   * (see `isMainRun`) is what the title is about; a short one like 「交易」
   * in 「交易包」 is a generic word many titles share, so it counts less.
   */
  titleRun: 6,
  titleRunExact: 3,
  titleRunShort: 2,
  titleRunShortExact: 1,
  contentRun: 1,
  scattered: -4,
  /** A glossary entry that lists a Chinese query among its 「又稱」 synonyms. */
  alias: 8,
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
 * The synonyms a glossary entry lists in its 「又稱：A、B、C」 line (only
 * glossary pages have one), from normalised page text. The body follows
 * after a space and may itself contain 「、」, so the list ends at the first
 * space that is not inside a Latin phrase like 「Recovery Phrase」; an item
 * like 「Nostr 公鑰」 is cut short rather than read into the body.
 */
export function aliasesIn(text: string): string[] {
  const at = text.search(/又稱[:：]/);
  if (at < 0) return [];
  const words = text
    .slice(at + 3, at + 200)
    .trim()
    .split(/\s+/);
  let list = words[0] ?? '';
  for (let i = 1; i < words.length; i++) {
    if (!/[a-z0-9]$/i.test(list) || !/^[a-z0-9]/i.test(words[i])) break;
    list += ' ' + words[i];
  }
  return list
    .split('、')
    .map((a) => a.trim())
    .filter(Boolean);
}

/** Whether a Chinese query is one of the page's 「又稱」 synonyms. */
function isAliasOf(q: string, r: RankInput): boolean {
  return hanLength(q) >= 2 && aliasesIn(normalize(r.content ?? r.excerpt ?? '')).includes(q);
}

/** A sub-term at least 3 characters and 60% of the query long. */
function isMainRun(run: string, qLen: number): boolean {
  return run.length >= 3 && run.length >= 0.6 * qLen;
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

  const qLen = hanLength(q);
  if (qLen >= 2 && !forms.includes(q) && aliasesIn(text).includes(q)) s += WEIGHTS.alias;
  if (qLen >= 2) {
    const titleRun = title.includes(q) ? q : longestSharedRun(q, title);
    if (titleRun && titleRun !== q) {
      const share = titleRun.length / qLen;
      const main = isMainRun(titleRun, qLen);
      s += (main ? WEIGHTS.titleRun : WEIGHTS.titleRunShort) * share;
      if (forms.includes(titleRun))
        s += (main ? WEIGHTS.titleRunExact : WEIGHTS.titleRunShortExact) * share;
    }
    const textRun = text.includes(q) ? q : longestSharedRun(q, text);
    if (textRun && textRun !== q) s += (WEIGHTS.contentRun * textRun.length) / qLen;
    if (!titleRun && !textRun) s += WEIGHTS.scattered;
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
    if (!titleForms(normalize(r.title || '')).forms.includes(q) && !isAliasOf(q, r)) continue;
    const slug = pathOf(r.url).toLowerCase().split('/').filter(Boolean).pop();
    if (slug && !isListPage(pathOf(r.url)) && !/^(bip|nip)-\d+$/.test(slug)) aliasSlugs.add(slug);
  }
  return results
    .map((r, i) => ({ r, i, s: scoreResult(query, r, aliasSlugs) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.r);
}

/**
 * Whether a title is about the query: it contains the query, or (Chinese)
 * a piece of it at least 3 characters and 60% of the query long, so
 * 「通道儲備金（Channel Reserve）」 counts for 「閃電通道儲備金」 but
 * 「閃電網路」 does not.
 */
export function titleMatches(query: string, title: string): boolean {
  const q = normalize(query);
  const t = normalize(title);
  if (!q) return false;
  if (t.includes(q)) return true;
  if (!hasHan(q)) return false;
  return isMainRun(longestSharedRun(q, t), hanLength(q));
}

/**
 * The leading run of ranked results whose title matches the query (at most
 * `max`), for showing in rank order ahead of the per-section groups.
 */
export function leadingTitleMatches<T extends RankInput>(query: string, ranked: T[], max = 5): T[] {
  const q = normalize(query);
  const out: T[] = [];
  if (!q) return out;
  for (const r of ranked) {
    const named = pathOf(r.url).toLowerCase() === identifierPath(q);
    if (out.length >= max || !(named || titleMatches(q, r.title || '') || isAliasOf(q, r))) break;
    const path = pathOf(r.url).toLowerCase();
    if (isListPage(path) || /^\/(videos|books|notable-figures)\//.test(path)) break;
    out.push(r);
  }
  return out;
}
