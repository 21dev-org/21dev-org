import { describe, it, expect } from 'vitest';
import {
  leadingTitleMatches,
  rankResults,
  scoreResult,
  isListPage,
  normalize,
  titleMatches,
  aliasesIn,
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

  it('ranks a page titled with a long sub-term of a Chinese query first', () => {
    // 「閃電通道儲備金」: Pagefind's own top results only share characters.
    const list = [
      { url: '/learn/lightning/', title: '閃電網路', excerpt: '閃電通道怎麼開' },
      { url: '/glossary/lightning-address/', title: '閃電地址', excerpt: '閃電 地址' },
      { url: '/glossary/routing/', title: '路由', excerpt: '電 道 金' },
      {
        url: '/tech/lightning/channel-capacity/',
        title: '通道容量（Channel Capacity）',
        excerpt: '看儲備金如何讓可用金額變小',
      },
      {
        url: '/tech/lightning/channel-reserve/',
        title: '通道儲備金（Channel Reserve）',
        excerpt: '通道儲備金',
      },
    ];
    const ranked = urls('閃電通道儲備金', list, 5);
    expect(ranked[0]).toBe('/tech/lightning/channel-reserve/');
    // Sharing only single characters ranks below sharing a phrase (the
    // list page /learn/lightning/ is pushed down for being a list page).
    expect(ranked.indexOf('/glossary/routing/')).toBeGreaterThan(
      ranked.indexOf('/glossary/lightning-address/')
    );
    expect(
      leadingTitleMatches('閃電通道儲備金', rankResults('閃電通道儲備金', list)).map((r) => r.url)
    ).toEqual(['/tech/lightning/channel-reserve/']);
  });

  it('counts a short generic sub-term in a title less than the phrase in the text', () => {
    const list = [
      { url: '/glossary/transaction/', title: '交易', excerpt: '一筆交易' },
      { url: '/tech/bitcoin-core/v3-transactions/', title: 'TRUC 交易', excerpt: '交易包 交易包' },
      { url: '/glossary/package-relay/', title: '交易包中繼', excerpt: '交易包' },
    ];
    expect(urls('交易包', list, 3)).toEqual([
      '/glossary/package-relay/',
      '/tech/bitcoin-core/v3-transactions/',
      '/glossary/transaction/',
    ]);
  });

  it('penalises a page that shares only scattered characters with a Chinese query', () => {
    const scattered = scoreResult('時間鎖', { url: '/glossary/a/', title: '鎖', excerpt: '時 間' });
    const phrase = scoreResult('時間鎖', { url: '/glossary/b/', title: '其他', excerpt: '時間' });
    expect(scattered).toBeLessThan(0);
    expect(phrase).toBeGreaterThan(scattered);
  });

  it('treats a title as matching when it holds most of a Chinese query', () => {
    expect(titleMatches('閃電通道儲備金', '通道儲備金（Channel Reserve）')).toBe(true);
    expect(titleMatches('閃電通道儲備金', '閃電網路')).toBe(false);
    expect(titleMatches('閃電發票', '發票')).toBe(false);
    expect(titleMatches('taproot', 'Taproot 升級')).toBe(true);
    expect(titleMatches('taproot', 'Schnorr')).toBe(false);
  });

  it('ranks a glossary entry first when the Chinese query is one of its 又稱 synonyms', () => {
    // Text as Pagefind indexes /glossary/seed-phrase/ (2026-12-23), shortened.
    const seed = {
      url: '/glossary/seed-phrase/',
      title: '助記詞',
      content:
        '錢包 入門 助記詞 Seed Phrase. 又稱：種子詞、恢復詞組、Mnemonic、Recovery Phrase 助記詞是依 BIP 39',
    };
    expect(aliasesIn(normalize(seed.content))).toEqual([
      '種子詞',
      '恢復詞組',
      'mnemonic',
      'recovery phrase',
    ]);
    // The list ends where the body starts, even when the body has 「、」
    // (/glossary/npub/ lists only 「Nostr 公鑰」).
    expect(
      aliasesIn(
        normalize('npub. 又稱：Nostr 公鑰 Nostr 協定一律用十六進位表示公鑰，但公鑰、私鑰、事件 ID')
      )
    ).toEqual(['nostr']);
    const list = [
      {
        url: '/tech/lightning/node-operation/',
        title: '節點營運（Node Operation）',
        content: '種子詞 種子詞 種子詞 種子詞 種子詞',
      },
      { url: '/bips/bip-0039/', title: 'BIP-39: 助記詞生成確定性金鑰', content: '種子 詞' },
      seed,
    ];
    expect(urls('種子詞', list, 1)).toEqual(['/glossary/seed-phrase/']);
    expect(leadingTitleMatches('種子詞', rankResults('種子詞', list)).map((r) => r.url)).toEqual([
      '/glossary/seed-phrase/',
    ]);
    // Latin queries are not matched against synonyms.
    expect(scoreResult('mnemonic', seed)).toBeLessThan(scoreResult('種子詞', seed));
    expect(aliasesIn('沒有同義詞的頁面')).toEqual([]);
  });
});
