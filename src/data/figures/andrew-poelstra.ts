import type { Figure } from './types';

const fetched = '2026-12-09';
const BSR = 'https://blog.blockstream.com/blockstream-research-the-focus/';

export const figure: Figure = {
  slug: 'andrew-poelstra',
  name: 'Andrew Poelstra',
  group: 'core',
  tagline: 'MuSig、Bulletproofs 與 Miniscript 的共同作者之一。',
  summary:
    'Andrew Poelstra 2011 年加入比特幣社群，2023 年時是 Blockstream 的研究總監（Director of Research）。Andrew Poelstra 共同撰寫了兩篇與比特幣相關的密碼學論文：2017 年替機密交易提供簡短證明的 Bulletproofs，以及 2018 年的 Schnorr 多重簽章方案 MuSig；也與 Pieter Wuille 等人共同撰寫 Miniscript 規範（BIP 379）。',
  roles: [
    {
      label: 'Director of Research',
      org: 'Blockstream',
      asOf: '2023-02-23',
      source: { url: BSR, quote: 'Andrew Poelstra, Director of Research', fetched },
    },
  ],
  timeline: [
    {
      date: '2023-02-23',
      kind: 'role',
      event:
        'Blockstream 部落格介紹研究團隊時，列出 Andrew Poelstra 的職稱為 Director of Research。',
      source: { url: BSR, quote: 'Andrew Poelstra, Director of Research', fetched },
    },
    {
      date: '2011',
      kind: 'event',
      event: '加入比特幣社群。',
      source: { url: BSR, quote: 'He joined the Bitcoin community in 2011', fetched },
    },
    {
      date: '2017',
      kind: 'publication',
      event:
        '與 Benedikt Bünz 等人共同發表 Bulletproofs 論文〈Bulletproofs: Short Proofs for Confidential Transactions and More〉。',
      source: {
        url: 'https://eprint.iacr.org/2017/1066',
        quote:
          'Bulletproofs: Short Proofs for Confidential Transactions and More Benedikt Bünz, Jonathan Bootle, Dan Boneh, Andrew Poelstra, Pieter Wuille, and Greg Maxwell',
        fetched,
      },
    },
    {
      date: '2018',
      kind: 'publication',
      event: '與 Gregory Maxwell、Yannick Seurin、Pieter Wuille 共同發表 MuSig 多重簽章論文。',
      source: {
        url: 'https://eprint.iacr.org/2018/068',
        quote:
          'Simple Schnorr Multi-Signatures with Applications to Bitcoin Gregory Maxwell, Andrew Poelstra, Yannick Seurin, and Pieter Wuille',
        fetched,
      },
    },
    {
      date: '2023',
      kind: 'publication',
      event: 'Miniscript 規範（BIP 379）的共同作者之一。',
      source: {
        url: 'https://wuille.net/work/',
        quote:
          'BIP 379, Miniscript — Pieter Wuille, Andrew Poelstra, Sanket Kanjalkar, Antoine Poinsot, Ava Chow, 2023.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Simple Schnorr Multi-Signatures with Applications to Bitcoin',
      url: 'https://eprint.iacr.org/2018/068',
      kind: 'paper',
      year: '2018',
    },
    {
      title: 'Bulletproofs: Short Proofs for Confidential Transactions and More',
      url: 'https://eprint.iacr.org/2017/1066',
      kind: 'paper',
      year: '2017',
    },
  ],
  bipAuthorNames: ['Andrew Poelstra'],
  links: [
    { label: '個人網站', url: 'https://www.wpsoftware.net/andrew/' },
    { label: 'GitHub（apoelstra）', url: 'https://github.com/apoelstra' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Cryptography',
    'MuSig',
    'Bulletproofs',
    'Miniscript',
    'Rust',
    'libsecp256k1',
  ],
};
