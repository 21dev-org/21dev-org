import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const ML = 'https://mailing-list.bitcoindevs.xyz/bitcoindev';
const MUSIG2 = 'https://eprint.iacr.org/2020/1261';

export const figure: Figure = {
  slug: 'tim-ruffing',
  name: 'Tim Ruffing',
  group: 'core',
  tagline:
    '2026 年時為 libsecp256k1 維護者之一，Schnorr 簽名（BIP 340）、MuSig2（BIP 327）與 BIP 324 加密傳輸協定的共同作者。',
  summary:
    'Blockstream 在 2026 年 3 月的文章中稱 Tim Ruffing 為密碼學函式庫 libsecp256k1 的維護者之一；Tim Ruffing 也在 bitcoindev 郵件列表發布 libsecp256k1 新版本的公告。與 Pieter Wuille、Jonas Nick 共同撰寫 Schnorr 簽名規範 BIP 340，與 Jonas Nick、Yannick Seurin 發表 MuSig2 論文，並共同撰寫 MuSig2 的 BIP 327、v2 P2P 加密傳輸協定 BIP 324 與簽名半聚合 BIP 458。',
  roles: [
    {
      label: '維護者',
      org: 'libsecp256k1',
      asOf: '2026-03-26',
      source: {
        url: 'https://blog.blockstream.com/blockstream-research-brings-libsecp256k1-zkp-back-up-to-speed/',
        quote: 'As Jonas Nick and Tim Ruffing are maintainers of upstream libsecp256k1',
        fetched,
      },
    },
    {
      label: 'Cryptographic Engineer',
      org: 'Blockstream',
      current: true,
      source: {
        url: 'https://blog.blockstream.com/blockstream-research-brings-libsecp256k1-zkp-back-up-to-speed/',
        quote:
          'Jonas Nick (Director of Research) and Tim Ruffing (Cryptographic Engineer) are maintainers of the library that secures the Bitcoin mainnet.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-03-08',
      kind: 'publication',
      event:
        'BIP 324（Version 2 P2P Encrypted Transport Protocol）獲指派編號，與 Dhruv Mehta、Jonas Schnelli、Pieter Wuille 同列作者。',
      source: {
        url: `${BIPS}/bip-0324.mediawiki`,
        quote:
          'Title: Version 2 P2P Encrypted Transport Protocol Authors: Dhruv Mehta Tim Ruffing Jonas Schnelli Pieter Wuille Status: Deployed Type: Specification Assigned: 2019-03-08',
        fetched,
      },
    },
    {
      date: '2020-01-19',
      kind: 'publication',
      event:
        '與 Pieter Wuille、Jonas Nick 共同撰寫的 BIP 340（Schnorr Signatures for secp256k1）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0340.mediawiki`,
        quote:
          'Title: Schnorr Signatures for secp256k1 Authors: Pieter Wuille Jonas Nick Tim Ruffing',
        fetched,
      },
    },
    {
      date: '2020-10-14',
      kind: 'publication',
      event:
        '與 Jonas Nick、Yannick Seurin 的論文〈MuSig2: Simple Two-Round Schnorr Multi-Signatures〉提交至 IACR ePrint。',
      source: {
        url: MUSIG2,
        quote:
          'MuSig2: Simple Two-Round Schnorr Multi-Signatures Jonas Nick , Blockstream Tim Ruffing , Blockstream Yannick Seurin',
        fetched,
      },
    },
    {
      date: '2022-03-22',
      kind: 'publication',
      event: '與 Jonas Nick、Elliott Jin 共同撰寫的 BIP 327（MuSig2）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0327.mediawiki`,
        quote:
          'Title: MuSig2 for BIP340-compatible Multi-Signatures Authors: Jonas Nick Tim Ruffing Elliott Jin Status: Deployed Type: Informational Assigned: 2022-03-22',
        fetched,
      },
    },
    {
      date: '2024-05-06',
      kind: 'work',
      event: '在 bitcoindev 郵件列表發布 libsecp256k1 v0.5.0 的發布公告。',
      source: {
        url: `${ML}/6c9d8c91f0c69bf3de0bd527c232d2e772074111.camel@timruffing.de/`,
        quote: '[bitcoindev] libsecp256k1 v0.5.0 released - Tim Ruffing',
        fetched,
      },
    },
    {
      date: '2025-07-22',
      kind: 'work',
      event: '在 bitcoindev 郵件列表發布 libsecp256k1 v0.7.0 的發布公告。',
      source: {
        url: `${ML}/659ec12e5b034d5c20ef15d88325e740a29c8182.camel@real-or-random.org/`,
        quote: '[bitcoindev] libsecp256k1 v0.7.0 released - Tim Ruffing',
        fetched,
      },
    },
    {
      date: '2026-07-02',
      kind: 'publication',
      event:
        '與 Jonas Nick、Fabian Jahr 共同撰寫的 BIP 458（Half-Aggregation of BIP 340 Signatures）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0458.mediawiki`,
        quote:
          'Title: Half-Aggregation of BIP 340 Signatures Authors: Tim Ruffing Jonas Nick Fabian Jahr Status: Draft Type: Specification Assigned: 2026-07-02',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'MuSig2: Simple Two-Round Schnorr Multi-Signatures',
      url: MUSIG2,
      kind: 'paper',
      year: '2020',
    },
    { title: 'libsecp256k1', url: 'https://github.com/bitcoin-core/secp256k1', kind: 'software' },
  ],
  bipAuthorNames: ['Tim Ruffing'],
  links: [{ label: 'GitHub（real-or-random）', url: 'https://github.com/real-or-random' }],
  knowsAbout: [
    'Bitcoin',
    'Cryptography',
    'Schnorr signatures',
    'MuSig2',
    'libsecp256k1',
    'BIP 324',
  ],
};
