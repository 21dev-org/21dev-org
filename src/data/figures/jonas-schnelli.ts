import type { Figure } from './types';

const fetched = '2026-12-09';
const GH = 'https://github.com/jonasschnelli';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'jonas-schnelli',
  name: 'Jonas Schnelli',
  group: 'core',
  tagline: '2013–2021 年的 Bitcoin Core 開發者與維護者，BIP 324 共同作者。',
  summary:
    'Jonas Schnelli 在 2013 至 2021 年間擔任 Bitcoin Core 開發者與維護者，撰寫的多份提案都與節點之間的 P2P 通訊有關。2016 年撰寫 BIP 150（節點認證）與 BIP 151（P2P 通訊加密），2017 年撰寫定義 NODE_NETWORK_LIMITED 服務位元的 BIP 159。之後與 Dhruv Mehta、Tim Ruffing、Pieter Wuille 合著 v2 P2P 加密傳輸協定 BIP 324，取代了 BIP 151。',
  roles: [
    {
      label: 'Bitcoin Core 開發者與維護者',
      org: 'Bitcoin Core',
      since: '2013',
      until: '2021',
      source: {
        url: GH,
        quote: 'Former Bitcoin Core Developer & Maintainer (2013-2021)',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016-03-23',
      kind: 'publication',
      event: '撰寫的 BIP 150（Peer Authentication）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0150.mediawiki`,
        quote:
          'Title: Peer Authentication Authors: Jonas Schnelli Comments-Summary: Discouraged for implementation (one person) Comments-URI: https://github.com/bitcoin/bips/wiki/Comments:BIP-0150 Status: Closed Type: Specification Assigned: 2016-03-23',
        fetched,
      },
    },
    {
      date: '2016-03-23',
      kind: 'publication',
      event: '撰寫的 BIP 151（Peer-to-Peer Communication Encryption）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0151.mediawiki`,
        quote:
          'Title: Peer-to-Peer Communication Encryption Authors: Jonas Schnelli Comments-Summary: Controversial; some recommendation, and some discouragement Comments-URI: https://github.com/bitcoin/bips/wiki/Comments:BIP-0151 Status: Closed Type: Specification Assigned: 2016-03-23',
        fetched,
      },
    },
    {
      date: '2017-05-11',
      kind: 'publication',
      event: '撰寫的 BIP 159（NODE_NETWORK_LIMITED service bit）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0159.mediawiki`,
        quote:
          'Title: NODE_NETWORK_LIMITED service bit Authors: Jonas Schnelli Status: Deployed Type: Specification Assigned: 2017-05-11',
        fetched,
      },
    },
    {
      date: '2017-07-09',
      kind: 'publication',
      event:
        '與 Велеслав、Daniel Pape 共同撰寫的 BIP 136（Bech32 Encoded Tx Position References）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0136.mediawiki`,
        quote:
          'Title: Bech32 Encoded Tx Position References Authors: Велеслав Jonas Schnelli Daniel Pape Status: Draft Type: Informational Assigned: 2017-07-09',
        fetched,
      },
    },
    {
      date: '2019-03-08',
      kind: 'publication',
      event:
        '與 Dhruv Mehta、Tim Ruffing、Pieter Wuille 共同撰寫的 BIP 324（Version 2 P2P Encrypted Transport Protocol）獲指派編號；BIP 324 取代 BIP 151。',
      source: {
        url: `${BIPS}/bip-0324.mediawiki`,
        quote:
          'Title: Version 2 P2P Encrypted Transport Protocol Authors: Dhruv Mehta Tim Ruffing Jonas Schnelli Pieter Wuille Status: Deployed Type: Specification Assigned: 2019-03-08 License: BSD-3-Clause Version: 1.0.2 Replaces: 151',
        fetched,
      },
    },
  ],
  bipAuthorNames: ['Jonas Schnelli'],
  links: [
    { label: 'GitHub（jonasschnelli）', url: 'https://github.com/jonasschnelli' },
    { label: 'X（@_jonasschnelli_）', url: 'https://x.com/_jonasschnelli_' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'P2P encryption', 'BIP 324'],
};
