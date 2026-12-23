import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const LDK_BLOG = 'https://lightningdevkit.org/blog/';

export const figure: Figure = {
  slug: 'matt-corallo',
  name: 'Matt Corallo',
  group: 'core',
  tagline: 'Compact Block Relay（BIP 152）作者，LDK lightning crate 的作者。',
  summary:
    'Matt Corallo（GitHub：TheBlueMatt）撰寫或合著了多份 BIP，從 2012 年的 BIP 21（URI Scheme）與 BIP 37（Bloom filtering），到 2016 年定義 Compact Block Relay 的 BIP 152，以及 2024 年的 BIP 353（DNS Payment Instructions）和 2025 年的 BIP 54（Consensus Cleanup）。Matt Corallo 的 Bitcoin Relay Network 後來由 FIBRE 網路接續；2016 年 Bitcoin Core 0.12.0 的記憶體池大小上限功能，由 Matt Corallo 與 Suhas Daftuar 完成，2018 年則在 CVE-2018-17144 的處理中確認該漏洞含有通膨問題。2026 年時是 Lightning Development Kit（rust-lightning）lightning crate 的作者，並在 LDK 部落格撰寫行動裝置上的非託管閃電網路、路徑搜尋等文章。',
  roles: [
    {
      label: 'lightning crate 列名作者',
      org: 'Lightning Development Kit（rust-lightning）',
      asOf: '2026-12-09',
      source: {
        url: 'https://raw.githubusercontent.com/lightningdevkit/rust-lightning/879f2bf38dbda52e2b720fa320fbf1a6a68f4f4f/lightning/Cargo.toml',
        quote: 'name = "lightning" version = "0.3.0+git" authors = ["Matt Corallo"]',
        fetched,
      },
    },
    {
      label: 'Bitcoin Relay Network（FIBRE 的前身）',
      ended: true,
      source: {
        url: 'https://bitcoinfibre.org/',
        quote: 'Built as the successor to Matt Corallo’s Bitcoin Relay Network',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2012-01-29',
      kind: 'publication',
      event: '與 Nils Schneider 共同撰寫的 BIP 21（URI Scheme）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0021.mediawiki`,
        quote: 'Title: URI Scheme Authors: Nils Schneider Matt Corallo',
        fetched,
      },
    },
    {
      date: '2012-10-24',
      kind: 'publication',
      event: '與 Mike Hearn 共同撰寫的 BIP 37（Connection Bloom filtering）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0037.mediawiki`,
        quote: 'Title: Connection Bloom filtering Authors: Mike Hearn Matt Corallo',
        fetched,
      },
    },
    {
      date: '2016-02-23',
      kind: 'work',
      event:
        'Bitcoin Core 0.12.0 發布，記憶體池大小上限功能列 Matt Corallo 與 Suhas Daftuar 為貢獻者。',
      source: {
        url: 'https://bitcoincore.org/en/2016/02/23/release-0.12.0/',
        quote:
          'This new memory limitation ensures that unexpected crashes will not happen due to the number of cached transactions getting out of hand. Credits: Matt Corallo and Suhas Daftuar',
        fetched,
      },
    },
    {
      date: '2016-04-27',
      kind: 'publication',
      event: '撰寫的 BIP 152（Compact Block Relay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0152.mediawiki`,
        quote: 'Title: Compact Block Relay Authors: Matt Corallo',
        fetched,
      },
    },
    {
      date: '2018-09-17',
      kind: 'event',
      event:
        '依 Bitcoin Core 的 CVE-2018-17144 揭露時間線，Matt Corallo 確認了該漏洞包含通膨問題。',
      source: {
        url: 'https://bitcoincore.org/en/2018/09/20/notice/',
        quote: '17:47 Matt Corallo identifies inflation bug',
        fetched,
      },
    },
    {
      date: '2023-12-14',
      kind: 'publication',
      event:
        '在 LDK 部落格發表〈The Challenges of Developing Non-Custodial Lightning on Mobile〉。',
      source: {
        url: LDK_BLOG,
        quote:
          'The Challenges of Developing Non-Custodial Lightning on Mobile Dec 14, 2023 by Matt Corallo',
        fetched,
      },
    },
    {
      date: '2024-02-10',
      kind: 'publication',
      event: '與 Bastien Teinturier 共同撰寫的 BIP 353（DNS Payment Instructions）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0353.mediawiki`,
        quote: 'Title: DNS Payment Instructions Authors: Matt Corallo Bastien Teinturier',
        fetched,
      },
    },
    {
      date: '2025-02-10',
      kind: 'publication',
      event: '在 LDK 部落格發表〈Pathfinding with LDK〉。',
      source: {
        url: LDK_BLOG,
        quote: 'Pathfinding with LDK Feb 10, 2025 by Matt Corallo',
        fetched,
      },
    },
    {
      date: '2025-04-11',
      kind: 'publication',
      event: '與 Antoine Poinsot 共同撰寫的 BIP 54（Consensus Cleanup）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0054.md`,
        quote: 'Title: Consensus Cleanup Authors: Antoine Poinsot Matt Corallo',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Lightning Development Kit（rust-lightning）',
      url: 'https://github.com/lightningdevkit/rust-lightning',
      kind: 'software',
    },
    {
      title: 'BIP 152: Compact Block Relay',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0152.mediawiki',
      kind: 'spec',
      year: '2016',
    },
    { title: "BlueMatt's Blog", url: 'https://bluematt.me/', kind: 'site' },
  ],
  bipAuthorNames: ['Matt Corallo'],
  links: [
    { label: '部落格 bluematt.me', url: 'https://bluematt.me/' },
    { label: 'GitHub（TheBlueMatt）', url: 'https://github.com/TheBlueMatt' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Core',
    'Compact Block Relay',
    'Block relay',
    'Lightning Network',
    'Lightning Development Kit',
  ],
};
