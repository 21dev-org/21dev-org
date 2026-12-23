import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { countLabel, groupUpdates, varied, type PageUpdate } from '@/lib/update-groups';
import { updateNotes } from '@/data/update-notes';
import { isShallow } from '../integrations/git-dates.mjs';

const page = (link: string, day: number): PageUpdate => ({
  title: link,
  description: '',
  link,
  pubDate: new Date(Date.UTC(2026, 11, day)),
});
const shas: Record<string, string> = {};
const commitOf = (p: PageUpdate) => (shas[p.link] ? { sha: shas[p.link], type: 'fix' } : undefined);
const many = (sha: string, n: number, day: number) =>
  Array.from({ length: n }, (_, i) => {
    const link = `/${sha}/${i}/`;
    shas[link] = sha;
    return page(link, day);
  });

describe('groupUpdates', () => {
  it('collapses four or more pages of one commit and keeps date order', () => {
    const items = [...many('bulk', 4, 20), page('/post/', 18), ...many('small', 3, 10)];
    const out = groupUpdates(items, commitOf);
    expect(out.map((e) => e.kind)).toEqual(['bulk', 'page', 'page', 'page', 'page']);
    expect(out[0].kind === 'bulk' && out[0].items).toHaveLength(4);
  });

  it('never merges pages whose commit is unknown', () => {
    const items = Array.from({ length: 6 }, (_, i) => page(`/u${i}/`, 5));
    expect(groupUpdates(items, commitOf)).toHaveLength(6);
  });

  it('loses no page', () => {
    const items = [...many('a', 9, 9), ...many('b', 2, 8), ...many('c', 5, 7)];
    const n = groupUpdates(items, commitOf).flatMap((e) =>
      e.kind === 'bulk' ? e.items : [e.item]
    );
    expect(n).toHaveLength(items.length);
  });
});

describe('varied', () => {
  it('takes at most two pages per commit', () => {
    const items = [...many('x', 8, 9), ...many('y', 8, 8), page('/z/', 7)];
    expect(varied(items, commitOf, 6).map((i) => i.link)).toEqual([
      '/x/0/',
      '/x/1/',
      '/y/0/',
      '/y/1/',
      '/z/',
    ]);
  });
});

describe('countLabel', () => {
  it('names one section, or lists several by size', () => {
    expect(countLabel(['學習', '學習'])).toBe('學習 2 頁');
    expect(countLabel(['BIP', 'Nostr', 'Nostr'])).toBe('3 個頁面（Nostr 2、BIP 1）');
  });
});

describe('updateNotes', () => {
  it('is keyed by full SHAs of commits in this history', () => {
    const keys = Object.keys(updateNotes);
    expect(keys.filter((k) => !/^[0-9a-f]{40}$/.test(k))).toEqual([]);
    if (isShallow()) return;
    const known = new Set(
      execFileSync('git', ['rev-list', 'HEAD'], { encoding: 'utf8' }).split('\n')
    );
    expect(keys.filter((k) => !known.has(k))).toEqual([]);
  });
});
