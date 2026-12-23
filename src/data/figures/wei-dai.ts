import type { Figure } from './types';

const fetched = '2026-12-09';
const HOME = 'https://www.weidai.com/';
const BMONEY = 'https://www.weidai.com/bmoney.txt';
const WHITEPAPER = 'https://nakamotoinstitute.org/library/bitcoin/';

export const figure: Figure = {
  slug: 'wei-dai',
  name: 'Wei Dai',
  group: 'pioneer',
  tagline: 'b-money 的提出者，比特幣白皮書第一篇參考文獻的作者。',
  summary:
    'Wei Dai 在 1998 年提出 b-money：一群無法追蹤的數位化名彼此以貨幣付款、並在沒有外部協助下執行合約的方案。2008 年的比特幣白皮書把 b-money 列為第一篇參考文獻。Wei Dai 也是 Crypto++ 發行套件的版權人。',
  roles: [
    {
      label: 'b-money 提出者',
      asOf: '2026-12-09',
      source: {
        url: HOME,
        quote:
          'b-money , a scheme for a group of untraceable digital pseudonyms to pay each other with money and to enforce contracts amongst themselves without outside help',
        fetched,
      },
    },
    {
      label: 'Crypto++ 發行套件版權人（Compilation Copyright）',
      org: 'Crypto++',
      asOf: '2019',
      source: {
        url: 'https://raw.githubusercontent.com/weidai11/cryptopp/master/License.txt',
        quote: 'Compilation Copyright (c) 1995-2019 by Wei Dai.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '1998',
      kind: 'publication',
      event: '發表 b-money（weidai.com/bmoney.txt）。',
      source: {
        url: WHITEPAPER,
        quote: 'W. Dai, "b-money," http://www.weidai.com/bmoney.txt , 1998.',
        fetched,
      },
    },
    {
      date: '2008-10-31',
      kind: 'event',
      event: '中本聰的比特幣白皮書將 b-money 列為第一篇參考文獻。',
      source: {
        url: WHITEPAPER,
        quote: 'References W. Dai, "b-money," http://www.weidai.com/bmoney.txt , 1998.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'b-money', url: BMONEY, kind: 'article', year: '1998' },
    { title: 'Crypto++', url: 'https://github.com/weidai11/cryptopp', kind: 'software' },
  ],
  links: [
    { label: '個人網站 weidai.com', url: HOME },
    { label: '比特幣白皮書（Satoshi Nakamoto Institute）', url: WHITEPAPER, archive: true },
  ],
  knowsAbout: ['b-money', 'Cryptography', 'Crypto++', 'Digital cash'],
};
