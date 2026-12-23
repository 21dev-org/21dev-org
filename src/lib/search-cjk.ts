/**
 * Chinese-query helpers for the Pagefind search modal.
 *
 * Pagefind (zh-hant) splits a Chinese query into single characters and ORs
 * them, so 「閃電通道儲備金」 matches 201 pages and the page titled
 * 「通道儲備金」 can sit below the top 30. These helpers
 *   - list the query's contiguous sub-terms (通道儲備金, 儲備金, 閃電通道 …),
 *     which `gatherHits` also sends to Pagefind and merges with the full
 *     query's hits, so a page titled with a sub-term is among the candidates;
 *   - find the longest sub-term a title or page text contains as a phrase,
 *     which `search-rank.ts` scores;
 *   - build or trim excerpts so they start and end at punctuation or a space
 *     and mark the phrase instead of scattered single characters.
 * No DOM and no Pagefind import, so everything here is unit-testable.
 */

/** A Han character, plus 々 and 〇 (Pagefind indexes both as CJK). */
const HAN = /[\p{Script=Han}\u3005\u3007]/u;
const HAN_RUNS = /[\p{Script=Han}\u3005\u3007]+/gu;

/** Where an excerpt may start or end (the spec: 。，、；：！？ or a space). */
const BOUNDARY = /[。，、；：！？.,;:!?\s]/u;
/**
 * Cut points in order of preference: a sentence end, then a comma or colon,
 * then a space (in Chinese text a space usually just sets off a Latin word,
 * so cutting there can leave 「的身分…」).
 */
const CUT_TIERS = [/[。；！？;!?]/u, /[，、：,:.]/u, /\s/u];

export function hasHan(s: string): boolean {
  return HAN.test(s);
}

/** Number of Han characters in `s`. */
export function hanLength(s: string): number {
  return (s.match(HAN_RUNS) ?? []).reduce((n, r) => n + r.length, 0);
}

/**
 * Contiguous sub-terms (≥ 2 characters) of the query's Han runs, the query
 * itself excluded: first the cuts that drop leading or trailing characters,
 * longest first and the end-keeping one before the start-keeping one (a
 * Chinese compound puts its head noun last: 通道儲備金 → 儲備金), then the
 * middle pieces. A 7-character query has 10 edge cuts.
 */
export function cjkSubterms(query: string, max = 10): string[] {
  const q = query.normalize('NFKC').toLowerCase().trim();
  const runs = q.match(HAN_RUNS) ?? [];
  const longest = Math.max(0, ...runs.map((r) => r.length));
  const edges: string[] = [];
  const middles: string[] = [];
  for (let len = longest; len >= 2; len--) {
    for (const run of runs) {
      if (run.length < len) continue;
      edges.push(run.slice(run.length - len), run.slice(0, len));
      for (let i = 1; i + len < run.length; i++) middles.push(run.slice(i, i + len));
    }
  }
  const seen = new Set<string>([q]);
  const out: string[] = [];
  for (const piece of [...edges, ...middles]) {
    if (seen.has(piece)) continue;
    seen.add(piece);
    out.push(piece);
  }
  return out.slice(0, max);
}

/**
 * The longest contiguous piece (≥ 2 characters) of the query's Han runs that
 * `text` contains, or '' if it shares at most single characters with it.
 * Both strings are expected already normalised (see `normalize`).
 */
export function longestSharedRun(q: string, text: string): string {
  if (!text) return '';
  const runs = q.match(HAN_RUNS) ?? [];
  const longest = Math.max(0, ...runs.map((r) => r.length));
  for (let len = longest; len >= 2; len--) {
    for (const run of runs) {
      for (let i = 0; i + len <= run.length; i++) {
        const piece = run.slice(i, i + len);
        if (text.includes(piece)) return piece;
      }
    }
  }
  return '';
}

// ─── Gathering candidates ────────────────────────────────────────────────

export interface Hit {
  id: string;
}

export interface GatherOptions {
  /** Sub-terms to search besides the query itself. */
  subterms: number;
  /** Full-query hits loaded first, then in total. */
  firstFull: number;
  totalFull: number;
  /** Hits per sub-term loaded first, then in total. */
  firstPerSub: number;
  totalPerSub: number;
}

/** Latin queries keep the old behaviour: the top 30, one batch. */
export const LATIN_GATHER: GatherOptions = {
  subterms: 0,
  firstFull: 30,
  totalFull: 30,
  firstPerSub: 0,
  totalPerSub: 0,
};

/**
 * Chinese queries look deeper: the top 60 plus 5 hits per sub-term, the
 * likeliest 24 + 3 per sub-term loaded first. On 25 sample queries against
 * the production index (2026-12-23) the top 5 then matched a run 100 deep
 * (12 per sub-term) for 20 queries, against 19 at depth 45 and 21 at 80;
 * a glossary entry found only through its 「又稱」 synonym sits around 50
 * (助記詞 for 種子詞 at 48). Each extra hit is one fragment, about 3 KB.
 */
export const CJK_GATHER: GatherOptions = {
  subterms: 10,
  firstFull: 24,
  totalFull: 60,
  firstPerSub: 3,
  totalPerSub: 5,
};

/**
 * Merge hit lists rank by rank — list 0's #1, list 1's #1, …, then every
 * list's #2 — keeping the first occurrence of each id and at most `caps[i]`
 * hits from list i. The order is the tie-break order for the re-ranker.
 */
export function interleaveHits<T extends Hit>(lists: T[][], caps: number[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  const depth = Math.max(0, ...caps);
  for (let rank = 0; rank < depth; rank++) {
    lists.forEach((list, i) => {
      const h = rank < (caps[i] ?? 0) ? list[rank] : undefined;
      if (h && !seen.has(h.id)) {
        seen.add(h.id);
        out.push(h);
      }
    });
  }
  return out;
}

/**
 * Run the query (and, for Chinese, its sub-terms) through `search` and split
 * the merged hits into the batch to load first and the rest.
 * `total` is the number of pages matching the query itself.
 */
export async function gatherHits<T extends Hit>(
  search: (q: string) => Promise<{ results: T[] }>,
  query: string
): Promise<{ first: T[]; rest: T[]; total: number }> {
  const cjk = hasHan(query);
  const o = cjk ? CJK_GATHER : LATIN_GATHER;
  const subterms = cjk ? cjkSubterms(query, o.subterms) : [];
  const [main, ...subs] = await Promise.all(
    [query, ...subterms].map((q) => search(q).then((r) => r.results))
  );
  const lists = [main, ...subs];
  const first = interleaveHits(lists, [o.firstFull, ...subs.map(() => o.firstPerSub)]);
  const firstIds = new Set(first.map((h) => h.id));
  const all = interleaveHits(lists, [o.totalFull, ...subs.map(() => o.totalPerSub)]);
  return { first, rest: all.filter((h) => !firstIds.has(h.id)), total: main.length };
}

// ─── Excerpts ────────────────────────────────────────────────────────────

export function escapeHtml(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string
  );
}

/**
 * Index of the first character in [lo, hi) after which a cut may go, by
 * CUT_TIERS preference; -1 if none. `fromEnd` searches backwards.
 */
function findCut(text: string, lo: number, hi: number, fromEnd: boolean): number {
  for (const re of CUT_TIERS) {
    if (fromEnd) {
      for (let i = hi - 1; i >= lo; i--) if (re.test(text[i])) return i;
    } else {
      for (let i = lo; i < hi; i++) if (re.test(text[i])) return i;
    }
  }
  return -1;
}

/**
 * Cut `text` to roughly [from, to): the start moves forward to just after a
 * boundary (but not past `keepFrom`), the end back to just after one (but not
 * before `keepTo` plus a little context). A side with no boundary in reach is
 * cut where it is and marked with an ellipsis.
 */
function snapWindow(
  text: string,
  from: number,
  to: number,
  keepFrom: number,
  keepTo: number
): { start: number; end: number; lead: string; tail: string } {
  let start = Math.max(0, from);
  let lead = '';
  if (start > 0) {
    const i = findCut(text, start - 1, keepFrom, false);
    if (i >= 0) start = i + 1;
    else lead = '…';
  }
  let end = Math.min(text.length, to);
  let tail = '';
  if (end < text.length) {
    const j = findCut(text, Math.min(end, keepTo + 16), end, true);
    const k = j >= 0 ? j : findCut(text, keepTo, end, true);
    if (k >= 0) end = k + 1;
    else tail = '…';
  }
  while (start < end && /\s/.test(text[start])) start++;
  while (end > start && /\s/.test(text[end - 1])) end--;
  return { start, end, lead, tail };
}

/**
 * An excerpt built from the page text around the first occurrence of
 * `phrase` (case-insensitive), with every occurrence of it marked. Returns ''
 * when the phrase is not in the text, so the caller can fall back to
 * Pagefind's own excerpt.
 */
export function phraseExcerpt(content: string, phrase: string, before = 24, after = 72): string {
  if (!content || !phrase) return '';
  const lower = content.toLowerCase();
  const p = phrase.toLowerCase();
  // toLowerCase must not change the length, or the indexes would drift.
  if (lower.length !== content.length) return '';
  const at = lower.indexOf(p);
  if (at < 0) return '';
  const { start, end, lead, tail } = snapWindow(
    content,
    at - before,
    at + p.length + after,
    at,
    at + p.length
  );
  let html = '';
  let i = start;
  while (i < end) {
    const k = lower.indexOf(p, i);
    if (k < 0 || k + p.length > end) {
      html += escapeHtml(content.slice(i, end));
      break;
    }
    html +=
      escapeHtml(content.slice(i, k)) +
      '<mark>' +
      escapeHtml(content.slice(k, k + p.length)) +
      '</mark>';
    i = k + p.length;
  }
  return lead + html + tail;
}

/**
 * Trim a Pagefind excerpt (escaped text with <mark> tags). Pagefind counts
 * each Chinese character as a word, so its excerpts often start and end in
 * the middle of a word (「階 時<mark>間</mark>鎖…」). An end that is a Han
 * character is moved to a boundary: the start to just after the first one
 * before the first <mark>, the end to just after the last one at least
 * `minAfter` characters past it; with no boundary in reach that end keeps
 * its text and gets an ellipsis. Latin ends are left alone (Pagefind cuts
 * those at a word break). Never cuts inside a <mark>.
 */
export function trimExcerpt(html: string, minAfter = 24): string {
  // Plain-text view of the excerpt: one entry per visible character, with its
  // HTML offset and whether it sits inside a <mark>.
  const chars: { ch: string; at: number; marked: boolean }[] = [];
  let marked = false;
  for (let i = 0; i < html.length; ) {
    if (html.startsWith('<mark>', i)) {
      marked = true;
      i += 6;
    } else if (html.startsWith('</mark>', i)) {
      marked = false;
      i += 7;
    } else {
      const entity = /^&(?:#\d+|#x[0-9a-f]+|[a-z]+);/i.exec(html.slice(i, i + 10))?.[0];
      chars.push({ ch: entity ? (entity === '&nbsp;' ? ' ' : '&') : html[i], at: i, marked });
      i += entity ? entity.length : 1;
    }
  }
  const firstMark = chars.findIndex((c) => c.marked);
  if (firstMark < 0 || chars.length === 0) return html;
  const isCut = (i: number) => !chars[i].marked && BOUNDARY.test(chars[i].ch);

  let s = 0;
  let lead = '';
  if (!chars[0].marked && HAN.test(chars[0].ch)) {
    let i = 0;
    while (i < firstMark && !isCut(i)) i++;
    if (i < firstMark) s = i + 1;
    else lead = '…';
  }
  let e = chars.length;
  let tail = '';
  const last = chars[chars.length - 1];
  if (HAN.test(last.ch)) {
    let j = chars.length - 1;
    while (j >= firstMark + minAfter && !isCut(j)) j--;
    if (j >= firstMark + minAfter) e = j + 1;
    else tail = '…';
  }
  // The cut lands on visible characters; step outside a tag that opens a
  // mark right at the start, and do not keep one that opens right at the end.
  let from = s > 0 ? chars[s].at : 0;
  if (chars[s].marked) from = html.lastIndexOf('<mark>', from);
  let to = e < chars.length ? chars[e].at : html.length;
  while (to >= 6 && html.startsWith('<mark>', to - 6)) to -= 6;
  let out = html.slice(from, to).trim();
  if ((out.match(/<mark>/g) ?? []).length > (out.match(/<\/mark>/g) ?? []).length) out += '</mark>';
  return lead + out + tail;
}

/**
 * The excerpt to show for a result: for a Chinese query, the page text
 * around the longest piece of the query it holds as a phrase, with that
 * phrase marked; otherwise (or with no such phrase) Pagefind's excerpt,
 * trimmed to boundaries.
 */
export function excerptFor(query: string, r: { content?: string; excerpt: string }): string {
  const q = query.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
  if (hasHan(q) && r.content) {
    const lower = r.content.toLowerCase();
    const phrase = lower.includes(q) ? q : longestSharedRun(q, lower);
    const html = phrase ? phraseExcerpt(r.content, phrase) : '';
    if (html) return html;
  }
  return trimExcerpt(r.excerpt);
}
