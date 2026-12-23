import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://rubin.io/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'jeremy-rubin',
  name: 'Jeremy Rubin',
  group: 'core',
  tagline: 'CHECKTEMPLATEVERIFY（BIP 119）作者，Sapio 智慧合約框架的開發者。',
  summary:
    'Jeremy Rubin 2020 年提出 BIP 119（CHECKTEMPLATEVERIFY），同年發表 Sapio，一套用來建構可組合、多交易比特幣智慧合約的框架。之後持續撰寫新的腳本操作碼提案：2024 年與 Brandon Black 合著 BIP 348（CHECKSIGFROMSTACK）與 BIP 349（OP_INTERNALKEY），2026 年撰寫 BIP 449（OP_TWEAKADD）。Jeremy Rubin 曾共同創辦 MIT Digital Currency Initiative 與 Scaling Bitcoin，2015 年擔任 Scaling Bitcoin 蒙特婁會議的議程主席；目前正在打造比特幣 Layer 2 的去中心化共享排序器 Char Network。',
  roles: [
    {
      label: '打造 Char Network（比特幣 Layer 2 的去中心化共享排序器）',
      org: 'Char Network',
      current: true,
      source: {
        url: SITE,
        quote: 'Building Char Network, a decentralized shared sequencer for Bitcoin Layer 2s.',
        fetched,
      },
    },
    {
      label: '共同創辦人',
      org: 'MIT Digital Currency Initiative',
      asOf: fetched,
      source: { url: SITE, quote: 'Co-Founded the MIT Digital Currency Initiative .', fetched },
    },
    {
      label: '共同創辦人',
      org: 'Scaling Bitcoin',
      asOf: fetched,
      source: { url: SITE, quote: 'Co-Founded Scaling Bitcoin .', fetched },
    },
  ],
  timeline: [
    {
      date: '2015-09-12',
      kind: 'role',
      event: '擔任 2015 年 Scaling Bitcoin 蒙特婁會議的議程主席（Program Chair）。',
      source: {
        url: 'https://rubin.io/projects/scaling-bitcoin/',
        quote:
          'I was very proud to have served as Program Chair for the 2015 Scaling Bitcoin conference in Montreal.',
        fetched,
      },
    },
    {
      date: '2020-01-06',
      kind: 'publication',
      event: '撰寫的 BIP 119（CHECKTEMPLATEVERIFY）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0119.mediawiki`,
        quote:
          'Title: CHECKTEMPLATEVERIFY Authors: Jeremy Rubin Status: Draft Type: Specification Assigned: 2020-01-06',
        fetched,
      },
    },
    {
      date: '2020-06-01',
      kind: 'work',
      event: '在個人網站發表 Sapio：用來建構可組合、多交易比特幣智慧合約的框架。',
      source: {
        url: 'https://rubin.io/projects/sapio/',
        quote:
          'Sapio A framework for creating composable multi-transaction Bitcoin Smart Contracts. June 01, 2020',
        fetched,
      },
    },
    {
      date: '2024-11-14',
      kind: 'publication',
      event: '與 Brandon Black 共同撰寫的 BIP 349（OP_INTERNALKEY）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0349.md`,
        quote:
          'Title: OP_INTERNALKEY Authors: Brandon Black Jeremy Rubin Status: Draft Type: Specification Assigned: 2024-11-14',
        fetched,
      },
    },
    {
      date: '2024-11-26',
      kind: 'publication',
      event: '與 Brandon Black 共同撰寫的 BIP 348（CHECKSIGFROMSTACK）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0348.md`,
        quote:
          'Title: CHECKSIGFROMSTACK Authors: Brandon Black Jeremy Rubin Status: Draft Type: Specification Assigned: 2024-11-26',
        fetched,
      },
    },
    {
      date: '2026-03-05',
      kind: 'publication',
      event: '撰寫的 BIP 449（OP_TWEAKADD）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0449.md`,
        quote:
          'Title: OP_TWEAKADD - x-only key tweak addition Authors: Jeremy Rubin Status: Draft Type: Specification Assigned: 2026-03-05',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Sapio', url: 'https://rubin.io/projects/sapio/', kind: 'software', year: '2020' },
    {
      title: 'BIP 119: CHECKTEMPLATEVERIFY',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0119.mediawiki',
      kind: 'spec',
      year: '2020',
    },
    { title: 'utxos.org（BIP-119 資料）', url: 'https://utxos.org/', kind: 'site' },
  ],
  bipAuthorNames: ['Jeremy Rubin'],
  links: [
    { label: '個人網站', url: 'https://rubin.io/' },
    { label: 'GitHub（JeremyRubin）', url: 'https://github.com/JeremyRubin' },
    { label: 'X（@jeremyrubin）', url: 'https://x.com/jeremyrubin' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Covenants',
    'OP_CHECKTEMPLATEVERIFY',
    'Bitcoin smart contracts',
    'Sapio',
  ],
};
