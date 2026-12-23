import { describe, it, expect } from 'vitest';
import {
  leadingTitleMatches,
  rankResults,
  scoreResult,
  isListPage,
  normalize,
} from '../src/lib/search-rank';

/**
 * Fixed result lists: URLs, titles and Pagefind's order as the production
 * index returned them on 2026-12-23; the excerpts are shortened stand-ins.
 */
const TAPROOT = [
  {
    url: '/videos/taproot-upgrade/',
    title: 'Schnorr 與 Taproot 工作坊導論（Taproot and Schnorr Workshop Intro）',
    excerpt: 'taproot taproot taproot taproot taproot',
  },
  {
    url: '/blog/what-is-taproot/',
    title: 'Taproot 在 Bitcoin Core 裡：每一版支援了什麼',
    excerpt: 'Taproot 在 Bitcoin Core',
  },
  { url: '/glossary/taproot/', title: 'Taproot', excerpt: 'Taproot 是 2021 年啟用的軟分叉' },
  { url: '/videos/', title: '影片資源', excerpt: 'Taproot 工作坊' },
  { url: '/tech/lightning/taproot-channels/', title: 'Taproot 通道', excerpt: 'Taproot 通道' },
  { url: '/notable-figures/aj-towns/', title: 'Anthony Towns', excerpt: 'Taproot 的共同作者' },
  { url: '/learn/advanced/taproot/', title: 'Taproot 升級', excerpt: 'Taproot 升級' },
  { url: '/bips/bip-0341/', title: 'BIP-341: Taproot: SegWit 版本 1 花費規則', excerpt: 'Taproot' },
  { url: '/blog/', title: '文章', excerpt: 'Taproot' },
  { url: '/learn/advanced/', title: '進階', excerpt: 'Taproot' },
];

const SILENT = [
  { url: '/glossary/silent-payments/', title: '靜默支付', excerpt: '靜默支付（BIP-352）' },
  {
    url: '/learn/advanced/silent-payments/',
    title: 'Silent Payments 靜默支付',
    excerpt: '靜默支付',
  },
  { url: '/tech/nostr/nip-51/', title: 'NIP-51 列表', excerpt: '靜態 支付' },
  {
    url: '/tech/bitcoin-core/silent-payments/',
    title: '靜默支付（Silent Payments）',
    excerpt: '靜默支付',
  },
  {
    url: '/tech/lightning/async-payments/',
    title: '非同步支付（Async Payments）',
    excerpt: '支付',
  },
  { url: '/bips/bip-0352/', title: 'BIP-352: 靜默支付（Silent Payments）', excerpt: '靜默支付' },
  { url: '/updates/', title: '最近更新', excerpt: '靜默支付' },
];

const MEMPOOL = [
  { url: '/tech/nostr/nip-84/', title: 'NIP-84 精選標記', excerpt: '記 憶' },
  { url: '/bips/bip-0039/', title: 'BIP-39: 助記詞生成確定性金鑰', excerpt: '助記詞' },
  { url: '/glossary/mempool/', title: '記憶池', excerpt: '記憶池是節點暫存未確認交易的地方' },
  { url: '/glossary/cluster-mempool/', title: '叢集記憶池', excerpt: '叢集記憶池' },
  { url: '/tech/bitcoin-core/mempool/', title: '記憶池（Mempool）', excerpt: '記憶池' },
];

const urls = (q: string, list: { url: string }[], n = 3) =>
  rankResults(q, list as never[])
    .slice(0, n)
    .map((r: { url: string }) => r.url);

describe('search ranking', () => {
  it('puts the Taproot explainers above the transcript and list pages', () => {
    expect(urls('taproot', TAPROOT)).toEqual([
      '/glossary/taproot/',
      '/learn/advanced/taproot/',
      '/bips/bip-0341/',
    ]);
    const all = urls('taproot', TAPROOT, TAPROOT.length);
    expect(all.indexOf('/videos/taproot-upgrade/')).toBeGreaterThan(
      all.indexOf('/tech/lightning/taproot-channels/')
    );
    expect(all.slice(-3).sort()).toEqual(['/blog/', '/learn/advanced/', '/videos/']);
  });

  it('is case-insensitive and ignores surrounding or full-width spacing', () => {
    expect(urls('TapRoot', TAPROOT)).toEqual(urls('taproot', TAPROOT));
    expect(urls('  ｔａｐｒｏｏｔ ', TAPROOT)).toEqual(urls('taproot', TAPROOT));
  });

  it('ranks CJK exact titles first and lifts pages sharing their slug', () => {
    expect(urls('靜默支付', SILENT, 4)).toEqual([
      '/glossary/silent-payments/',
      '/tech/bitcoin-core/silent-payments/',
      '/learn/advanced/silent-payments/',
      '/bips/bip-0352/',
    ]);
    expect(urls('記憶池', MEMPOOL, 2)).toEqual([
      '/glossary/mempool/',
      '/tech/bitcoin-core/mempool/',
    ]);
  });

  it('orders exact title > title contains > slug > content', () => {
    const list = [
      { url: '/glossary/other/', title: '其他', excerpt: 'psbt' },
      { url: '/tech/bitcoin-core/psbt/', title: '部分簽章交易', excerpt: '' },
      { url: '/bips/bip-0370/', title: 'BIP-370: PSBT 版本 2', excerpt: '' },
      { url: '/glossary/psbt/', title: 'PSBT', excerpt: '' },
    ];
    expect(urls('psbt', list, 4)).toEqual([
      '/glossary/psbt/',
      '/bips/bip-0370/',
      '/tech/bitcoin-core/psbt/',
      '/glossary/other/',
    ]);
  });

  it('keeps Pagefind order for ties and does not mutate the input', () => {
    const list = [
      { url: '/tech/lightning/htlc-limits/', title: 'HTLC 限制（HTLC Limits）', excerpt: 'HTLC' },
      { url: '/tech/lightning/htlc-scripts/', title: 'HTLC 腳本（HTLC Scripts）', excerpt: 'HTLC' },
    ];
    const copy = [...list];
    expect(urls('htlc', list, 2)).toEqual([
      '/tech/lightning/htlc-limits/',
      '/tech/lightning/htlc-scripts/',
    ]);
    expect(list).toEqual(copy);
  });

  it('uses content when there is no excerpt, and scores an empty query as 0', () => {
    expect(
      scoreResult('nostr', { url: '/tech/nostr/keys/', title: '金鑰', content: 'Nostr 金鑰' })
    ).toBeGreaterThan(0);
    expect(scoreResult('   ', { url: '/glossary/nostr/', title: 'Nostr' })).toBe(0);
  });

  it('recognises list pages', () => {
    for (const p of ['/', '/glossary/', '/videos/', '/learn/advanced/', '/tech/nostr/'])
      expect(isListPage(p)).toBe(true);
    for (const p of ['/glossary/taproot/', '/videos/taproot-upgrade/', '/bips/bip-0341/'])
      expect(isListPage(p)).toBe(false);
    expect(normalize('Ｓｅｇ  Wit')).toBe('seg wit');
  });

  it('takes the leading run of title matches for the 最相關 group', () => {
    const ranked = rankResults('taproot', TAPROOT);
    expect(leadingTitleMatches('taproot', ranked, 3).map((r) => r.url)).toEqual([
      '/glossary/taproot/',
      '/learn/advanced/taproot/',
      '/bips/bip-0341/',
    ]);
    const best = leadingTitleMatches('taproot', ranked, 10).map((r) => r.url);
    expect(best).not.toContain('/videos/taproot-upgrade/');
    expect(leadingTitleMatches('閃電發票', MEMPOOL)).toEqual([]);
  });
});
