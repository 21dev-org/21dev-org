import type { Figure } from './types';

const fetched = '2026-12-09';
const SNI_AUTHOR = 'https://nakamotoinstitute.org/authors/pierre-rochard/';
const RIOT =
  'https://riotplatforms.com/riot-blockchain-announces-july-2022-production-and-operations-updates';

export const figure: Figure = {
  slug: 'pierre-rochard',
  name: 'Pierre Rochard',
  group: 'education',
  tagline:
    '在 Satoshi Nakamoto Institute 發表〈Speculative Attack〉等比特幣文章，2022 年獲 Riot Blockchain 聘為研究副總裁。',
  summary:
    'Pierre Rochard 在 Satoshi Nakamoto Institute 網站發表多篇比特幣文章，包括 2014 年的〈Speculative Attack〉與 2024 年與 Allen Farrington 合寫的續篇；該機構 2016 年的網頁將其列為董事會 Treasurer。2022 年 Riot Blockchain 宣布聘請曾任 Kraken 比特幣產品經理的 Pierre Rochard 擔任研究副總裁（Vice President of Research）。',
  roles: [
    {
      label: '董事會 Treasurer',
      org: 'Satoshi Nakamoto Institute',
      asOf: '2016-11-26',
      source: {
        url: 'https://web.archive.org/web/20161126155259/http://nakamotoinstitute.org/about/',
        quote:
          'The Board Michael Goldstein President Daniel Krawisz Director of Research Pierre Rochard Treasurer',
        fetched,
      },
    },
    {
      label: '比特幣產品經理（Product Manager for Bitcoin）',
      org: 'Kraken',
      ended: true,
      source: {
        url: RIOT,
        quote: 'Mr. Rochard was most recently Product Manager for Bitcoin at Kraken',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014-07-04',
      kind: 'publication',
      event: '在 Satoshi Nakamoto Institute 網站發表〈Speculative Attack〉。',
      source: {
        url: 'https://nakamotoinstitute.org/mempool/speculative-attack/',
        quote: 'Speculative Attack Pierre Rochard July 4, 2014',
        fetched,
      },
    },
    {
      date: '2018-07-08',
      kind: 'publication',
      event: '發表〈Bitcoin Governance〉。',
      source: {
        url: SNI_AUTHOR,
        quote: 'Bitcoin Governance Pierre Rochard • July 8, 2018',
        fetched,
      },
    },
    {
      date: '2022-08-03',
      kind: 'role',
      event:
        'Riot Blockchain 宣布聘請已在其顧問委員會任職三年多的 Pierre Rochard 擔任研究副總裁（Vice President of Research）。',
      source: {
        url: RIOT,
        quote:
          'The Company is pleased to announce the hiring of Pierre Rochard, who has served on Riot’s advisory board for over 3 years, as Vice President of Research.',
        fetched,
      },
    },
    {
      date: '2024-07-04',
      kind: 'publication',
      event: '與 Allen Farrington 合寫並發表〈Speculative Attack, Season 2〉。',
      source: {
        url: SNI_AUTHOR,
        quote: 'Speculative Attack, Season 2 Allen Farrington and Pierre Rochard • July 4, 2024',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Speculative Attack',
      url: 'https://nakamotoinstitute.org/mempool/speculative-attack/',
      kind: 'article',
      year: '2014',
    },
    {
      title: 'Speculative Attack, Season 2（與 Allen Farrington 合著）',
      url: 'https://nakamotoinstitute.org/mempool/speculative-attack-season-2/',
      kind: 'article',
      year: '2024',
    },
    { title: 'Satoshi Nakamoto Institute 作者頁', url: SNI_AUTHOR, kind: 'site' },
  ],
  links: [
    { label: 'GitHub（PierreRochard）', url: 'https://github.com/PierreRochard' },
    { label: 'X（@BitcoinPierre）', url: 'https://x.com/BitcoinPierre' },
    { label: 'Satoshi Nakamoto Institute 作者頁', url: SNI_AUTHOR, archive: true },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin economics', 'Bitcoin mining'],
};
