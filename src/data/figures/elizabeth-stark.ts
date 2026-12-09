import type { Figure } from './types';

const fetched = '2026-12-09';
const TETHER = 'https://lightning.engineering/posts/2025-01-30-Tether-on-Lightning/';
const CC = 'https://www.coincenter.org/education/key-concepts/lightning-network/';

export const figure: Figure = {
  slug: 'elizabeth-stark',
  name: 'Elizabeth Stark',
  group: 'lightning',
  tagline: 'Lightning Labs 共同創辦人兼 CEO。',
  summary:
    'Elizabeth Stark 是閃電網路公司 Lightning Labs 的共同創辦人兼 CEO。曾在 Stanford 與 Yale 任教。2016 年為 Coin Center 撰寫閃電網路的介紹文章，該文的作者介紹稱 Elizabeth Stark 為 Coin Center Fellow。2025 年 1 月，Elizabeth Stark 在 Lightning Labs 部落格署名宣布 Tether 將把 USDT 帶到比特幣，支援鏈上交易與閃電網路。',
  roles: [
    {
      label: '共同創辦人兼 CEO',
      org: 'Lightning Labs',
      current: true,
      source: {
        url: 'https://lightning.engineering/team/',
        quote: 'Elizabeth Stark CEO and Co-Founder',
        fetched,
      },
    },
    {
      label: 'Fellow',
      org: 'Coin Center',
      asOf: '2016-09-15',
      source: {
        url: CC,
        quote:
          'Elizabeth Stark is a Coin Center Fellow, Co-founder of Lightning Labs, and former lecturer at Yale University.',
        fetched,
      },
    },
    {
      label: '授課（peer-to-peer 技術、隱私、開源軟體）',
      org: 'Stanford、Yale',
      ended: true,
      source: {
        url: TETHER,
        quote:
          'She taught at Stanford and Yale where her students studied peer-to-peer technology, privacy, open source software, and memes.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016-09-15',
      kind: 'publication',
      event: '為 Coin Center 撰寫介紹閃電網路的文章〈Lightning Network〉。',
      source: {
        url: CC,
        quote: 'Lightning Network by Elizabeth Stark September 15, 2016',
        fetched,
      },
    },
    {
      date: '2025-01-30',
      kind: 'event',
      event:
        '在 Lightning Labs 部落格署名宣布 Tether 將把 USDT 帶到比特幣，支援鏈上交易與閃電網路。',
      source: {
        url: TETHER,
        quote:
          'Elizabeth Stark January 30, 2025 Today we are excited to announce that Tether is bringing USDT to bitcoin , with both on-chain transactions and Lightning Network support.',
        fetched,
      },
    },
  ],
  works: [{ title: 'Lightning Network（Coin Center）', url: CC, kind: 'article', year: '2016' }],
  links: [
    {
      label: 'Coin Center 作者頁',
      url: 'https://www.coincenter.org/people/elizabeth-stark/',
      archive: true,
    },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Lightning Labs'],
};
