import type { Figure } from './types';

const fetched = '2026-12-09';
const PR = 'https://github.com/mempool/mempool/pull';

export const figure: Figure = {
  slug: 'mononaut',
  name: 'mononaut',
  pseudonymous: true,
  group: 'wallet',
  tagline: 'mempool 開源專案的核心貢獻者，提交過預估區塊視覺化等功能。',
  summary:
    'mononaut 以化名活動，是 mempool 開源專案的核心貢獻者。2022 年為 mempool 提交預估區塊視覺化功能，2023 年提交 Mempool Goggles 的圖示、說明與 FAQ，2025 年也提交〈standardize v30 op_return policy〉這項修改。',
  roles: [
    {
      label: '核心貢獻者',
      org: 'mempool',
      current: true,
      source: {
        url: 'https://mempool.space/api/v1/contributors',
        quote: '"name":"mononaut","core_constributor":true',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2022-06-01',
      kind: 'work',
      event:
        '向 mempool 提出預估區塊視覺化（Projected block visualization）的 pull request（#1774）。',
      source: {
        url: `${PR}/1774`,
        quote: 'Feature: Projected block visualization by mononaut · Pull Request #1774',
        fetched,
      },
    },
    {
      date: '2023-12-15',
      kind: 'work',
      event: '向 mempool 提出 Mempool Goggles 圖示、說明與 FAQ 的 pull request（#4506）。',
      source: {
        url: `${PR}/4506`,
        quote: 'Mempool Goggles icon, tooltip, FAQ by mononaut · Pull Request #4506',
        fetched,
      },
    },
    {
      date: '2025-11-02',
      kind: 'work',
      event: '向 mempool 提出〈standardize v30 op_return policy〉pull request（#6095）。',
      source: {
        url: `${PR}/6095`,
        quote: 'standardize v30 op_return policy by mononaut · Pull Request #6095',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Bitfeed', url: 'https://github.com/bitfeed-project/bitfeed', kind: 'software' },
    { title: 'mempool', url: 'https://github.com/mempool/mempool', kind: 'software' },
  ],
  links: [
    { label: '個人網站（Monospace）', url: 'https://monospace.live/' },
    { label: 'GitHub（mononaut）', url: 'https://github.com/mononaut' },
    { label: 'X（@mononautical）', url: 'https://x.com/mononautical' },
  ],
  knowsAbout: ['Bitcoin', 'Mempool', 'Block explorer', 'Data visualization'],
};
