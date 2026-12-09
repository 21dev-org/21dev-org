import type { Figure } from './types';

const fetched = '2026-12-09';
const BM =
  'https://bitcoinmagazine.com/business/building-lnbits-the-wordpress-for-your-bitcoin-lightning-node-with-ben-arc';

export const figure: Figure = {
  slug: 'ben-arc',
  name: 'Ben Arc',
  group: 'lightning',
  tagline: '創辦了 LNbits，作品包括閃電網路銷售終端 M5StackSats 與 DIY 比特幣硬體錢包 Bowser。',
  summary:
    'Ben Arc 創辦了 LNbits：專案始於 2019 年，公司成立於 2022 年。2022 年 Stephan Livera Podcast 以「Bitcoin hardware maker」介紹 Ben Arc，節目談到 LNbits 專案的起源。GitHub（arcbtc）上的作品包括閃電網路銷售終端 M5StackSats 與 DIY 比特幣硬體錢包 Bowser。',
  roles: [
    {
      label: '創辦人',
      org: 'LNbits',
      asOf: '2022-08-18',
      source: {
        url: 'https://stephanlivera.com/episode/407/',
        quote: 'Ben Arc, Bitcoin hardware maker and founder of LNbits',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'work',
      event: '開始 LNbits 專案。',
      source: { url: BM, quote: 'Founders: Ben Arc Date Founded: Project: 2019', fetched },
    },
    {
      date: '2022',
      kind: 'role',
      event: 'LNbits 成立公司。',
      source: { url: BM, quote: 'Date Founded: Project: 2019 | Company: 2022', fetched },
    },
    {
      date: '2022-08-18',
      kind: 'event',
      event: '在 Stephan Livera Podcast 談投入比特幣硬體製作與 LNbits 專案的起源。',
      source: {
        url: 'https://stephanlivera.com/episode/407/',
        quote:
          'Ben Arc, Bitcoin hardware maker and founder of LNbits joins me to chat: • Getting into bitcoin hardware hacking and making • How the LN Bits project came about',
        fetched,
      },
    },
  ],
  works: [
    { title: 'LNbits', url: 'https://github.com/lnbits/lnbits', kind: 'software' },
    {
      title: 'M5StackSats（閃電網路銷售終端）',
      url: 'https://github.com/arcbtc/M5StackSats',
      kind: 'software',
    },
    {
      title: 'Bowser（DIY 比特幣硬體錢包）',
      url: 'https://github.com/arcbtc/bowser-bitcoin-hardware-wallet',
      kind: 'software',
    },
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/arcbtc' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'LNbits', 'ESP32 hardware'],
};
