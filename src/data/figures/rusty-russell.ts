import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://rusty.ozlabs.org/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'rusty-russell',
  name: 'Rusty Russell',
  group: 'lightning',
  tagline: '第一個實作閃電網路的人，曾多年主持 Lightning 協議規範工作，BIP 9、440、441 作者之一。',
  summary:
    'Rusty Russell 原是 Linux 核心開發者（ipchains、iptables），2015 年轉為全職投入比特幣，是第一個實作閃電網路的人，之後多年主持 Lightning 協議規範的工作。也是 BIP 9（version bits）的作者之一，2024 年起提出恢復比特幣 Script 能力的「varops budget」構想，並與 Julian Moik 撰寫 BIP 440、441；2025 年底開始在部落格發布 Core Lightning 開發教學影片系列。',
  roles: [
    {
      label: '全職比特幣開發者',
      since: '2015',
      source: {
        url: SITE,
        quote: 'I changed careers in 2015 to work on Bitcoin full time',
        fetched,
      },
    },
    {
      label: '主持 Lightning 協議規範工作（chair）',
      org: 'Lightning Protocol Spec',
      ended: true,
      source: {
        url: SITE,
        quote:
          'was the first person to implement Lightning: I then chaired the Lightning Protocol Spec effort for several years',
        fetched,
      },
    },
    {
      label: 'Linux 核心開發者（ipchains、iptables）',
      org: 'Linux Kernel',
      ended: true,
      source: {
        url: SITE,
        quote:
          'I worked on the Linux Kernel, where I wrote ipchains, iptables, and rewrote the module subsystem',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015',
      kind: 'role',
      event: '轉換職涯，全職投入比特幣，並成為第一個實作閃電網路的人。',
      source: {
        url: SITE,
        quote:
          'I changed careers in 2015 to work on Bitcoin full time, and was the first person to implement Lightning',
        fetched,
      },
    },
    {
      date: '2015-10-04',
      kind: 'publication',
      event:
        '與 Pieter Wuille、Peter Todd、Greg Maxwell 共同撰寫的 BIP 9（Version bits with timeout and delay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0009.mediawiki`,
        quote:
          'Title: Version bits with timeout and delay Authors: Pieter Wuille Peter Todd Greg Maxwell Rusty Russell Status: Deployed Type: Informational Assigned: 2015-10-04',
        fetched,
      },
    },
    {
      date: '2017-12-07',
      kind: 'event',
      event:
        '在部落格〈Celebrating Lightning Development〉宣布閃電網路第一次主網互通測試與第一個規範候選版本。',
      source: {
        url: 'https://rusty.ozlabs.org/2017/12/07/celebrating-lightning-development.html',
        quote:
          'We announced the first mainnet interoperability test, and the first spec release candidate today',
        fetched,
      },
    },
    {
      date: '2021-09-07',
      kind: 'publication',
      event: '發表〈Onion Messaging In Depth〉，說明 BOLT 12 所使用的 onion message。',
      source: {
        url: 'https://rusty.ozlabs.org/2021/09/07/onion-messaging-in-depth.html',
        quote:
          'which proposes onion messages (itself split between the messages themselves, and the format inside the onion), and finally https://github.com/lightningnetwork/lightning-rfc/pull/798 which actually uses them for BOLT 12',
        fetched,
      },
    },
    {
      date: '2024-01-19',
      kind: 'publication',
      event:
        '發表〈Restoring Bitcoin’s Full Script Power〉，提出以「varops」預算恢復 Script 功能而不引入阻斷服務風險。',
      source: {
        url: 'https://rusty.ozlabs.org/2024/01/19/the-great-opcode-restoration.html',
        quote: 'A Varops Budget: Full Script Restoration Without Denial of Service',
        fetched,
      },
    },
    {
      date: '2025-12-03',
      kind: 'publication',
      event: '開始在部落格發布 Core Lightning 開發教學影片系列，對象是熟悉 C 的程式設計師。',
      source: {
        url: 'https://rusty.ozlabs.org/2025/12/03/CLN-Dev-1.html',
        quote:
          'This is the start of a one-per-workday video series, introducing Core Lightning Development to already-fluent C programmers.',
        fetched,
      },
    },
    {
      date: '2026-03-25',
      kind: 'publication',
      event:
        '與 Julian Moik 共同撰寫的 BIP 440（Varops Budget For Script Runtime Constraint）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0440.mediawiki`,
        quote:
          'Title: Varops Budget For Script Runtime Constraint Authors: Rusty Russell Julian Moik Status: Draft Type: Specification Assigned: 2026-03-25',
        fetched,
      },
    },
    {
      date: '2026-03-25',
      kind: 'publication',
      event:
        '與 Julian Moik 共同撰寫的 BIP 441（Restoration of disabled script (Tapleaf 0xC2)）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0441.mediawiki`,
        quote:
          'Title: Restoration of disabled script (Tapleaf 0xC2) Authors: Rusty Russell Julian Moik Status: Draft Type: Specification Assigned: 2026-03-25',
        fetched,
      },
    },
  ],
  works: [
    { title: '個人部落格', url: 'https://rusty.ozlabs.org/', kind: 'site' },
    {
      title: 'Core Lightning',
      url: 'https://github.com/ElementsProject/lightning',
      kind: 'software',
    },
    { title: 'BOLTs（Lightning 規範）', url: 'https://github.com/lightning/bolts', kind: 'spec' },
  ],
  bipAuthorNames: ['Rusty Russell'],
  links: [
    { label: '個人部落格', url: 'https://rusty.ozlabs.org/' },
    { label: 'GitHub（rustyrussell）', url: 'https://github.com/rustyrussell' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Core Lightning', 'BOLT 12', 'Bitcoin Script'],
};
