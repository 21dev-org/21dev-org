import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const BRINK = 'https://brink.dev/blog/2025/01/04/glorias-brink-epoch/';
const DROP = 'https://github.com/bitcoin/bitcoin/pull/34517';

export const figure: Figure = {
  slug: 'gloria-zhao',
  name: 'Gloria Zhao',
  group: 'core',
  tagline:
    '曾任 Bitcoin Core 的 mempool 維護者，Package Relay（BIP 331）與 TRUC（BIP 431）的作者。',
  summary:
    'Gloria Zhao（GitHub：glozow）2021 年 1 月成為第一位受 Brink 資助的工程師。Gloria Zhao 撰寫了 BIP 331（Ancestor Package Relay）與 BIP 431（Topology Restrictions for Pinning）；Brink 2025 年的文章指出 Gloria Zhao 的 1P1C relay、BIP 431 TRUC 交易與 1P1C package RBF 等專案收錄於 Bitcoin Core 28.0。2022 年 7 月成為負責 mempool 與 policy 程式碼的 Bitcoin Core 維護者，2026 年 2 月將自己的金鑰從 trusted-keys 移除、卸下維護者角色。',
  roles: [
    {
      label: '維護者（mempool 與 policy）',
      org: 'Bitcoin Core',
      since: '2022-07',
      until: '2026-02',
      source: {
        url: DROP,
        quote:
          'I was added as a maintainer ~3.5 years ago in recognition that mempool needed extra attention and work.',
        fetched,
      },
    },
    {
      label: '工程師（第一位受 Brink 資助的工程師）',
      org: 'Brink',
      since: '2021-01',
      ended: true,
      source: {
        url: BRINK,
        quote: 'Gloria joined us on January 4, 2021 as the first engineer funded by Brink.',
        fetched,
      },
    },
    {
      label: '資助委員會成員',
      org: 'Brink',
      since: '2023',
      ended: true,
      source: {
        url: BRINK,
        quote:
          'In 2023, Brink continued support for Gloria and her work and, recognizing the valuable technical perspectives she has on the Bitcoin Core project, also invited her to join our grant committee',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-01-14',
      kind: 'work',
      event:
        'Bitcoin Core 0.21.0 發布，收錄 glozow 將過高手續費檢查從 mempool 移到客戶端的修改（#19339）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.21.0/',
        quote: '#19339 re-delegate absurd fee checking from mempool to clients (glozow)',
        fetched,
      },
    },
    {
      date: '2021-09-13',
      kind: 'work',
      event:
        'Bitcoin Core 22.0 發布，收錄 glozow 讓 testmempoolaccept 支援交易包（package）的修改（#20833）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/22.0/',
        quote: '#20833 rpc/validation: enable packages through testmempoolaccept (glozow)',
        fetched,
      },
    },
    {
      date: '2022-07',
      kind: 'role',
      event: '提交 PR #25524（add glozow to trusted-keys），以維護 mempool 與 policy 程式碼。',
      source: {
        url: 'https://github.com/bitcoin/bitcoin/pull/25524',
        quote: 'For maintaining mempool and policy areas of the codebase',
        fetched,
      },
    },
    {
      date: '2022-08-08',
      kind: 'publication',
      event: '撰寫的 BIP 331（Ancestor Package Relay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0331.mediawiki`,
        quote:
          'Title: Ancestor Package Relay Authors: Gloria Zhao Status: Draft Type: Specification Assigned: 2022-08-08',
        fetched,
      },
    },
    {
      date: '2024-01-10',
      kind: 'publication',
      event: '撰寫的 BIP 431（Topology Restrictions for Pinning）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0431.mediawiki`,
        quote:
          'Title: Topology Restrictions for Pinning Authors: Gloria Zhao Status: Draft Type: Informational Assigned: 2024-01-10',
        fetched,
      },
    },
    {
      date: '2024',
      kind: 'work',
      event:
        'Gloria Zhao 的多個專案收錄於 Bitcoin Core 28.0：1P1C relay、BIP 431 TRUC 交易與 1P1C package RBF。',
      source: {
        url: BRINK,
        quote:
          'many of her projects were included in the recent Bitcoin Core 28.0 release , including one parent one child (1P1C) relay, BIP 431 TRUC transactions, and 1P1C package RBF.',
        fetched,
      },
    },
    {
      date: '2026-02',
      kind: 'role',
      event: '提交 PR #34517（drop my key from trusted-keys），卸下 mempool 維護者的角色。',
      source: {
        url: DROP,
        quote: 'Here is a natural stopping point for a mempool maintainer.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'BIP 331: Ancestor Package Relay',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0331.mediawiki',
      kind: 'spec',
      year: '2022',
    },
    {
      title: 'BIP 431: Topology Restrictions for Pinning',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0431.mediawiki',
      kind: 'spec',
      year: '2024',
    },
  ],
  bipAuthorNames: ['Gloria Zhao'],
  links: [{ label: 'GitHub（glozow）', url: 'https://github.com/glozow' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Mempool policy', 'Package relay', 'TRUC transactions'],
};
