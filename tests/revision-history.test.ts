import { describe, expect, it } from 'vitest';
import {
  commitType,
  gitDates,
  gitFirstDates,
  gitRevisions,
  isShallow,
  parseLog,
} from '../integrations/git-dates.mjs';
import { revisionDay, revisionLabel } from '../src/lib/updated';

type Rev = { date: string; sha: string; type: string };
const RS = '\x1e';
const sha = (c: string) => c.repeat(40);
const commit = (date: string, s: string, subject: string, files: string[]) =>
  `${RS}${date} ${s} ${subject}\n\n${files.join('\n')}\n`;

// newest first, as `git log` prints it
const LOG = [
  commit('2026-12-20T10:00:00+08:00', sha('a'), 'style: prettier sweep', [
    'p/a.astro',
    'p/b.astro',
  ]),
  commit('2026-12-18T23:30:00+08:00', sha('b'), 'fix(learn): block timestamps', ['p/a.astro']),
  commit('2026-12-10T09:00:00+08:00', sha('c'), 'mass rename of terms', ['p/a.astro', 'p/b.astro']),
  commit('2026-12-05T09:00:00+08:00', sha('d'), 'feat: add page b', ['p/b.astro']),
  commit('2026-12-01T09:00:00+08:00', sha('e'), 'content(blog)!: first draft', ['p/a.astro']),
  commit('2026-11-30T09:00:00+08:00', sha('f'), 'style(home): spacing', ['p/c.astro']),
].join('');

describe('parseLog', () => {
  const revs = parseLog(LOG, new Set([sha('c')]));

  it('lists substantive revisions newest first, skipping style and ignored commits', () => {
    expect(revs.get('p/a.astro')!.map((r: Rev) => r.sha)).toEqual([sha('b'), sha('e')]);
    expect(revs.get('p/b.astro')!.map((r: Rev) => r.sha)).toEqual([sha('d')]);
  });

  it('leaves out files touched only by skipped commits', () => {
    expect(revs.has('p/c.astro')).toBe(false);
  });

  it('keeps the date, full SHA and type but never the subject', () => {
    const top = revs.get('p/a.astro')![0];
    expect(top).toEqual({ date: '2026-12-18T23:30:00+08:00', sha: sha('b'), type: 'fix' });
    expect(JSON.stringify([...revs])).not.toMatch(/timestamps|first draft|add page/);
  });

  it('is empty for empty output (no git, or nothing matched)', () => {
    expect(parseLog('').size).toBe(0);
  });

  it('keeps every revision so the page can show the count and cap the list', () => {
    const many = Array.from({ length: 12 }, (_, i) =>
      commit(
        `2026-10-${String(28 - i).padStart(2, '0')}T00:00:00Z`,
        sha(i.toString(16)),
        'fix: x',
        ['p/m.astro']
      )
    ).join('');
    const list = parseLog(many).get('p/m.astro')!;
    expect(list).toHaveLength(12);
    expect(list.slice(0, 8).map((r: Rev) => r.date.slice(8, 10))).toEqual([
      '28',
      '27',
      '26',
      '25',
      '24',
      '23',
      '22',
      '21',
    ]);
  });
});

describe('commitType', () => {
  it('reads the conventional prefix, with or without scope or !', () => {
    expect(commitType('fix(learn): x')).toBe('fix');
    expect(commitType('feat: x')).toBe('feat');
    expect(commitType('content(blog)!: x')).toBe('content');
    expect(commitType('Trust: x')).toBe('trust');
  });
  it('is empty when there is no prefix', () => {
    expect(commitType('fixes from review 7: x')).toBe('');
    expect(commitType('Merge branch main')).toBe('');
    expect(commitType('')).toBe('');
  });
});

describe('revisionLabel', () => {
  it('maps types to Chinese labels', () => {
    expect(revisionLabel('fix')).toBe('更正');
    expect(revisionLabel('feat')).toBe('新增內容');
    expect(revisionLabel('content')).toBe('內容增修');
    expect(revisionLabel('trust')).toBe('來源與出處');
    expect(revisionLabel('tools')).toBe('工具');
    expect(revisionLabel('perf')).toBe('效能');
    expect(revisionLabel('seo')).toBe('搜尋與索引');
    expect(revisionLabel('search')).toBe('搜尋與索引');
  });
  it('falls back to 修改 for anything else', () => {
    for (const t of ['', 'polish', 'refactor', 'figures', 'constructor', 'toString'])
      expect(revisionLabel(t)).toBe('修改');
  });
});

describe('revisionDay', () => {
  it('uses the UTC day like the 更新於 chip', () => {
    expect(revisionDay('2026-12-18T23:30:00+08:00')).toBe('2026-12-18');
    expect(revisionDay('2026-12-19T03:00:00+08:00')).toBe('2026-12-18');
  });
});

describe('git history (this repo)', () => {
  it('reads last date, first date and revisions from the same git log pass', () => {
    const last: Map<string, string> = gitDates();
    const first: Map<string, string> = gitFirstDates();
    const revs: Map<string, { date: string; sha: string; type: string }[]> = gitRevisions();
    if (!last.size) return; // no git here: pages show no dates at all
    if (isShallow()) {
      // shallow clone: no revision list, the page keeps only its date
      expect(revs.size).toBe(0);
      return;
    }
    expect(revs.size).toBe(last.size);
    for (const [file, list] of revs) {
      expect(last.get(file)).toBe(list[0].date);
      expect(first.get(file)).toBe(list[list.length - 1].date);
      for (const r of list) {
        expect(r.sha).toMatch(/^[0-9a-f]{40}$/);
        expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}T/);
      }
    }
  });
});
