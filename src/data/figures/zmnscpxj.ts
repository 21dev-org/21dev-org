import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'zmnscpxj',
  name: 'ZmnSCPxj',
  pseudonymous: true,
  group: 'lightning',
  tagline: '比特幣與閃電網路研究者，Core Lightning 自動節點管理器 CLBOSS 的原作者。',
  summary:
    'ZmnSCPxj 在 lightning-dev 郵件列表與個人網站上撰寫通道工廠、閃電網路拓撲與 CoinJoin 等主題的技術文章，2019 年曾獲 Square Crypto 資助。也是 Core Lightning 自動節點管理器 CLBOSS 的原作者與維護者，主儲存庫在 2025 年移交給 Ken Sedgwick 維護。',
  roles: [
    {
      label: '比特幣與閃電網路研究、寫作',
      current: true,
      source: {
        url: 'https://zmnscpxj.github.io/about.html',
        quote: 'my work on Bitcoin and the Lightning Network',
        fetched,
      },
    },
    {
      label: '原作者與維護者',
      org: 'CLBOSS',
      until: '2025',
      source: {
        url: 'https://github.com/ZmnSCPxj/clboss',
        quote: 'This repository was originally created and maintained by ZmnSCPxj.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2018',
      kind: 'publication',
      event:
        '在個人網站發表〈Cyclic Superhubs as Solution Towards Reasonable Lightning Network Topology〉。',
      source: {
        url: 'https://zmnscpxj.github.io/offchain/cyclicsuperhubs.html',
        quote: '© 2018 ZmnSCPxj. Released under CC-BY.',
        fetched,
      },
    },
    {
      date: '2019',
      kind: 'publication',
      event: '在個人網站發表〈Chaumian CoinJoinXT〉。',
      source: {
        url: 'https://zmnscpxj.github.io/bitcoin/coinjoinxt.html',
        quote: '© 2019 ZmnSCPxj. Released under CC-BY.',
        fetched,
      },
    },
    {
      date: '2019-04-01',
      kind: 'publication',
      event:
        '在 lightning-dev 回覆〈Eltoo in a tree〉，討論通道工廠與 eltoo（Decker-Russell-Osuntokun）的關係。',
      source: {
        url: 'https://www.mail-archive.com/lightning-dev@lists.linuxfoundation.org/msg01214.html',
        quote:
          'It is likely that channel factories of some form will be created after we can get Decker-Russell-Osuntokun',
        fetched,
      },
    },
    {
      date: '2019-12',
      kind: 'event',
      event: '在工作紀錄中提到獲得 Square Crypto 的資助並致謝。',
      source: {
        url: 'https://zmnscpxj.github.io/activity/2019-12-19.html',
        quote:
          'Grant announcement last week had a number of well-wishers congratuliating me, so let me again thank them and Square Crypto and Steve Lee.',
        fetched,
      },
    },
    {
      date: '2022-04-12',
      kind: 'publication',
      event:
        '更新 CLBOSS 系列文章〈Overall Architecture〉，說明這個 Core Lightning 自動節點管理器的整體架構。',
      source: {
        url: 'https://zmnscpxj.github.io/clboss/00-overall.html',
        quote: 'Updated: 2022-04-12',
        fetched,
      },
    },
    {
      date: '2022-02-17',
      kind: 'publication',
      event: '在 lightning-dev 建議新版 gossip 協定預先支援由通道工廠承載的公開通道。',
      source: {
        url: 'https://www.mail-archive.com/lightning-dev@lists.linuxfoundation.org/msg02730.html',
        quote:
          'If we are going to switch to a new gossip version, should we prepare now for published channels that are backed by channel factories?',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'event',
      event: 'CLBOSS 主儲存庫移交給 Ken Sedgwick 維護。',
      source: {
        url: 'https://github.com/ZmnSCPxj/clboss',
        quote:
          'In 2025, the top-level CLBOSS repository was transferred to Ken Sedgwick, who is the current maintainer.',
        fetched,
      },
    },
  ],
  works: [
    { title: '個人網站文章', url: 'https://zmnscpxj.github.io/', kind: 'site' },
    { title: 'CLBOSS', url: 'https://github.com/ZmnSCPxj/clboss', kind: 'software' },
  ],
  links: [
    { label: '個人網站', url: 'https://zmnscpxj.github.io/' },
    { label: 'GitHub', url: 'https://github.com/ZmnSCPxj' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Lightning Network',
    'Channel factories',
    'Core Lightning',
    'CLBOSS',
    'CoinJoin',
  ],
};
