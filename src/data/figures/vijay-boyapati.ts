import type { Figure } from './types';

const fetched = '2026-12-09';
const NI = 'https://nakamotoinstitute.org/mempool/the-bullish-case-for-bitcoin/';
const BTC23 = 'https://2023.b.tc/speakers/vijay-boyapati';

export const figure: Figure = {
  slug: 'vijay-boyapati',
  name: 'Vijay Boyapati',
  group: 'education',
  tagline: '〈The Bullish Case for Bitcoin〉一文的作者。',
  summary:
    'Vijay Boyapati 2011 年開始接觸比特幣，2018 年 2 月在個人 Medium 部落格發表〈The Bullish Case for Bitcoin〉，這篇文章後來也收錄在 Satoshi Nakamoto Institute 網站。',
  roles: [
    {
      label: '〈The Bullish Case for Bitcoin〉作者',
      asOf: '2018-02-26',
      source: {
        url: NI,
        quote:
          "The Bullish Case for Bitcoin Vijay Boyapati February 26, 2018 First published on Vijay Boyapati's Medium blog",
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2011',
      kind: 'event',
      event: '開始接觸比特幣。',
      source: {
        url: BTC23,
        quote: 'Discovering Bitcoin in 2011, Vijay quickly went down the Bitcoin rabbit hole.',
        fetched,
      },
    },
    {
      date: '2018-02-26',
      kind: 'publication',
      event: '在個人 Medium 部落格發表〈The Bullish Case for Bitcoin〉。',
      source: {
        url: NI,
        quote:
          "The Bullish Case for Bitcoin Vijay Boyapati February 26, 2018 First published on Vijay Boyapati's Medium blog",
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'The Bullish Case for Bitcoin',
      url: NI,
      kind: 'article',
      year: '2018',
    },
  ],
  links: [
    { label: 'Satoshi Nakamoto Institute 轉載', url: NI, archive: true },
    { label: 'Bitcoin 2023 講者介紹', url: BTC23, archive: true },
  ],
  knowsAbout: ['Bitcoin', 'Monetary economics'],
};
