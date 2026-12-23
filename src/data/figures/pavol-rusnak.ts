import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const PROJECTS = 'https://rusnak.io/projects/';

export const figure: Figure = {
  slug: 'pavol-rusnak',
  name: 'Pavol Rusnak',
  group: 'wallet',
  tagline: 'SatoshiLabs 共同創辦人，BIP 39 助記詞與 BIP 44 等錢包標準的作者之一。',
  summary:
    'Pavol Rusnak 是 SatoshiLabs 的共同創辦人，這家公司推出 Trezor 硬體錢包，Pavol Rusnak 自 2012 年起參與 Trezor。也參與制定多份確定性錢包標準：2013 年與 Marek Palatinus 等人合著 BIP 39（助記詞），2014 年與 Marek Palatinus 合著 BIP 44（多帳戶階層），2017 年撰寫 P2WPKH 帳戶的推導規範 BIP 84。',
  roles: [
    {
      label: '共同創辦人',
      org: 'SatoshiLabs',
      current: true,
      source: {
        url: 'https://rusnak.io/about/',
        quote:
          'Pavol Rusnak is a pioneering cypherpunk and co-founder of SatoshiLabs, the company behind the world-renowned Trezor hardware wallet.',
        fetched,
      },
    },
    {
      label: '參與專案',
      org: 'Trezor',
      since: '2012',
      current: true,
      source: { url: PROJECTS, quote: 'Trezor (2012-today)', fetched },
    },
    {
      label: '參與專案',
      org: 'Coinmap',
      since: '2013',
      until: '2024',
      source: { url: PROJECTS, quote: 'Coinmap (2013-2024)', fetched },
    },
  ],
  timeline: [
    {
      date: '2013-09-10',
      kind: 'publication',
      event:
        '與 Marek Palatinus 等人合著的 BIP 39（Mnemonic code for generating deterministic keys）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0039.mediawiki`,
        quote:
          'Title: Mnemonic code for generating deterministic keys Authors: Marek Palatinus Pavol Rusnak Aaron Voisine Sean Bowe',
        fetched,
      },
    },
    {
      date: '2014-04-24',
      kind: 'publication',
      event:
        '與 Marek Palatinus 合著的 BIP 44（Multi-Account Hierarchy for Deterministic Wallets）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0044.mediawiki`,
        quote:
          'Title: Multi-Account Hierarchy for Deterministic Wallets Authors: Marek Palatinus Pavol Rusnak',
        fetched,
      },
    },
    {
      date: '2017-03-03',
      kind: 'publication',
      event: '在個人網站發表〈Longest TXID prefix collision in Bitcoin〉。',
      source: {
        url: 'https://rusnak.io/longest-txid-prefix-collision-in-bitcoin/',
        quote:
          'We were brainstorming a new project at SatoshiLabs and an interesting question popped up.',
        fetched,
      },
    },
    {
      date: '2017-12-28',
      kind: 'publication',
      event: '撰寫的 BIP 84（Derivation scheme for P2WPKH based accounts）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0084.mediawiki`,
        quote: 'Title: Derivation scheme for P2WPKH based accounts Authors: Pavol Rusnak',
        fetched,
      },
    },
  ],
  works: [{ title: 'Trezor', url: 'https://github.com/trezor', kind: 'software' }],
  bipAuthorNames: ['Pavol Rusnak'],
  links: [
    { label: '個人網站', url: 'https://rusnak.io/' },
    { label: 'GitHub（prusnak）', url: 'https://github.com/prusnak' },
    { label: 'X（@pavolrusnak）', url: 'https://x.com/pavolrusnak' },
  ],
  knowsAbout: ['Bitcoin', 'Hardware wallets', 'Trezor', 'BIP 39', 'HD wallets'],
};
