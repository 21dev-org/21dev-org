import type { Figure } from './types';

const fetched = '2026-12-09';
const BASE58 = 'https://base58.school/about';

export const figure: Figure = {
  slug: 'lisa-neigut',
  name: 'Lisa Neigut',
  group: 'lightning',
  tagline:
    'Core Lightning 協定開發者（niftynei，目前自 Blockstream 休假中），提出閃電網路雙向注資規範與 liquidity ads 草案，Base58 創辦人。',
  summary:
    'Lisa Neigut（niftynei）是 Blockstream 的 Core Lightning 協定開發者，目前休假中（sabbatical），也是 Base58 的創辦人，並主辦開發者研討會系列 bitcoin++。在 BOLTs 提出雙向注資（dual-funding）流程，該 PR 於 2024 年併入規範，另提出 liquidity ads（option_will_fund）草案。2023 年 5 月至 2025 年 6 月曾任 OpenSats 董事會成員。',
  roles: [
    {
      label: '創辦人',
      org: 'Base58',
      current: true,
      source: { url: BASE58, quote: 'niftynei Founder nifty, aka Lisa Neigut', fetched },
    },
    {
      label: 'Core Lightning 協定開發者（休假中）',
      org: 'Blockstream',
      current: true,
      source: {
        url: BASE58,
        quote:
          'A lightning protocol developer at Blockstream for Core Lightning by day, she leads Base58 bitcoin protocol classes at night. nifty is currently on sabbatical from Blockstream',
        fetched,
      },
    },
    {
      label: '主辦開發者研討會系列',
      org: 'bitcoin++',
      current: true,
      source: {
        url: BASE58,
        quote: 'running the international dev conference series bitcoin++',
        fetched,
      },
    },
    {
      label: '董事會成員',
      org: 'OpenSats',
      since: '2023-05',
      until: '2025-06',
      source: {
        url: 'https://opensats.org/about/niftynei',
        quote: 'Nifty used to be on the OpenSats board from May 2023 to June 2025.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-06-29',
      kind: 'event',
      event:
        'c-lightning 0.7.1 發布，版本說明稱 Lisa Neigut 為 C-Lightning 核心團隊成員，並由 Lisa Neigut 為這一版命名。',
      source: {
        url: 'https://raw.githubusercontent.com/ElementsProject/lightning/master/CHANGELOG.md',
        quote: 'This release was named by (C-Lightning Core Team member) Lisa Neigut @niftynei.',
        fetched,
      },
    },
    {
      date: '2021-03-02',
      kind: 'publication',
      event: '在 BOLTs 提出 PR #851，以 interactive-tx 協定加入雙向注資（dual-funding）流程。',
      source: {
        url: 'https://github.com/lightning/bolts/pull/851',
        quote:
          'interactive-tx: Add dual-funding flow, using the interactive tx protocol (feature 28/29) by niftynei',
        fetched,
      },
    },
    {
      date: '2021-06-07',
      kind: 'publication',
      event: '在 BOLTs 提出 PR #878 草案，為雙向注資流程加入 liquidity ads（option_will_fund）。',
      source: {
        url: 'https://github.com/lightning/bolts/pull/878',
        quote: "Draft spec for adding 'liquidity ads' to the dual-funding flow.",
        fetched,
      },
    },
    {
      date: '2024-02-13',
      kind: 'event',
      event: '雙向注資的 PR #851 併入 lightning/bolts 主幹。',
      source: {
        url: 'https://github.com/lightning/bolts/pull/851',
        quote: 'merged 21 commits into lightning:master',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Base58', url: 'https://base58.school/', kind: 'site' },
    { title: 'bitcoin++', url: 'https://btcpp.dev/', kind: 'site' },
  ],
  links: [
    { label: 'GitHub（niftynei）', url: 'https://github.com/niftynei' },
    { label: 'X（@niftynei）', url: 'https://x.com/niftynei' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Core Lightning', 'Dual funding', 'Liquidity ads'],
};
