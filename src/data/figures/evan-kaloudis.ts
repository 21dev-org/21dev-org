import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'evan-kaloudis',
  name: 'Evan Kaloudis',
  group: 'wallet',
  tagline: '創辦比特幣與閃電網路行動錢包 ZEUS，目前主要從事 ZEUS 的開發。',
  summary:
    'ZEUS 部落格 2025 年的文章稱 Evan Kaloudis 為行動錢包 ZEUS 的創辦人；ZEUS 的授權檔將 2019 年的著作權列在 Evan Kaloudis 名下。Evan Kaloudis 在自己的 GitHub Sponsors 頁面表示主要從事 ZEUS 的開發，也在 ZEUS 部落格撰寫版本公告，例如 2023 年的 ZEUS v0.8.0。',
  roles: [
    {
      label: '創辦人',
      org: 'ZEUS',
      asOf: '2025-12-01',
      source: {
        url: 'https://zeusln.com/blog/zeus-lightning-wallet-featured-in-bitcoin-news-interview/',
        quote: 'ZEUS founder Evan Kaloudis recently sat down with Bitcoin News',
        fetched,
      },
    },
    {
      label: '開發者',
      org: 'ZEUS',
      current: true,
      source: {
        url: 'https://github.com/sponsors/kaloudis',
        quote:
          'Working on Bitcoin-related projects, first and foremost, the Bitcoin mobile wallet ZEUS .',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'work',
      event:
        'ZEUS（Bitcoin Lightning Network Mobile App）授權檔的著作權標示為 2019 年、Evan Kaloudis。',
      source: {
        url: 'https://raw.githubusercontent.com/ZeusLN/zeus/master/LICENSE',
        quote: 'Zeus -- Bitcoin Lightning Network Mobile App * * Copyright (C) 2019, Evan Kaloudis',
        fetched,
      },
    },
    {
      date: '2023-12-04',
      kind: 'publication',
      event: '在 ZEUS 部落格發表 ZEUS v0.8.0 的發布公告。',
      source: {
        url: 'https://zeusln.com/blog/new-release-zeus-v0-8-0/',
        quote: 'New release: ZEUS v0.8.0 Evan Kaloudis Dec 4, 2023',
        fetched,
      },
    },
    {
      date: '2025-12-01',
      kind: 'event',
      event: 'ZEUS 部落格發文，介紹 ZEUS 創辦人 Evan Kaloudis 近期接受 Bitcoin News 的訪談。',
      source: {
        url: 'https://zeusln.com/blog/zeus-lightning-wallet-featured-in-bitcoin-news-interview/',
        quote: 'ZEUS founder Evan Kaloudis recently sat down with Bitcoin News',
        fetched,
      },
    },
  ],
  works: [{ title: 'ZEUS', url: 'https://github.com/ZeusLN/zeus', kind: 'software' }],
  links: [
    { label: 'GitHub（kaloudis）', url: 'https://github.com/kaloudis' },
    { label: 'X（@evankaloudis）', url: 'https://x.com/evankaloudis' },
    { label: 'ZEUS 官網 zeusln.com', url: 'https://zeusln.com' },
    { label: 'ZEUS 部落格作者頁', url: 'https://zeusln.com/blog/author/evan/', archive: true },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Mobile wallets', 'LND', 'Core Lightning'],
};
