/**
 * Groups the 最近更新 list by commit. One commit can touch dozens of pages; as
 * separate entries they push everything else out of the feed, so four or more
 * pages changed together become one entry that says what changed.
 * Kept free of astro:content so vitest can cover it.
 */

export interface PageUpdate {
  title: string;
  description: string;
  link: string;
  pubDate: Date;
}

/** The commit a page's date comes from. */
export interface CommitRef {
  sha: string;
  type: string;
}

export type UpdateEntry<T extends PageUpdate = PageUpdate> =
  | { kind: 'page'; pubDate: Date; item: T }
  | { kind: 'bulk'; pubDate: Date; sha: string; type: string; items: T[] };

/** Pages changed by one commit before they collapse into a single entry. */
export const BULK_MIN = 4;

type CommitOf<T> = (item: T) => CommitRef | undefined;

/** Entries newest first; pages of one commit collapse when there are `min` or more. */
export function groupUpdates<T extends PageUpdate>(
  items: T[],
  commitOf: CommitOf<T>,
  min = BULK_MIN
): UpdateEntry<T>[] {
  const bySha = new Map<string, T[]>();
  for (const item of items) {
    const sha = commitOf(item)?.sha;
    if (sha) bySha.set(sha, [...(bySha.get(sha) ?? []), item]);
  }
  const done = new Set<string>();
  const out: UpdateEntry<T>[] = [];
  for (const item of items) {
    const commit = commitOf(item);
    const group = commit ? bySha.get(commit.sha)! : [];
    if (!commit || group.length < min) {
      out.push({ kind: 'page', pubDate: item.pubDate, item });
    } else if (!done.has(commit.sha)) {
      done.add(commit.sha);
      out.push({ kind: 'bulk', pubDate: item.pubDate, ...commit, items: group });
    }
  }
  return out.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}

/** The newest `limit` pages, with at most `perCommit` from any one commit. */
export function varied<T extends PageUpdate>(
  items: T[],
  commitOf: CommitOf<T>,
  limit: number,
  perCommit = 2
): T[] {
  const used = new Map<string, number>();
  const out: T[] = [];
  for (const item of items) {
    if (out.length === limit) break;
    const sha = commitOf(item)?.sha;
    const n = sha ? (used.get(sha) ?? 0) : 0;
    if (n >= perCommit) continue;
    if (sha) used.set(sha, n + 1);
    out.push(item);
  }
  return out;
}

/** 「8 個頁面（學習 5、Nostr 3）」, or 「學習 8 頁」 when all are in one section. */
export function countLabel(sections: string[]): string {
  const n = new Map<string, number>();
  for (const s of sections) n.set(s, (n.get(s) ?? 0) + 1);
  const parts = [...n].sort((a, b) => b[1] - a[1]).map(([s, c]) => `${s} ${c}`);
  return parts.length === 1 ? `${parts[0]} 頁` : `${sections.length} 個頁面（${parts.join('、')}）`;
}
