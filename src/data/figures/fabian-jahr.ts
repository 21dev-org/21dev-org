import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const BRINK = 'https://brink.dev/blog/2023/05/04/fabian-jahr/';
const SPONSORS_2022 =
  'https://web.archive.org/web/20221206090554/https://github.com/sponsors/fjahr';
const REL22 = 'https://bitcoincore.org/en/releases/22.0/';

export const figure: Figure = {
  slug: 'fabian-jahr',
  name: 'Fabian Jahr',
  group: 'core',
  tagline: 'Testnet4（BIP 94）與 Bitcoin Core coinstatsindex 的作者。',
  summary:
    'Fabian Jahr（GitHub：fjahr）2019 年在 Chaincode Summer Residency 期間開始為 Bitcoin Core 貢獻程式碼，2021 年的 22.0 版收錄了其撰寫的 coinstatsindex。Fabian Jahr 撰寫的 BIP 94 定義了 Testnet4，2024 年的 Bitcoin Core 28.0 加入支援；2026 年又與 Pol Espinasa 合著定義 Testnet 5 的 BIP 95，並撰寫或合著 BIP 458、459、460 等簽章聚合草案。2023 年 5 月加入 Brink 成為受資助開發者，繼續 Bitcoin Core 的開發工作。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      since: '2019',
      source: {
        url: BRINK,
        quote:
          'I first contributed to Bitcoin Core in 2019 while participating in the Chaincode Summer Residency.',
        fetched,
      },
    },
    {
      label: '受資助開發者（remote grantee）',
      org: 'Brink',
      since: '2023-05',
      source: {
        url: BRINK,
        quote:
          'He has joined Brink as a remote grantee to continue his work as a Bitcoin Core developer.',
        fetched,
      },
    },
    {
      label: '主辦人',
      org: 'Berlin Socratic Seminar',
      asOf: '2022-12-06',
      source: {
        url: SPONSORS_2022,
        quote: 'I organize and co-host the Berlin Socratic Seminar on a monthly basis',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'work',
      event: '在 Chaincode Summer Residency 期間首次為 Bitcoin Core 貢獻程式碼。',
      source: {
        url: BRINK,
        quote:
          'I first contributed to Bitcoin Core in 2019 while participating in the Chaincode Summer Residency.',
        fetched,
      },
    },
    {
      date: '2019-07-02',
      kind: 'publication',
      event: '在個人部落格發表〈How SegWit solved the quadratic sighash problem〉。',
      source: {
        url: 'https://fjahr.com/',
        quote: 'How SegWit solved the quadratic sighash problem',
        fetched,
      },
    },
    {
      date: '2020-05-08',
      kind: 'publication',
      event: '在個人部落格發表〈Where are the coins?〉，整理 UTXO 集中 BTC 數量的計算。',
      source: {
        url: 'https://fjahr.com/',
        quote:
          'I thought this would be a great time to write down what I learned about the amount of BTC in the UTXO set.',
        fetched,
      },
    },
    {
      date: '2021-09-13',
      kind: 'work',
      event: 'Bitcoin Core 22.0 發布，收錄 fjahr 的 coinstatsindex（#19521）。',
      source: {
        url: REL22,
        quote: '#19521 Coinstats Index (fjahr)',
        fetched,
      },
    },
    {
      date: '2024-05-27',
      kind: 'publication',
      event: '撰寫的 BIP 94（Testnet 4）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0094.mediawiki`,
        quote:
          'Title: Testnet 4 Authors: Fabian Jahr Status: Deployed Type: Specification Assigned: 2024-05-27',
        fetched,
      },
    },
    {
      date: '2024-10-02',
      kind: 'work',
      event: 'Bitcoin Core 28.0 發布，加入 BIP 94 定義的 Testnet4 支援。',
      source: {
        url: 'https://bitcoincore.org/en/releases/28.0/',
        quote: 'Support for Testnet4 as specified in BIP94 has been added.',
        fetched,
      },
    },
    {
      date: '2026-06-22',
      kind: 'publication',
      event: '與 Pol Espinasa 合著的 BIP 95（Testnet 5）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0095.md`,
        quote:
          'Title: Testnet 5 Authors: Pol Espinasa Fabian Jahr Status: Deployed Type: Specification Assigned: 2026-06-22',
        fetched,
      },
    },
    {
      date: '2026-07-02',
      kind: 'publication',
      event:
        '與 Tim Ruffing、Jonas Nick 合著的 BIP 458（Half-Aggregation of BIP 340 Signatures）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0458.mediawiki`,
        quote:
          'Title: Half-Aggregation of BIP 340 Signatures Authors: Tim Ruffing Jonas Nick Fabian Jahr Status: Draft Type: Specification Assigned: 2026-07-02',
        fetched,
      },
    },
    {
      date: '2026-07-10',
      kind: 'publication',
      event: '撰寫的 BIP 459（DahLIAS fully aggregated signatures for secp256k1）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0459.mediawiki`,
        quote:
          'Title: DahLIAS fully aggregated signatures for secp256k1 Authors: Fabian Jahr Status: Draft Type: Specification Assigned: 2026-07-10',
        fetched,
      },
    },
    {
      date: '2026-07-28',
      kind: 'publication',
      event: '撰寫的 BIP 460（CISA for Taproot Key Path Spends in SegWit v2）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0460.mediawiki`,
        quote:
          'Title: CISA for Taproot Key Path Spends in SegWit v2 Authors: Fabian Jahr Status: Draft Type: Specification Assigned: 2026-07-28',
        fetched,
      },
    },
  ],
  works: [
    { title: 'fjahr.com（個人部落格）', url: 'https://fjahr.com/', kind: 'site' },
    {
      title: 'BIP 94: Testnet 4',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0094.mediawiki',
      kind: 'spec',
      year: '2024',
    },
  ],
  bipAuthorNames: ['Fabian Jahr'],
  links: [
    { label: '個人網站 fjahr.com', url: 'https://fjahr.com/' },
    { label: 'GitHub（fjahr）', url: 'https://github.com/fjahr' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'coinstatsindex', 'Testnet4', 'Signature aggregation'],
};
