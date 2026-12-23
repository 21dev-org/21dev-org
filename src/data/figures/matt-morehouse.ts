import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://morehouse.dev';

export const figure: Figure = {
  slug: 'matt-morehouse',
  name: 'Matt Morehouse',
  group: 'lightning',
  tagline: '專注閃電網路安全的軟體工程師，分析過 LND、CLN、LDK、Eclair 的漏洞。',
  summary:
    'Matt Morehouse 是致力改善比特幣閃電網路的軟體工程師，目前專注於網路的安全性與穩定性，2023 年獲得 OpenSats 的長期支援（LTS）資助。2023 年起在個人網站陸續發表漏洞分析，涵蓋假通道 DoS、CLN 的 invoice 解析錯誤、LND 被惡意洋蔥封包耗盡記憶體、LDK anchor 通道的流動性攻擊，以及可讓攻擊者竊取 Eclair 節點資金的漏洞。2026 年 9 月時表示，自前一年 12 月起大部分時間投入閃電網路實作的模糊測試工具 smite。',
  roles: [
    {
      label: '閃電網路軟體工程師（安全性與穩定性）',
      current: true,
      source: {
        url: `${SITE}/about/`,
        quote:
          "I'm a software engineer working to improve the Bitcoin Lightning Network. My current focus is improving the security and stability of the network.",
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2023-08-23',
      kind: 'publication',
      event: '發表〈DoS: Fake Lightning Channels〉，分析閃電網路中以假通道發動的 DoS 攻擊。',
      source: {
        url: `${SITE}/lightning/fake-channel-dos/`,
        quote: 'Technical analysis of the fake channel DoS vector in the Lightning Network',
        fetched,
      },
    },
    {
      date: '2023-10-23',
      kind: 'event',
      event: 'OpenSats 宣布 Matt Morehouse 獲得長期支援（LTS）資助。',
      source: {
        url: 'https://opensats.org/blog/matt-morehouse-lightning-security-lts-grant',
        quote:
          'We are excited to announce that Matt Morehouse is receiving long-term support from OpenSats.',
        fetched,
      },
    },
    {
      date: '2023-12-08',
      kind: 'publication',
      event:
        '發表〈Invoice Parsing Bugs in CLN〉，說明由 Niklas Gögge 撰寫、經 Matt Morehouse 強化的模糊測試在 CLN 發現的多個 invoice 解析錯誤。',
      source: {
        url: `${SITE}/lightning/cln-invoice-parsing/`,
        quote:
          'The parsing bugs were discovered by a new fuzz test written by Niklas Gögge and enhanced by me.',
        fetched,
      },
    },
    {
      date: '2024-06-18',
      kind: 'publication',
      event:
        '發表〈DoS: LND Onion Bomb〉，說明 LND 0.17.0 之前的版本會被惡意洋蔥封包耗盡記憶體而當機。',
      source: {
        url: `${SITE}/lightning/lnd-onion-bomb/`,
        quote:
          'LND versions prior to 0.17.0 are vulnerable to a DoS attack where malicious onion packets cause the node to instantly run out of memory (OOM) and crash.',
        fetched,
      },
    },
    {
      date: '2025-01-23',
      kind: 'publication',
      event:
        '發表〈LDK: Invalid Claims Liquidity Griefing〉，說明 LDK 0.0.125 及更早版本在 anchor 通道上的流動性鎖定攻擊。',
      source: {
        url: `${SITE}/lightning/ldk-invalid-claims-liquidity-griefing/`,
        quote:
          'LDK 0.0.125 and below are vulnerable to a liquidity griefing attack against anchor channels.',
        fetched,
      },
    },
    {
      date: '2025-09-23',
      kind: 'publication',
      event:
        '發表〈Eclair: Preimage Extraction Exploit〉，說明 Eclair 0.11.0 及更早版本的嚴重漏洞。',
      source: {
        url: `${SITE}/lightning/eclair-preimage-extraction-exploit/`,
        quote:
          'A critical vulnerability in Eclair versions 0.11.0 and below allows attackers to steal node funds.',
        fetched,
      },
    },
    {
      date: '2026-09-24',
      kind: 'work',
      event:
        '發表〈Fuzzing Lightning with smite〉，說明自前一年 12 月起把大部分時間投入閃電網路實作的模糊測試工具 smite。',
      source: {
        url: `${SITE}/lightning/fuzzing-lightning-with-smite/`,
        quote:
          'Since December, most of my time has gone into smite, a fuzzer for Lightning Network implementations.',
        fetched,
      },
    },
  ],
  works: [{ title: '個人網站文章', url: 'https://morehouse.dev/posts/', kind: 'site' }],
  links: [
    { label: '個人網站 morehouse.dev', url: 'https://morehouse.dev/' },
    { label: 'GitHub（morehouse）', url: 'https://github.com/morehouse' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Lightning Network',
    'Security',
    'Fuzzing',
    'LND',
    'Core Lightning',
    'LDK',
  ],
};
