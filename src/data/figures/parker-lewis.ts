import type { Figure } from './types';

const fetched = '2026-12-09';
const GTS = 'https://graduallythensuddenly.xyz';

export const figure: Figure = {
  slug: 'parker-lewis',
  name: 'Parker Lewis',
  group: 'education',
  tagline: '比特幣文章系列《Gradually, Then Suddenly》作者，Zaprite 業務發展主管。',
  summary:
    'Parker Lewis 寫了比特幣文章系列《Gradually, Then Suddenly》：2019 年在 Unchained 部落格發表〈Bitcoin is Not Too Slow〉、〈Bitcoin, Not Blockchain〉等篇，2022 年 12 月創辦同名的獨立刊物。2023 年與 Will Cole 一同加入 Zaprite 從事比特幣支付，現任業務發展主管；2025 年與 Marty Bent 及 TFTC 團隊推出 podcast《Center of Hash》。',
  roles: [
    {
      label: '業務發展主管（Head of Business Development）',
      org: 'Zaprite',
      current: true,
      source: {
        url: 'https://zaprite.com/about',
        quote: 'Parker Lewis Head of Business Development',
        fetched,
      },
    },
    {
      label: '《Gradually, Then Suddenly》創辦人與作者',
      org: 'Gradually, Then Suddenly',
      since: '2022-12',
      source: {
        url: `${GTS}/about/`,
        quote:
          'Gradually, Then Suddenly is an independent publication launched in December 2022 by Parker Lewis about bitcoin.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-08-23',
      kind: 'publication',
      event:
        '在 Unchained 部落格發表《Gradually, Then Suddenly》系列文章〈Bitcoin is Not Too Slow〉。',
      source: {
        url: 'https://unchained.com/blog/bitcoin-is-not-too-slow/',
        quote: 'Bitcoin is Not Too Slow Parker Lewis Gradually, Then Suddenly',
        fetched,
      },
    },
    {
      date: '2019-09-06',
      kind: 'publication',
      event:
        '在 Unchained 部落格發表《Gradually, Then Suddenly》系列文章〈Bitcoin, Not Blockchain〉。',
      source: {
        url: 'https://unchained.com/blog/bitcoin-not-blockchain/',
        quote: 'Bitcoin, Not Blockchain Parker Lewis Gradually, Then Suddenly',
        fetched,
      },
    },
    {
      date: '2023-08-17',
      kind: 'role',
      event: '宣布與 Will Cole 一同加入 Zaprite，從事比特幣支付。',
      source: {
        url: `${GTS}/joining-zaprite/`,
        quote:
          "I'm excited to announce that both myself and Will Cole are joining Zaprite to work on bitcoin payments.",
        fetched,
      },
    },
    {
      date: '2025-07-29',
      kind: 'work',
      event: '宣布與 TFTC 團隊及 Marty Bent 推出 podcast《Center of Hash》。',
      source: {
        url: `${GTS}/center-of-hash-a-tftc-podcast/`,
        quote:
          "I'm excited to announce a new project I've been working on with the team at TFTC.io and my good friend Marty Bent: Center of Hash",
        fetched,
      },
    },
  ],
  works: [
    { title: 'Gradually, Then Suddenly（刊物）', url: `${GTS}/`, kind: 'site' },
    {
      title: 'Gradually, Then Suddenly（Unchained 系列文章）',
      url: 'https://unchained.com/blog/category/gradually-then-suddenly/',
      kind: 'article',
    },
  ],
  links: [
    { label: 'Gradually, Then Suddenly', url: `${GTS}/` },
    { label: 'X（@parkeralewis）', url: 'https://x.com/parkeralewis' },
  ],
  knowsAbout: ['Bitcoin', 'Monetary economics', 'Bitcoin payments'],
};
