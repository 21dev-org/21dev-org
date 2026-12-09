import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const DCI = 'https://dci.mit.edu/utreexo';
const EPRINT = 'https://eprint.iacr.org/2019/611';

export const figure: Figure = {
  slug: 'thaddeus-dryja',
  name: 'Tadge Dryja',
  group: 'lightning',
  tagline: '與 Joseph Poon 共同撰寫閃電網路論文，Utreexo 論文的作者。',
  summary:
    'Tadge Dryja（論文署名 Thaddeus Dryja）與 Joseph Poon 共同撰寫〈The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments〉。2019 年發表 Utreexo 論文，提出以雜湊為基礎、為比特幣 UTXO 集合最佳化的動態累加器。MIT Digital Currency Initiative 的 Utreexo 頁面在 2020 年 7 月稱其為 DCI 研究科學家，並在 2021 年宣布發布 Utreexo demonstration 0.2。',
  roles: [
    {
      label: '〈The Bitcoin Lightning Network〉論文共同作者',
      org: 'Lightning Network',
      asOf: '2015-08-24',
      source: {
        url: `${BIPS}/bip-0106.mediawiki`,
        quote:
          'The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments] - by Joseph Poon & Thaddeus Dryja',
        fetched,
      },
    },
    {
      label: '研究科學家（Research Scientist）',
      org: 'MIT Digital Currency Initiative',
      asOf: '2020-07-22',
      source: {
        url: DCI,
        quote: 'DCI Research Scientist Tadge Dryja released the Utreexo Demonstration today',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-06-03',
      kind: 'publication',
      event:
        '在 IACR ePrint 發表論文〈Utreexo: A dynamic hash-based accumulator optimized for the Bitcoin UTXO set〉。',
      source: {
        url: EPRINT,
        quote:
          'author = {Thaddeus Dryja}, title = {Utreexo: A dynamic hash-based accumulator optimized for the Bitcoin {UTXO} set}',
        fetched,
      },
    },
    {
      date: '2021-02-01',
      kind: 'work',
      event:
        'MIT DCI 的 Utreexo 頁面宣布發布 Utreexo demonstration 0.2，將 Utreexo 累加器與修改過的 btcd 結合。',
      source: {
        url: DCI,
        quote:
          'Today we’ve released Utreexo demonstration 0.2, which pairs the Utreexo accumulator with a modified version of btcd',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments',
      url: 'https://lightning.network/lightning-network-paper.pdf',
      kind: 'paper',
    },
    {
      title: 'Utreexo: A dynamic hash-based accumulator optimized for the Bitcoin UTXO set',
      url: EPRINT,
      kind: 'paper',
      year: '2019',
    },
  ],
  links: [
    { label: 'GitHub（adiabat）', url: 'https://github.com/adiabat' },
    { label: 'MIT DCI：Utreexo', url: DCI, archive: true },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Payment channels', 'Utreexo', 'Accumulators'],
};
