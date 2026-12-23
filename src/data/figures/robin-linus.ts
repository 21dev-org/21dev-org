import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://robinlinus.com/';
const ZS = 'https://zerosync.org/';

export const figure: Figure = {
  slug: 'robin-linus',
  name: 'Robin Linus',
  group: 'core',
  tagline: 'BitVM 的發明者與專案負責人，ZeroSync 共同創辦人。',
  summary:
    'Robin Linus 在 2023 年發表 BitVM 白皮書，提出在比特幣上進行任意計算的機制，並領導 BitVM 專案；2024 年的 BitVM bridges 白皮書進一步提出信任最小化的比特幣橋，與 TU Wien 合作的 BitVM Bridge 研究獲得 Bitcoin Research Prize 2025。更早在 2022 年共同創立 ZeroSync，目標是實作比特幣的完整狀態證明，也發表過 zkCoins，以及與 Jonas Nick、Liam Eagen 合寫的 Shielded CSV。目前是 Stanford University 的博士候選人，研究比特幣的擴充、隱私與可用性。',
  roles: [
    {
      label: '發明者、專案負責人',
      org: 'BitVM',
      current: true,
      source: {
        url: 'https://bitvm.org/',
        quote:
          'The BitVM project is lead by its inventor, Robin Linus , together with Lukas George and Stillsaiko.',
        fetched,
      },
    },
    {
      label: '專案負責人、共同創辦人',
      org: 'ZeroSync',
      since: '2022-07',
      source: {
        url: ZS,
        quote:
          'In July 2022, Robin Linus joined as project lead and together they founded ZeroSync to implement a full state proof.',
        fetched,
      },
    },
    {
      label: '博士候選人（比特幣的擴充、隱私與可用性）',
      org: 'Stanford University',
      current: true,
      source: {
        url: SITE,
        quote:
          'I am a Ph.D. candidate at Stanford University , focusing on the scalability, privacy, and usability of Bitcoin.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2022-07',
      kind: 'role',
      event: '以專案負責人身分加入並共同創立 ZeroSync，目標是實作比特幣的完整狀態證明。',
      source: {
        url: ZS,
        quote:
          'In July 2022, Robin Linus joined as project lead and together they founded ZeroSync to implement a full state proof.',
        fetched,
      },
    },
    {
      date: '2023-04',
      kind: 'publication',
      event: '發表 zkCoins，結合 client-side validation 與零知識證明。',
      source: {
        url: ZS,
        quote:
          'In April 2023, Robin Linus published the zkCoins writeup , combining client-sided validation with zero-knowledge proofs.',
        fetched,
      },
    },
    {
      date: '2023-10',
      kind: 'publication',
      event: '發表 BitVM 白皮書，提出在比特幣上進行任意計算的機制。',
      source: {
        url: ZS,
        quote:
          'In October 2023, Robin Linus published the BitVM white paper , introducing a novel mechanism for arbitrary computation on Bitcoin.',
        fetched,
      },
    },
    {
      date: '2024-04',
      kind: 'publication',
      event: '發表 BitVM bridges 白皮書。',
      source: {
        url: ZS,
        quote:
          'In April 2024, Robin Linus published the BitVM bridges white paper, introducing the first trust-minimized Bitcoin bridge.',
        fetched,
      },
    },
    {
      date: '2024-09',
      kind: 'publication',
      event: '與 Blockstream Research 的 Jonas Nick、Liam Eagen 共同發表 Shielded CSV。',
      source: {
        url: ZS,
        quote:
          'In September 2024, Robin Linus published Shielded CSV together with Jonas Nick and Liam Eagen from Blockstream research.',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'event',
      event:
        '與 TU Wien Matteo Maffei 團隊合作的 BitVM Bridge 研究獲得 Bitcoin Research Prize 2025。',
      source: {
        url: SITE,
        quote:
          'BitVM Bridge : Bridging Bitcoin to Second Layers . A collaboration with Matteo Maffei and his Security and Privacy group at TU Wien. Presented at the Science of Blockchain Conference at Berkeley and IEEE S&P . This work received the Bitcoin Research Prize 2025 .',
        fetched,
      },
    },
  ],
  works: [
    { title: 'BitVM 白皮書', url: 'https://bitvm.org/bitvm.pdf', kind: 'paper', year: '2023' },
    {
      title: 'BitVM Bridge 白皮書',
      url: 'https://bitvm.org/bitvm_bridge.pdf',
      kind: 'paper',
      year: '2024',
    },
    { title: 'Shielded CSV', url: 'https://shieldedcsv.org/', kind: 'paper', year: '2024' },
    { title: 'BitVM', url: 'https://github.com/BitVM/BitVM', kind: 'software' },
    { title: 'ZeroSync', url: 'https://zerosync.org/', kind: 'site' },
  ],
  links: [
    { label: '個人網站', url: 'https://robinlinus.com/' },
    { label: 'GitHub（RobinLinus）', url: 'https://github.com/RobinLinus' },
    { label: 'X（@robin_linus）', url: 'https://x.com/robin_linus' },
  ],
  knowsAbout: [
    'Bitcoin',
    'BitVM',
    'Zero-knowledge proofs',
    'ZeroSync',
    'Shielded CSV',
    'Bitcoin Script',
  ],
};
