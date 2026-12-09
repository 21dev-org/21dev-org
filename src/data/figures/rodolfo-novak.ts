import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'rodolfo-novak',
  name: 'Rodolfo Novak',
  group: 'wallet',
  tagline:
    'Coinkite 的 Rodolfo Novak（NVK），2019 年以執行長身分受訪談 Coldcard 硬體錢包；BIP 129（BSMS）共同作者之一。',
  summary:
    'Rodolfo Novak（網路上常用 NVK）在 2019 年的 Stephan Livera Podcast 中以 Coinkite 執行長身分談 Coldcard 硬體錢包。也是 BIP 129（Bitcoin Secure Multisig Setup，安全設定多簽錢包的流程）的共同作者之一。',
  roles: [
    {
      label: 'BIP 129（Bitcoin Secure Multisig Setup）共同作者',
      org: 'Bitcoin Improvement Proposals',
      source: {
        url: `${BIPS}/bip-0129.mediawiki`,
        quote:
          'Title: Bitcoin Secure Multisig Setup (BSMS) Authors: Hugo Nguyen Peter Gray Marko Bencun Aaron Chen Rodolfo Novak',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016-08-21',
      kind: 'event',
      event:
        'Coinkite 部落格刊出 The Bitcoin Game podcast 對 Rodolfo Novak 的訪談，談 Coinkite 的早期歷史。',
      source: {
        url: 'https://blog.coinkite.com/the-bitcoin-game-interview/',
        quote:
          'Rodolfo Novak is that sort of guest. In this interview, we discuss CoinKite’s early days',
        fetched,
      },
    },
    {
      date: '2019-08-24',
      kind: 'event',
      event: '以 Coinkite 執行長身分上 Stephan Livera Podcast（SLP101），談 Coldcard 硬體錢包。',
      source: {
        url: 'https://stephanlivera.com/episode/101/',
        quote:
          'SLP101 Coldcard by Coinkite with NVK DATE 24 August 2019 DURATION 01:01:16 GUEST Rodolfo Novak Rodolfo Novak (CEO CoinKite) rejoins me in this episode to talk about the Coldcard from Coinkite.',
        fetched,
      },
    },
    {
      date: '2020-11-10',
      kind: 'publication',
      event:
        '與 Hugo Nguyen、Peter Gray、Marko Bencun、Aaron Chen 共同撰寫的 BIP 129（Bitcoin Secure Multisig Setup）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0129.mediawiki`,
        quote:
          'Title: Bitcoin Secure Multisig Setup (BSMS) Authors: Hugo Nguyen Peter Gray Marko Bencun Aaron Chen Rodolfo Novak Status: Complete Type: Specification Assigned: 2020-11-10',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Coldcard firmware', url: 'https://github.com/Coldcard/firmware', kind: 'software' },
    { title: 'Bitcoin.Review podcast', url: 'https://bitcoin.review/', kind: 'site' },
    { title: 'WalletsRecovery.org', url: 'https://walletsrecovery.org/', kind: 'site' },
  ],
  bipAuthorNames: ['Rodolfo Novak'],
  links: [
    { label: 'GitHub（nvk）', url: 'https://github.com/nvk' },
    { label: 'X（@nvk）', url: 'https://x.com/nvk' },
  ],
  knowsAbout: ['Bitcoin', 'Hardware wallets', 'Coldcard', 'Multisig', 'Self-custody'],
};
