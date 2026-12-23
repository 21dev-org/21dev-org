import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'dhruv-mehta',
  name: 'Dhruv Mehta',
  group: 'core',
  tagline: 'BIP 324（v2 P2P 加密傳輸協定）的共同作者之一。',
  summary:
    'Dhruv Mehta（GitHub：dhruv）與 Tim Ruffing、Jonas Schnelli、Pieter Wuille 共同撰寫 BIP 324，為比特幣節點之間的連線加入機會式加密，略為節省頻寬，並讓雙方能在交換訊息前協商升級。2022 年在郵件列表發表更新後的提案，邀請社群審查規格與對應的 Bitcoin Core 程式碼；2023 年的 Bitcoin Core 26.0 開始實驗性支援這套 v2 傳輸協定。Dhruv Mehta 也曾直接修改 Bitcoin Core，例如 2021 年 22.0 版移除了 RewindBlockIndex 邏輯。',
  roles: [
    {
      label: 'BIP 324 共同作者',
      org: 'Bitcoin Improvement Proposals',
      asOf: fetched,
      source: {
        url: `${BIPS}/bip-0324.mediawiki`,
        quote:
          'Title: Version 2 P2P Encrypted Transport Protocol Authors: Dhruv Mehta Tim Ruffing Jonas Schnelli Pieter Wuille',
        fetched,
      },
    },
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      asOf: '2021-09-13',
      source: {
        url: 'https://bitcoincore.org/en/releases/22.0/',
        quote: '#21009 Remove RewindBlockIndex logic (dhruv)',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-09-13',
      kind: 'work',
      event: 'Bitcoin Core 22.0 發布，收錄 dhruv 移除 RewindBlockIndex 邏輯的修改（#21009）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/22.0/',
        quote: '#21009 Remove RewindBlockIndex logic (dhruv)',
        fetched,
      },
    },
    {
      date: '2022-10-08',
      kind: 'publication',
      event:
        '在 bitcoin-dev 郵件列表發表〈Refreshed BIP324〉，邀請社群審查更新後的 BIP 324 與相關 Bitcoin Core 程式碼。',
      source: {
        url: 'https://mailing-list.bitcoindevs.xyz/bitcoindev/56677685-619a-691f-d5bc-54b69fdb6ed2@bip324.com/',
        quote:
          "We have refreshed the proposal for BIP324, a new bitcoin P2P protocol featuring opportunistic encryption, a mild bandwidth reduction, and the ability to negotiate upgrades before exchanging application messages. We'd like to invite community members to review the BIP[1] and the related Bitcoin Core code[2].",
        fetched,
      },
    },
    {
      date: '2023-12-06',
      kind: 'event',
      event: 'Bitcoin Core 26.0 發布，加入 BIP 324 v2 傳輸協定的實驗性支援。',
      source: {
        url: 'https://bitcoincore.org/en/releases/26.0/',
        quote: 'Experimental support for the v2 transport protocol defined in BIP324 was added.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'BIP 324: Version 2 P2P Encrypted Transport Protocol',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0324.mediawiki',
      kind: 'spec',
    },
  ],
  bipAuthorNames: ['Dhruv Mehta'],
  links: [{ label: 'GitHub（dhruv）', url: 'https://github.com/dhruv' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'BIP 324', 'P2P encryption'],
};
