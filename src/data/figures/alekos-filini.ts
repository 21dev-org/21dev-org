import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://afilini.com/about/';
const AB24 = 'https://pretalx.com/ab24/speaker/C9GWPR/';

export const figure: Figure = {
  slug: 'alekos-filini',
  name: 'Alekos Filini',
  group: 'wallet',
  tagline: 'Bitcoin Dev Kit（BDK）的發起人，經營比特幣硬體公司 TwentyTwo。',
  summary:
    'Alekos Filini 自 2017 年投入比特幣領域，發起了 Bitcoin Dev Kit（BDK）與 Magical Bitcoin 兩個專案，也曾任職於 Blockstream 與 BHB Network。2021 年以 Brink 受資助者身分撰文介紹 BDK。目前經營替比特幣打造硬體裝置的公司 TwentyTwo，2024 年在 Adopting Bitcoin 談如何做一款開源硬體錢包。',
  roles: [
    {
      label: '經營者',
      org: 'TwentyTwo',
      current: true,
      source: {
        url: ABOUT,
        quote:
          'I’m currently running the company TwentyTwo, which builds hardware devices for Bitcoin.',
        fetched,
      },
    },
    {
      label: 'Bitcoin Dev Kit（BDK）與 Magical Bitcoin 發起人',
      org: 'Bitcoin Dev Kit',
      ended: true,
      source: {
        url: ABOUT,
        quote: 'Previously, I started the Bitcoin Dev Kit (BDK) and Magical Bitcoin projects',
        fetched,
      },
    },
    {
      label: '任職',
      org: 'Blockstream',
      ended: true,
      source: { url: ABOUT, quote: 'also worked at Blockstream and BHB Network', fetched },
    },
    {
      label: '任職',
      org: 'BHB Network',
      ended: true,
      source: { url: ABOUT, quote: 'also worked at Blockstream and BHB Network', fetched },
    },
  ],
  timeline: [
    {
      date: '2017',
      kind: 'event',
      event: '開始從事比特幣相關工作（據 Adopting Bitcoin 2024 講者介紹）。',
      source: { url: AB24, quote: 'working in the bitcoin space since 2017', fetched },
    },
    {
      date: '2021-04-08',
      kind: 'publication',
      event: '以 Brink 受資助者身分在 Brink 部落格撰文介紹 Bitcoin Dev Kit，資助由 Kraken 支持。',
      source: {
        url: 'https://brink.dev/blog/2021/04/08/bitcoin-dev-kit/',
        quote:
          'Alekos Filini on Bitcoin Dev Kit ALEKOS FILINI Brink Grantee @afilini Posted on 8 April 2021 Alekos’s grant is generously supported by Kraken.',
        fetched,
      },
    },
    {
      date: '2024-11-15',
      kind: 'event',
      event: '在 Adopting Bitcoin 2024 演講〈Making an open-source hardware wallet〉。',
      source: {
        url: AB24,
        quote: '11-15 14:05 30min Making an open-source hardware wallet Alekos Filini',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Bitcoin Dev Kit（BDK）',
      url: 'https://github.com/bitcoindevkit/bdk',
      kind: 'software',
    },
    {
      title: 'Alekos Filini on Bitcoin Dev Kit',
      url: 'https://brink.dev/blog/2021/04/08/bitcoin-dev-kit/',
      kind: 'article',
      year: '2021',
    },
  ],
  links: [
    { label: '個人網站', url: 'https://afilini.com/' },
    { label: 'GitHub（afilini）', url: 'https://github.com/afilini' },
    { label: 'X（@afilini）', url: 'https://x.com/afilini' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Dev Kit',
    'Rust',
    'Wallet development',
    'Output descriptors',
    'Hardware wallets',
  ],
};
