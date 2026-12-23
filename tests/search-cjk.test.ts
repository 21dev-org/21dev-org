import { describe, it, expect } from 'vitest';
import {
  CJK_GATHER,
  cjkSubterms,
  escapeHtml,
  excerptFor,
  gatherHits,
  hanLength,
  hasHan,
  interleaveHits,
  longestSharedRun,
  phraseExcerpt,
  trimExcerpt,
} from '../src/lib/search-cjk';

describe('cjk sub-terms', () => {
  it('lists sub-terms longest first, end-keeping cuts before start-keeping ones', () => {
    const subs = cjkSubterms('閃電通道儲備金', 20);
    expect(subs.slice(0, 4)).toEqual(['電通道儲備金', '閃電通道儲備', '通道儲備金', '閃電通道儲']);
    expect(subs).toContain('儲備金');
    expect(subs).not.toContain('閃電通道儲備金');
    expect(subs.every((s) => s.length >= 2)).toBe(true);
    expect(new Set(subs).size).toBe(subs.length);
    // The default cap keeps every end-keeping and start-keeping cut of a 7-character query.
    const capped = cjkSubterms('閃電通道儲備金');
    expect(capped).toHaveLength(10);
    expect(capped).toEqual(
      expect.arrayContaining(['通道儲備金', '儲備金', '備金', '閃電通道', '閃電'])
    );
  });

  it('ignores Latin text and handles short queries', () => {
    expect(cjkSubterms('taproot')).toEqual([]);
    expect(cjkSubterms('私鑰')).toEqual([]);
    expect(cjkSubterms('Taproot 通道')).toEqual(['通道']);
    expect(hasHan('psbt')).toBe(false);
    expect(hasHan('PSBT 交易')).toBe(true);
    expect(hanLength('BIP 時間鎖')).toBe(3);
  });

  it('finds the longest shared phrase', () => {
    expect(longestSharedRun('閃電通道儲備金', '通道儲備金（channel reserve）')).toBe('通道儲備金');
    expect(longestSharedRun('閃電通道儲備金', '閃電網路的通道')).toBe('閃電');
    expect(longestSharedRun('時間鎖', '時 間 鎖')).toBe('');
    expect(longestSharedRun('時間鎖', '')).toBe('');
  });
});

describe('gathering hits', () => {
  const hit = (id: string) => ({ id });

  it('interleaves lists rank by rank, dedupes and honours caps', () => {
    const a = ['a1', 'a2', 'a3'].map(hit);
    const b = ['b1', 'a1', 'b3'].map(hit);
    expect(interleaveHits([a, b], [3, 2]).map((h) => h.id)).toEqual(['a1', 'b1', 'a2', 'a3']);
  });

  it('searches the sub-terms of a Chinese query and splits first and rest', async () => {
    const asked: string[] = [];
    const search = async (q: string) => {
      asked.push(q);
      return { results: Array.from({ length: 80 }, (_, i) => hit(`${q}#${i}`)) };
    };
    const { first, rest, total } = await gatherHits(search, '閃電通道儲備金');
    expect(asked[0]).toBe('閃電通道儲備金');
    expect(asked).toContain('儲備金');
    expect(total).toBe(80);
    expect(first.map((h) => h.id)).toContain('儲備金#0');
    const firstIds = first.map((h) => h.id);
    expect(firstIds).toContain(`閃電通道儲備金#${CJK_GATHER.firstFull - 1}`);
    expect(firstIds).not.toContain(`閃電通道儲備金#${CJK_GATHER.firstFull}`);
    expect(firstIds).toContain(`儲備金#${CJK_GATHER.firstPerSub - 1}`);
    expect(firstIds).not.toContain(`儲備金#${CJK_GATHER.firstPerSub}`);
    const ids = [...first, ...rest].map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain(`閃電通道儲備金#${CJK_GATHER.totalFull - 1}`);
    expect(ids).not.toContain(`閃電通道儲備金#${CJK_GATHER.totalFull}`);
    expect(ids).toContain(`儲備金#${CJK_GATHER.totalPerSub - 1}`);
    expect(ids).not.toContain(`儲備金#${CJK_GATHER.totalPerSub}`);
  });

  it('keeps a single top-30 batch for Latin queries', async () => {
    const asked: string[] = [];
    const search = async (q: string) => {
      asked.push(q);
      return { results: Array.from({ length: 50 }, (_, i) => hit(`${i}`)) };
    };
    const { first, rest } = await gatherHits(search, 'taproot');
    expect(asked).toEqual(['taproot']);
    expect(first).toHaveLength(30);
    expect(rest).toEqual([]);
  });
});

describe('excerpts', () => {
  const text =
    '比特幣有四種時間鎖：交易層的 nLockTime、nSequence 與腳本層的 CLTV、CSV。看它們怎麼搭配生效，以及 <script> 不會被執行。';

  it('builds an excerpt around the phrase, marks it and escapes the text', () => {
    const html = phraseExcerpt(text, '時間鎖', 4, 60);
    expect(html).toContain('<mark>時間鎖</mark>');
    expect(html).not.toContain('<script>');
    expect(phraseExcerpt(text, '儲備金')).toBe('');
    // starts after a boundary and ends after one
    const long =
      '前文很長很長很長很長，這裡說明時間鎖的用途。後面還有很多很多很多很多很多很多字沒有標點' +
      'x'.repeat(80);
    const ex = phraseExcerpt(long, '時間鎖', 8, 20);
    expect(ex.startsWith('這裡說明')).toBe(true);
    expect(ex.endsWith('用途。')).toBe(true);
  });

  it('marks an ellipsis where no boundary is in reach', () => {
    const solid = 'a'.repeat(50) + '時間鎖' + 'b'.repeat(200);
    const ex = phraseExcerpt(solid, '時間鎖', 10, 20);
    expect(ex.startsWith('…')).toBe(true);
    expect(ex.endsWith('…')).toBe(true);
  });

  it('trims a Pagefind excerpt to boundaries around the first mark', () => {
    const pf =
      'BOLT 2 通道<mark>儲</mark>備金（Channel Reserve） 每方必須留在通道裡的最低餘額，確保廣播舊狀態的';
    // Starts with a whole word (Latin), ends mid-word (Han): only the end moves.
    expect(trimExcerpt(pf, 10)).toBe(
      'BOLT 2 通道<mark>儲</mark>備金（Channel Reserve） 每方必須留在通道裡的最低餘額，'
    );
    // A Han start is cut to the first boundary; no boundary in reach at the end.
    expect(trimExcerpt('階 時<mark>間</mark>鎖 Timelock. 又稱', 20)).toBe(
      '時<mark>間</mark>鎖 Timelock. 又稱…'
    );
    expect(trimExcerpt('no marks here')).toBe('no marks here');
    // never leaves a mark open
    const open = trimExcerpt('前文，<mark>時間鎖</mark>後文後文後文後文 <mark>尾巴', 2);
    expect((open.match(/<mark>/g) ?? []).length).toBe((open.match(/<\/mark>/g) ?? []).length);
  });

  it('picks the phrase excerpt for Chinese queries and Pagefind’s otherwise', () => {
    expect(excerptFor('時間鎖', { content: text, excerpt: 'x' })).toContain('<mark>時間鎖</mark>');
    expect(excerptFor('taproot', { content: text, excerpt: 'a <mark>Taproot</mark> b' })).toBe(
      'a <mark>Taproot</mark> b'
    );
    expect(escapeHtml('<a href="x">&</a>')).toBe('&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
  });
});
