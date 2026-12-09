import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const CHAINCODE = 'https://web.archive.org/web/20261208204850/https://chaincode.com/team';

export const figure: Figure = {
  slug: 'suhas-daftuar',
  name: 'Suhas Daftuar',
  group: 'core',
  tagline:
    'Chaincode Labs 共同創辦人，sendheaders、WTXID 交易中繼等 BIP 的作者，與 sipa 共同提出 cluster mempool 設計。',
  summary:
    'Suhas Daftuar（GitHub：sdaftuar）在 2014 年共同創辦 Chaincode Labs。撰寫了 BIP 130（sendheaders）、BIP 90（Buried Deployments）與 BIP 339（WTXID 交易中繼）等規範。2023 年起與 sipa 提出新的 mempool 設計（cluster mempool），實作的 PR #33629 於 2025 年 11 月合併進 Bitcoin Core。',
  roles: [
    {
      label: '共同創辦人',
      org: 'Chaincode Labs',
      since: '2014',
      source: {
        url: CHAINCODE,
        quote: 'In 2014, Suhas co-founded Chaincode Labs with Alex',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014',
      kind: 'role',
      event: '共同創辦 Chaincode Labs。',
      source: {
        url: CHAINCODE,
        quote: 'In 2014, Suhas co-founded Chaincode Labs with Alex',
        fetched,
      },
    },
    {
      date: '2015-05-08',
      kind: 'publication',
      event: '撰寫的 BIP 130（sendheaders message）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0130.mediawiki`,
        quote:
          'Title: sendheaders message Authors: Suhas Daftuar Status: Deployed Type: Specification Assigned: 2015-05-08',
        fetched,
      },
    },
    {
      date: '2016-11-08',
      kind: 'publication',
      event: '撰寫的 BIP 90（Buried Deployments）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0090.mediawiki`,
        quote: 'Title: Buried Deployments Authors: Suhas Daftuar',
        fetched,
      },
    },
    {
      date: '2020-02-03',
      kind: 'publication',
      event: '撰寫的 BIP 339（WTXID-based transaction relay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0339.mediawiki`,
        quote:
          'Title: WTXID-based transaction relay Authors: Suhas Daftuar Status: Deployed Type: Specification Assigned: 2020-02-03',
        fetched,
      },
    },
    {
      date: '2023-05-16',
      kind: 'work',
      event:
        '在 Bitcoin Core 的 GitHub 開立 issue〈Proposal for a new mempool design〉（#27677），整理與 sipa 重新設計 mempool 的構想。',
      source: {
        url: 'https://github.com/bitcoin/bitcoin/issues/27677',
        quote:
          "@sipa and I gave a presentation to some other developers recently about some work we've been doing to redesign how the mempool works",
        fetched,
      },
    },
    {
      date: '2024-01-09',
      kind: 'publication',
      event:
        '在 Delving Bitcoin 發表〈An overview of the cluster mempool proposal〉，概述這個新的 mempool 設計。',
      source: {
        url: 'https://delvingbitcoin.org/t/an-overview-of-the-cluster-mempool-proposal/393',
        quote: 'Last spring, @sipa and I first floated a concept for a new mempool design',
        fetched,
      },
    },
    {
      date: '2025-11-25',
      kind: 'work',
      event: '提交的 Cluster mempool PR（#33629）由 fanquake 合併進 Bitcoin Core。',
      source: {
        url: 'https://github.com/bitcoin/bitcoin/pull/33629',
        quote:
          'Cluster mempool # 33629 fanquake merged 65 commits into bitcoin:master bitcoin/bitcoin:master from sdaftuar:2025-02-cluster-mempool',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'An overview of the cluster mempool proposal',
      url: 'https://delvingbitcoin.org/t/an-overview-of-the-cluster-mempool-proposal/393',
      kind: 'article',
      year: '2024',
    },
  ],
  bipAuthorNames: ['Suhas Daftuar'],
  links: [{ label: 'GitHub（sdaftuar）', url: 'https://github.com/sdaftuar' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Mempool policy', 'Cluster mempool', 'P2P network'],
};
