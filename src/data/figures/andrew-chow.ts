import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://achow101.com/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const WORK = 'https://wuille.net/work/';

export const figure: Figure = {
  slug: 'andrew-chow',
  name: 'Ava Chow',
  group: 'core',
  tagline: 'Bitcoin Core 與 HWI 的維護者，PSBT（BIP 174）的作者。',
  summary:
    'Ava Chow（GitHub：achow101）是 Bitcoin Core 與 Hardware Wallet Interface（HWI）的維護者，任職於 Blockstream，工作重心在錢包功能，以及讓不同錢包軟體彼此互通。Ava Chow 寫了部分簽章交易格式 PSBT（BIP 174）與其第 2 版（BIP 370），以及單一金鑰 P2TR 輸出的金鑰衍生規範 BIP 86；也與 Pieter Wuille 共同撰寫 Output Script Descriptors 系列規範（BIP 380–387），並是 Miniscript（BIP 379）的共同作者之一。',
  roles: [
    {
      label: '維護者',
      org: 'Bitcoin Core',
      current: true,
      source: {
        url: SITE,
        quote:
          'I primarily work on, and am a maintainer of, the Bitcoin Core and on the Hardware Wallet Interface projects. My focus is on wallet functionality and interoperability between different wallet software.',
        fetched,
      },
    },
    {
      label: '維護者',
      org: 'Hardware Wallet Interface（HWI）',
      current: true,
      source: {
        url: SITE,
        quote:
          'I primarily work on, and am a maintainer of, the Bitcoin Core and on the Hardware Wallet Interface projects.',
        fetched,
      },
    },
    {
      label: '工程師',
      org: 'Blockstream',
      current: true,
      source: { url: SITE, quote: 'Currently I am an engineer at Blockstream', fetched },
    },
    {
      label: '版主（Technical Support and Development、Technical Discussion）',
      org: 'Bitcointalk',
      current: true,
      source: {
        url: SITE,
        quote:
          'I am also the moderator of the Technical Support and Development and Technical Discussion sections of Bitcointalk',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2017-07-12',
      kind: 'publication',
      event: '撰寫的 BIP 174（Partially Signed Bitcoin Transaction Format，PSBT）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0174.mediawiki`,
        quote: 'Title: Partially Signed Bitcoin Transaction Format Authors: Ava Chow',
        fetched,
      },
    },
    {
      date: '2021-01-14',
      kind: 'publication',
      event: '撰寫的 BIP 370（PSBT Version 2）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0370.mediawiki`,
        quote: 'Title: PSBT Version 2 Authors: Ava Chow',
        fetched,
      },
    },
    {
      date: '2021',
      kind: 'publication',
      event: '與 Pieter Wuille 撰寫 Output Script Descriptors 系列規範（BIP 380–387，2021–2024）。',
      source: {
        url: WORK,
        quote: 'BIP 380–BIP 387, Output Script Descriptors — Pieter Wuille, Ava Chow, 2021–2024.',
        fetched,
      },
    },
    {
      date: '2021-06-22',
      kind: 'publication',
      event: '撰寫的 BIP 86（Key Derivation for Single Key P2TR Outputs）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0086.mediawiki`,
        quote: 'Title: Key Derivation for Single Key P2TR Outputs Authors: Ava Chow',
        fetched,
      },
    },
    {
      date: '2023',
      kind: 'publication',
      event: 'Miniscript 規範（BIP 379）的共同作者之一。',
      source: {
        url: WORK,
        quote:
          'BIP 379, Miniscript — Pieter Wuille, Andrew Poelstra, Sanket Kanjalkar, Antoine Poinsot, Ava Chow, 2023.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Hardware Wallet Interface（HWI）',
      url: 'https://github.com/bitcoin-core/HWI',
      kind: 'software',
    },
    {
      title: 'BIP 174: Partially Signed Bitcoin Transaction Format',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki',
      kind: 'spec',
      year: '2017',
    },
  ],
  bipAuthorNames: ['Ava Chow'],
  links: [
    { label: '個人網站', url: 'https://achow101.com/' },
    { label: 'GitHub（achow101）', url: 'https://github.com/achow101' },
    { label: 'Bluesky（@achow101.com）', url: 'https://bsky.app/profile/achow101.com' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Core',
    'PSBT',
    'Output Script Descriptors',
    'Descriptor wallets',
    'Hardware wallets',
  ],
};
