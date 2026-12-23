import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'jack-dorsey',
  name: 'Jack Dorsey',
  group: 'business',
  tagline: '2025 年時任 Block 董事長，曾資助 Btrust、OpenSats 與礦池 OCEAN。',
  summary:
    'Jack Dorsey 2025 年時是 Block 的 Block Head 兼董事長，也多次出資支持比特幣開源開發。2021 年與 Jay-Z 捐出比特幣成立 Btrust，目標是讓比特幣開源開發更去中心化；2023 年透過慈善計畫 #startsmall 捐款給 OpenSats，資助比特幣、nostr 等自由開源專案；同年也領投比特幣礦池 OCEAN 的種子輪，支持其讓比特幣挖礦在全球去中心化的使命。',
  roles: [
    {
      label: 'Block Head 兼董事長',
      org: 'Block',
      asOf: '2025-02-06',
      source: {
        url: 'https://www.silicon.co.uk/press-release/block-names-anthony-eisen-co-founder-of-afterpay-and-ceo-of-reshop-to-board-of-directors',
        quote: 'said Jack Dorsey, Block Head and Chairman.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021',
      kind: 'event',
      event: '與 Jay-Z 捐贈比特幣成立 Btrust，目標是讓比特幣開源開發更去中心化。',
      source: {
        url: 'https://www.btrust.tech/',
        quote:
          'Btrust was founded in 2021 through a donation of 500 BTC from Jack Dorsey and Jay-Z, with the aim of helping decentralize Bitcoin open-source development.',
        fetched,
      },
    },
    {
      date: '2023-05-04',
      kind: 'event',
      event:
        'OpenSats 宣布獲得 Dorsey 的慈善計畫 #startsmall 捐款，用於資助比特幣、nostr 等自由開源專案。',
      source: {
        url: 'https://opensats.org/blog/opensats-receives-additional-funding-of-dollar10m-from-startsmall',
        quote:
          "OpenSats has received a generous donation of $10 million from Jack Dorsey's philanthropic initiative, #startsmall, which will be used to support the development of free and open-source software and projects focusing on bitcoin, nostr, and related technologies.",
        fetched,
      },
    },
    {
      date: '2023-11-28',
      kind: 'event',
      event: '領投支持比特幣礦池 OCEAN 的種子輪，該輪以讓比特幣挖礦全球去中心化為使命。',
      source: {
        url: 'https://www.prnewswire.com/news-releases/jack-dorsey-leads-seed-round-in-support-of-oceans-mission-to-decentralize-bitcoin-mining-globally---announces-launch-at-future-of-bitcoin-mining-conference-301999073.html',
        quote:
          "Jack Dorsey Leads Seed Round in Support of OCEAN'S Mission to Decentralize Bitcoin Mining Globally",
        fetched,
      },
    },
  ],
  links: [],
  knowsAbout: ['Bitcoin', 'Bitcoin open-source funding', 'Bitcoin mining'],
};
