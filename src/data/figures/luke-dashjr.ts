import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'luke-dashjr',
  name: 'Luke Dashjr',
  group: 'core',
  tagline: 'Bitcoin Knots 首席維護者，getblocktemplate 等多份 BIP 的作者。',
  summary:
    'Luke Dashjr（GitHub：luke-jr）是 Bitcoin Knots 的首席維護者。2012 年撰寫了挖礦用的 getblocktemplate 規範（BIP 22、23），2016 年再寫支援 SegWit 的更新版 BIP 145，同年也撰寫了修訂版 BIP 流程（BIP 2）。2015 年 10 月下旬，Luke Dashjr 提出讓 SegWit 以軟分叉方式實作的方法；2017 年與 Shaolin Fry 合著以區塊高度鎖定的版本位元啟用機制 BIP 8。',
  roles: [
    {
      label: '首席維護者',
      org: 'Bitcoin Knots',
      current: true,
      source: {
        url: 'https://bitcoinknots.org/',
        quote:
          'Only Luke Dashjr (lead maintainer of Bitcoin Knots) may send messages to the announce mailing list.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2012-02-28',
      kind: 'publication',
      event: '撰寫的 BIP 22（getblocktemplate - Fundamentals）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0022.mediawiki`,
        quote: 'Title: getblocktemplate - Fundamentals Authors: Luke Dashjr',
        fetched,
      },
    },
    {
      date: '2012-02-28',
      kind: 'publication',
      event: '撰寫的 BIP 23（getblocktemplate - Pooled Mining）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0023.mediawiki`,
        quote: 'Title: getblocktemplate - Pooled Mining Authors: Luke Dashjr',
        fetched,
      },
    },
    {
      date: '2015-10',
      kind: 'work',
      event: '提出以軟分叉方式在比特幣實作 SegWit 的方法。',
      source: {
        url: 'https://bitcoincore.org/en/2016/06/24/segwit-next-steps/',
        quote:
          'In late October 2015, Luke Dashjr described a method that would allow segwit to be implemented in Bitcoin as a soft fork',
        fetched,
      },
    },
    {
      date: '2016-01-30',
      kind: 'publication',
      event: '撰寫的 BIP 145（getblocktemplate Updates for Segregated Witness）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0145.mediawiki`,
        quote: 'Title: getblocktemplate Updates for Segregated Witness Authors: Luke Dashjr',
        fetched,
      },
    },
    {
      date: '2016-02-03',
      kind: 'publication',
      event: '撰寫的 BIP 2（BIP process, revised）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0002.mediawiki`,
        quote: 'Title: BIP process, revised Authors: Luke Dashjr',
        fetched,
      },
    },
    {
      date: '2017-02-01',
      kind: 'publication',
      event: '與 Shaolin Fry 共同撰寫的 BIP 8（Version bits with lock-in by height）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0008.mediawiki`,
        quote: 'Title: Version bits with lock-in by height Authors: Shaolin Fry Luke Dashjr',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Bitcoin Knots', url: 'https://bitcoinknots.org/', kind: 'software' },
    {
      title: 'BIP 22: getblocktemplate - Fundamentals',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0022.mediawiki',
      kind: 'spec',
      year: '2012',
    },
  ],
  bipAuthorNames: ['Luke Dashjr'],
  links: [
    { label: 'GitHub（luke-jr）', url: 'https://github.com/luke-jr' },
    { label: 'X（@lukedashjr）', url: 'https://x.com/lukedashjr' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Knots', 'Bitcoin Core', 'getblocktemplate', 'Mining', 'BIP'],
};
