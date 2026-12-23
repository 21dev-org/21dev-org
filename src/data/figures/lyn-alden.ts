import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://www.lynalden.com/about-lyn-alden/';
const INVEST = 'https://www.lynalden.com/invest-in-bitcoin/';

export const figure: Figure = {
  slug: 'lyn-alden',
  name: 'Lyn Alden',
  group: 'education',
  tagline: '2016 年創立研究公司 Lyn Alden Investment Strategy，著有《Broken Money》。',
  summary:
    'Lyn Alden 2016 年創立研究公司 Lyn Alden Investment Strategy，2017 年 11 月寫下第一篇加密貨幣文章，2020 年初重新研究比特幣。之後陸續撰文討論比特幣的能源使用（2021 年）以及 Bitcoin 與 Nostr 等開放協定（2023 年），並在 2023 年出版《Broken Money》。Lyn Alden 2022 年起擔任創投 Ego Death Capital 的 general partner，2025 年加入 Bakkt 董事會，2026 年共同創立以比特幣作為庫藏、收購並長期持有現金流企業的 Orange Juice。',
  roles: [
    {
      label: '創辦人',
      org: 'Lyn Alden Investment Strategy',
      since: '2016',
      source: {
        url: ABOUT,
        quote: 'In 2016 she founded the research firm Lyn Alden Investment Strategy',
        fetched,
      },
    },
    {
      label: 'General partner',
      org: 'Ego Death Capital',
      since: '2022',
      current: true,
      source: {
        url: ABOUT,
        quote:
          'In 2022 she teamed up with the venture firm Ego Death Capital, where she serves as a general partner.',
        fetched,
      },
    },
    {
      label: '董事',
      org: 'Bakkt',
      since: '2025',
      source: {
        url: ABOUT,
        quote: 'In 2025 she joined the board of directors of Bakkt',
        fetched,
      },
    },
    {
      label: '共同創辦人',
      org: 'Orange Juice',
      since: '2026',
      source: {
        url: ABOUT,
        quote: 'Also in 2026 she co-founded Orange Juice',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016',
      kind: 'role',
      event: '創立研究公司 Lyn Alden Investment Strategy。',
      source: {
        url: ABOUT,
        quote: 'In 2016 she founded the research firm Lyn Alden Investment Strategy',
        fetched,
      },
    },
    {
      date: '2017-11',
      kind: 'publication',
      event: '發表第一篇關於加密貨幣的文章。',
      source: {
        url: INVEST,
        quote: 'I wrote my first article on cryptocurrencies back in November 2017',
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'event',
      event: '重新研究比特幣，轉為看多。',
      source: {
        url: INVEST,
        quote: 'In early 2020, I revisited Bitcoin and became bullish.',
        fetched,
      },
    },
    {
      date: '2020-07-16',
      kind: 'publication',
      event: '發表〈3 Reasons I’m Investing in Bitcoin〉。',
      source: { url: INVEST, quote: 'Originally published: July 16, 2020', fetched },
    },
    {
      date: '2021-08',
      kind: 'publication',
      event: '發表〈Bitcoin’s Energy Usage Isn’t a Problem. Here’s Why.〉，討論比特幣的能源使用。',
      source: {
        url: 'https://www.lynalden.com/bitcoin-energy/',
        quote: 'Originally published: August 2021, updated January 2023',
        fetched,
      },
    },
    {
      date: '2022',
      kind: 'role',
      event: '加入創投 Ego Death Capital，擔任 general partner。',
      source: {
        url: ABOUT,
        quote:
          'In 2022 she teamed up with the venture firm Ego Death Capital, where she serves as a general partner.',
        fetched,
      },
    },
    {
      date: '2023-04',
      kind: 'publication',
      event:
        '發表〈Implications of Open Monetary and Information Networks〉，談 Bitcoin 與 Nostr 等開放協定。',
      source: {
        url: 'https://www.lynalden.com/open-networks/',
        quote:
          'Today, open monetary protocols (e.g. Bitcoin), as well as the emergence of newer open information protocols (e.g. Nostr)',
        fetched,
      },
    },
    {
      date: '2023-08',
      kind: 'publication',
      event: '出版《Broken Money》。',
      source: {
        url: 'https://www.lynalden.com/broken-money/',
        quote: 'I’m excited to announce that my new book, Broken Money, is now available.',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'role',
      event: '加入 Bakkt 董事會。',
      source: { url: ABOUT, quote: 'In 2025 she joined the board of directors of Bakkt', fetched },
    },
    {
      date: '2026',
      kind: 'role',
      event: '共同創立以比特幣作為庫藏的控股公司 Orange Juice。',
      source: {
        url: ABOUT,
        quote:
          'Also in 2026 she co-founded Orange Juice, a company that acquires, improves, and permanently holds cash-flowing businesses, backed by a bitcoin treasury.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Broken Money',
      url: 'https://www.lynalden.com/broken-money/',
      kind: 'book',
      year: '2023',
    },
    { title: '3 Reasons I’m Investing in Bitcoin', url: INVEST, kind: 'article', year: '2020' },
    {
      title: 'Bitcoin’s Energy Usage Isn’t a Problem. Here’s Why.',
      url: 'https://www.lynalden.com/bitcoin-energy/',
      kind: 'article',
      year: '2021',
    },
  ],
  links: [{ label: '個人網站 lynalden.com', url: 'https://www.lynalden.com/' }],
  knowsAbout: ['Bitcoin', 'Macroeconomics', 'Monetary history', 'Investment research'],
};
