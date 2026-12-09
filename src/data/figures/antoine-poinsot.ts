import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://antoinep.com/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'antoine-poinsot',
  name: 'Antoine Poinsot',
  group: 'core',
  tagline:
    '在 Chaincode Labs 從事比特幣安全研究的開發者，BIP 54（Consensus Cleanup）作者，曾發起 Liana 錢包。',
  summary:
    'Antoine Poinsot 在 Chaincode Labs 從事比特幣工作，主要是安全相關主題，並參與處理 Bitcoin Core 的漏洞回報。他撰寫了 BIP 54（Consensus Cleanup），也是 Miniscript（BIP 379）的共同作者之一。此前他共同創辦 Wizardsardine，實作多方保管的比特幣金庫 Revault，並發起、維護 Liana 錢包。',
  roles: [
    {
      label: '比特幣開發（安全相關主題）',
      org: 'Chaincode Labs',
      current: true,
      source: {
        url: SITE,
        quote: 'I work on Bitcoin at Chaincode Labs, mostly on security-related topics.',
        fetched,
      },
    },
    {
      label: '參與處理漏洞回報',
      org: 'Bitcoin Core',
      current: true,
      source: {
        url: SITE,
        quote: 'involved in handling vulnerability reports to Bitcoin Core',
        fetched,
      },
    },
    {
      label: '共同創辦人',
      org: 'Wizardsardine',
      ended: true,
      source: {
        url: SITE,
        quote: 'I previously co-founded Wizardsardine',
        fetched,
      },
    },
    {
      label: 'Revault 實作者',
      org: 'Wizardsardine',
      ended: true,
      source: {
        url: SITE,
        quote: 'implemented Revault, a Bitcoin vault for multi-party custody',
        fetched,
      },
    },
    {
      label: 'Liana 錢包發起人與維護者',
      ended: true,
      source: {
        url: SITE,
        quote: 'I also started and maintained the popular Liana wallet',
        fetched,
      },
    },
    {
      label: '共同創辦人',
      org: 'Bitcoin-Lyon',
      ended: true,
      source: {
        url: SITE,
        quote: 'Before that I co-founded Bitcoin-Lyon, a local Bitcoin broker in Lyon, France.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2023',
      kind: 'publication',
      event: 'Miniscript 規範（BIP 379）的共同作者之一。',
      source: {
        url: 'https://wuille.net/work/',
        quote:
          'BIP 379, Miniscript — Pieter Wuille, Andrew Poelstra, Sanket Kanjalkar, Antoine Poinsot, Ava Chow, 2023.',
        fetched,
      },
    },
    {
      date: '2024',
      kind: 'publication',
      event: '公開 btcd 的鏈分裂漏洞 CVE-2024-38365。',
      source: {
        url: SITE,
        quote: 'CVE-2024-38365 - chain split vulnerability in btcd',
        fetched,
      },
    },
    {
      date: '2025-04-11',
      kind: 'publication',
      event: '撰寫的軟分叉提案 BIP 54（Consensus Cleanup）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0054.md`,
        quote: 'Title: Consensus Cleanup Authors: Antoine Poinsot',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'publication',
      event: '公開 Bitcoin Core 可被反覆拖延數秒的漏洞 CVE-2025-46598。',
      source: {
        url: SITE,
        quote: 'CVE-2025-46598 - Bitcoin Core could be repeatedly stalled for multiple seconds',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Liana', url: 'https://github.com/wizardsardine/liana', kind: 'software' },
    {
      title: 'BIP 54: Consensus Cleanup',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0054.md',
      kind: 'spec',
    },
  ],
  bipAuthorNames: ['Antoine Poinsot'],
  links: [
    { label: '個人網站', url: 'https://antoinep.com/' },
    { label: 'GitHub（darosior）', url: 'https://github.com/darosior' },
    { label: 'X（@darosior）', url: 'https://x.com/darosior' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Core',
    'Miniscript',
    'Consensus Cleanup',
    'Bitcoin vaults',
    'Liana',
  ],
};
