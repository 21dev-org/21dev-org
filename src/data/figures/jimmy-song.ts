import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://programmingbitcoin.com/about/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'jimmy-song',
  name: 'Jimmy Song',
  group: 'education',
  tagline: '《Programming Bitcoin》作者，教開發者用 Python 從零打造比特幣交易。',
  summary:
    'Jimmy Song 是《Programming Bitcoin》（O’Reilly，2019）等五本比特幣書籍的作者，這本書以 Python 深入講解比特幣程式設計；也開設 Programming Blockchain 研討會，用兩天的實體課程帶開發者從零打造比特幣交易。Jimmy Song 主持 Bitcoin Fixes This podcast，並自 2017 年起撰寫 Bitcoin Tech Talk 電子報。曾任 Armory Technologies 工程副總裁與 Paxos 首席架構師，撰寫了 BIP 176（Bits Denomination），並與 Justus Ranvier 合著 BIP 80。',
  roles: [
    {
      label: '作者、主持人（Bitcoin Fixes This podcast）與電子報作者（Bitcoin Tech Talk）',
      current: true,
      source: {
        url: ABOUT,
        quote:
          "He is the author of five Bitcoin books , including Programming Bitcoin (O'Reilly Media) and Fiat Ruins Everything (Bitcoin Magazine Books). He hosts the Bitcoin Fixes This podcast and writes the Bitcoin Tech Talk newsletter.",
        fetched,
      },
    },
    {
      label: 'Programming Blockchain 研討會講師',
      current: true,
      source: {
        url: ABOUT,
        quote:
          'Jimmy teaches Bitcoin programming through his Programming Blockchain seminars — live, in-person two-day courses where developers learn to build Bitcoin transactions from scratch using Python.',
        fetched,
      },
    },
    {
      label: '工程副總裁（VP of Engineering）',
      org: 'Armory Technologies',
      ended: true,
      source: {
        url: ABOUT,
        quote: 'His career includes VP of Engineering at Armory Technologies',
        fetched,
      },
    },
    {
      label: '首席架構師（Principal Architect）',
      org: 'Paxos',
      ended: true,
      source: {
        url: ABOUT,
        quote:
          'His career includes VP of Engineering at Armory Technologies, Principal Architect at Paxos',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014-08-11',
      kind: 'publication',
      event:
        '與 Justus Ranvier 共同撰寫的 BIP 80（Hierarchy for Non-Colored Voting Pool Deterministic Multisig Wallets）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0080.mediawiki`,
        quote:
          'Title: Hierarchy for Non-Colored Voting Pool Deterministic Multisig Wallets Authors: Justus Ranvier Jimmy Song Status: Closed Type: Informational Assigned: 2014-08-11',
        fetched,
      },
    },
    {
      date: '2017',
      kind: 'work',
      event: '開始發行 Bitcoin Tech Talk 電子報。',
      source: {
        url: 'https://jimmysong.substack.com/about',
        quote: 'This newsletter has been running since 2017.',
        fetched,
      },
    },
    {
      date: '2017-12-12',
      kind: 'publication',
      event: '撰寫的 BIP 176（Bits Denomination）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0176.mediawiki`,
        quote:
          'Title: Bits Denomination Authors: Jimmy Song Comments-Summary: No comments yet. Comments-URI: https://github.com/bitcoin/bips/wiki/Comments:BIP-0176 Status: Complete Type: Informational Assigned: 2017-12-12',
        fetched,
      },
    },
    {
      date: '2019',
      kind: 'publication',
      event: '出版《Programming Bitcoin》，以 Python 深入講解比特幣程式設計。',
      source: {
        url: 'https://programmingbitcoin.com/books/',
        quote:
          'Programming Bitcoin 2019 A technical deep-dive into Bitcoin programming using Python.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Programming Bitcoin',
      url: 'https://programmingbitcoin.com/books/',
      kind: 'book',
      year: '2019',
    },
    {
      title: 'Fiat Ruins Everything',
      url: 'https://programmingbitcoin.com/books/',
      kind: 'book',
      year: '2023',
    },
    {
      title: 'programmingbitcoin（書中程式碼）',
      url: 'https://github.com/jimmysong/programmingbitcoin',
      kind: 'software',
    },
  ],
  bipAuthorNames: ['Jimmy Song'],
  links: [
    { label: '個人網站', url: 'https://programmingbitcoin.com/' },
    { label: 'GitHub（jimmysong）', url: 'https://github.com/jimmysong' },
    { label: 'Bitcoin Tech Talk（Substack）', url: 'https://jimmysong.substack.com/' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin programming', 'Python', 'Bitcoin education'],
};
