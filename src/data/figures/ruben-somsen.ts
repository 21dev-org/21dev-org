import type { Figure } from './types';

const fetched = '2026-12-09';
const GIST = 'https://gist.github.com/RubenSomsen/c9f0a92493e06b0e29acced61ca9f49a';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'ruben-somsen',
  name: 'Ruben Somsen',
  group: 'core',
  tagline: '比特幣協定設計者，Silent Payments（BIP 352）共同作者，2140 Foundation 共同創辦人。',
  summary:
    'Ruben Somsen 從事比特幣協定設計，作品包括 SwiftSync、Silent Payments、Spacechains 與 Statechains；2022 年提出的 Silent Payments 後來發展為 BIP 352，2024 年也與人合寫了 BIP 374（Discrete Log Equality Proofs）。與 Josie 共同創辦位於阿姆斯特丹的 2140 Foundation，作為歐洲的比特幣開發據點，並擔任 bitcoindev 郵件列表版主、參與 BIP 編輯流程。過去曾經營 Seoul Bitcoin Meetup（2014–2020），並共同主持 Unhashed Podcast（2018–2022）。',
  roles: [
    {
      label: '比特幣協定設計（SwiftSync、Silent Payments、Spacechains、Statechains）',
      current: true,
      source: {
        url: GIST,
        quote:
          'I do protocol design in order to enhance Bitcoin - SwiftSync, Silent Payments, Spacechains, Statechains, and more.',
        fetched,
      },
    },
    {
      label: '共同創辦人、董事（director）',
      org: '2140 Foundation',
      current: true,
      source: {
        url: GIST,
        quote:
          "I'm co-founder/director of the 2140 Foundation together with Josie. We're a stable and independent European hub for Bitcoin development with a physical office in Amsterdam",
        fetched,
      },
    },
    {
      label: 'bitcoindev 郵件列表版主，參與 BIP 編輯流程',
      current: true,
      source: {
        url: GIST,
        quote: 'I moderate the bitcoindev mailing list and am involved with the BIP editor process',
        fetched,
      },
    },
    {
      label: '經營者',
      org: 'Seoul Bitcoin Meetup',
      since: '2014',
      until: '2020',
      source: {
        url: GIST,
        quote: "In the past I've run the Seoul Bitcoin Meetup (2014-2020)",
        fetched,
      },
    },
    {
      label: '共同主持人',
      org: 'Unhashed Podcast',
      since: '2018',
      until: '2022',
      source: { url: GIST, quote: 'co-hosted the Unhashed Podcast (2018-2022)', fetched },
    },
  ],
  timeline: [
    {
      date: '2014',
      kind: 'role',
      event: '開始經營 Seoul Bitcoin Meetup（經營至 2020 年）。',
      source: {
        url: GIST,
        quote: "In the past I've run the Seoul Bitcoin Meetup (2014-2020)",
        fetched,
      },
    },
    {
      date: '2022-03-13',
      kind: 'publication',
      event: '以 gist 發表 Silent Payments 原始提案，後來發展為 BIP 352。',
      source: {
        url: `${BIPS}/bip-0352.mediawiki`,
        quote:
          'Discussion: 2022-03-13: https://gist.github.com/RubenSomsen/c43b79517e7cb701ebf77eec6dbb46b8 [gist] Original proposal',
        fetched,
      },
    },
    {
      date: '2023-03-09',
      kind: 'publication',
      event: '與 josibake、Sebastian Falbesoner 共同撰寫的 BIP 352（Silent Payments）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0352.mediawiki`,
        quote:
          'Title: Silent Payments Authors: josibake Ruben Somsen Sebastian Falbesoner Status: Complete Type: Specification Assigned: 2023-03-09',
        fetched,
      },
    },
    {
      date: '2024-12-26',
      kind: 'publication',
      event:
        '與 Andrew Toth、Sebastian Falbesoner 共同撰寫的 BIP 374（Discrete Log Equality Proofs）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0374.mediawiki`,
        quote:
          'Title: Discrete Log Equality Proofs Authors: Andrew Toth Ruben Somsen Sebastian Falbesoner Status: Draft Type: Specification Assigned: 2024-12-26',
        fetched,
      },
    },
  ],
  works: [
    { title: '作品連結總覽（gist）', url: GIST, kind: 'site' },
    {
      title: 'Silent Payments 原始提案',
      url: 'https://gist.github.com/RubenSomsen/c43b79517e7cb701ebf77eec6dbb46b8',
      kind: 'article',
      year: '2022',
    },
  ],
  bipAuthorNames: ['Ruben Somsen'],
  links: [
    { label: 'GitHub（RubenSomsen）', url: 'https://github.com/RubenSomsen' },
    { label: 'X（@SomsenRuben）', url: 'https://x.com/SomsenRuben' },
  ],
  knowsAbout: ['Bitcoin', 'Silent Payments', 'Statechains', 'Spacechains', 'SwiftSync'],
};
