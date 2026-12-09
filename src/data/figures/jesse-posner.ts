import type { Figure } from './types';

const fetched = '2026-12-09';
const BRINK = 'https://brink.dev/blog/2021/04/15/frost/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'jesse-posner',
  name: 'Jesse Posner',
  group: 'core',
  tagline: '開發相容 BIP 340 的 FROST 門檻 Schnorr 簽章，BIP 89（Chain Code Delegation）共同作者。',
  summary:
    'Jesse Posner 在 2021 年以 Brink 受資助開發者的身分，計畫在 secp256k1-zkp 上以 C 實作相容比特幣的 FROST 門檻簽章，並向 secp256k1-zkp 提出 FROST 的 pull request。Jesse Posner 也撰寫了相容 BIP 340 的 FROST Python 參考實作，並與 Jurvis Tan 共同撰寫 BIP 89（Chain Code Delegation）。',
  roles: [
    {
      label: '受資助開發者（Brink Grantee，2021 年）',
      org: 'Brink',
      ended: true,
      source: {
        url: BRINK,
        quote: 'JESSE POSNER Brink Grantee @jesseposner Posted on 15 April 2021',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-04-15',
      kind: 'publication',
      event: '在 Brink 部落格說明計畫在 secp256k1-zkp 上以 C 實作相容比特幣的 FROST。',
      source: {
        url: BRINK,
        quote: 'My plan is to implement a Bitcoin-compatible FROST in C built on secp256k1-zkp .',
        fetched,
      },
    },
    {
      date: '2025-12-03',
      kind: 'publication',
      event: '與 Jurvis Tan 共同撰寫的 BIP 89（Chain Code Delegation）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0089.mediawiki`,
        quote:
          'Title: Chain Code Delegation Authors: Jesse Posner Jurvis Tan Comments-Summary: No comments yet. Comments-URI: https://github.com/bitcoin/bips/wiki/Comments:BIP-0089 Status: Deployed Type: Specification Assigned: 2025-12-03',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'FROST-BIP340（Python 參考實作）',
      url: 'https://github.com/jesseposner/FROST-BIP340',
      kind: 'software',
    },
    {
      title: 'secp256k1-zkp FROST pull request #138',
      url: 'https://github.com/BlockstreamResearch/secp256k1-zkp/pull/138',
      kind: 'software',
    },
  ],
  bipAuthorNames: ['Jesse Posner'],
  links: [
    { label: 'GitHub（jesseposner）', url: 'https://github.com/jesseposner' },
    { label: 'X（@jesseposner）', url: 'https://x.com/jesseposner' },
  ],
  knowsAbout: ['Bitcoin', 'FROST', 'Threshold signatures', 'Schnorr signatures', 'secp256k1'],
};
