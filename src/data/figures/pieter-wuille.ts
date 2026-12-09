import type { Figure } from './types';

const fetched = '2026-12-09';
const WORK = 'https://wuille.net/work/';
const CHAINCODE = 'https://web.archive.org/web/20261208204850/https://chaincode.com/team';

export const figure: Figure = {
  slug: 'pieter-wuille',
  name: 'Pieter Wuille',
  group: 'core',
  tagline:
    '2011 年起為 Bitcoin Core 貢獻程式碼，SegWit、Bech32、Taproot 等 BIP 的作者之一，libsecp256k1 作者。',
  summary:
    'Pieter Wuille 自 2011 年起為 Bitcoin Core 貢獻程式碼，撰寫或共同撰寫了 BIP 32、SegWit（BIP 141/143/144）、Bech32、Taproot（BIP 340–342）與 Output Script Descriptors 等規範。也是橢圓曲線函式庫 libsecp256k1 的作者，以及 Miniscript 規範（BIP 379）的共同作者之一。目前在 Chaincode Labs 從事比特幣研究與開發，曾是 Blockstream 的共同創辦人。',
  roles: [
    {
      label: '比特幣研究與開發',
      org: 'Chaincode Labs',
      current: true,
      source: {
        url: 'https://wuille.net/about/',
        quote: 'I do Bitcoin research and development at Chaincode Labs',
        fetched,
      },
    },
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      since: '2011-05',
      source: {
        url: CHAINCODE,
        quote: 'started contributing code to the project in May 2011',
        fetched,
      },
    },
    {
      label: '共同創辦人、Core Engineer',
      org: 'Blockstream',
      ended: true,
      source: {
        url: CHAINCODE,
        quote: 'Before Chaincode, Pieter was a co-founder and Core Engineer at Blockstream',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2010-12',
      kind: 'event',
      event: '開始接觸比特幣。',
      source: { url: CHAINCODE, quote: 'Pieter discovered Bitcoin in December 2010', fetched },
    },
    {
      date: '2011-05',
      kind: 'work',
      event: '開始為比特幣參考客戶端（後來的 Bitcoin Core）貢獻程式碼。',
      source: {
        url: CHAINCODE,
        quote: 'started contributing code to the project in May 2011',
        fetched,
      },
    },
    {
      date: '2012',
      kind: 'publication',
      event: '撰寫 BIP 32（階層確定性錢包）。',
      source: {
        url: WORK,
        quote: 'BIP 32, Hierarchical Deterministic Wallets — Pieter Wuille, 2012.',
        fetched,
      },
    },
    {
      date: '2013',
      kind: 'work',
      event: '開始撰寫 libsecp256k1（secp256k1 橢圓曲線密碼學 C 函式庫）。',
      source: {
        url: 'https://raw.githubusercontent.com/bitcoin-core/secp256k1/master/COPYING',
        quote: 'Copyright (c) 2013 Pieter Wuille',
        fetched,
      },
    },
    {
      date: '2014',
      kind: 'role',
      event: '與 Adam Back 等人共同創立 Blockstream。',
      source: {
        url: 'https://blockstream.com/about',
        quote: '2014 Founded by Adam Back, Erik Svenson, Pieter Wuille, and others.',
        fetched,
      },
    },
    {
      date: '2015',
      kind: 'publication',
      event: 'SegWit 規範（BIP 141、143、144）的共同作者之一。',
      source: {
        url: WORK,
        quote:
          'BIP 141, BIP 143, BIP 144, Segregated witness — Eric Lombrozo, Johnson Lau, Pieter Wuille, Peter Todd, Greg Maxwell, Rusty Russell, 2015.',
        fetched,
      },
    },
    {
      date: '2017',
      kind: 'publication',
      event: '與 Greg Maxwell 共同提出 Bech32 位址格式（BIP 173）。',
      source: {
        url: WORK,
        quote: 'BIP 173, Bech32 address format — Pieter Wuille, Greg Maxwell, 2017.',
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'publication',
      event: '與 Jonas Nick、Anthony Towns 共同撰寫 Taproot 規範（BIP 340、341、342）。',
      source: {
        url: WORK,
        quote:
          'BIP 340, BIP 341, BIP 342, Taproot — Pieter Wuille, Jonas Nick, Anthony Towns, 2020.',
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'publication',
      event: '提出 Bech32m 位址格式（BIP 350）。',
      source: {
        url: WORK,
        quote: 'BIP 350, Bech32m address format — Pieter Wuille, 2020.',
        fetched,
      },
    },
    {
      date: '2021',
      kind: 'publication',
      event: '與 Ava Chow 撰寫 Output Script Descriptors 系列規範（BIP 380–387，2021–2024）。',
      source: {
        url: WORK,
        quote: 'BIP 380–BIP 387, Output Script Descriptors — Pieter Wuille, Ava Chow, 2021–2024.',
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
      title: 'libsecp256k1',
      url: 'https://github.com/bitcoin-core/secp256k1',
      kind: 'software',
    },
    {
      title: 'libminisketch',
      url: 'https://github.com/bitcoin-core/minisketch',
      kind: 'software',
    },
    { title: 'Miniscript', url: 'https://bitcoin.sipa.be/miniscript/', kind: 'site' },
  ],
  bipAuthorNames: ['Pieter Wuille'],
  links: [
    { label: '個人網站 wuille.net', url: 'https://wuille.net/' },
    { label: 'GitHub（sipa）', url: 'https://github.com/sipa' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Core',
    'SegWit',
    'Taproot',
    'Schnorr signatures',
    'Bech32',
    'libsecp256k1',
    'Miniscript',
    'Output Script Descriptors',
  ],
};
