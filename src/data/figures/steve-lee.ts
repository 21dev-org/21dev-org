import type { Figure } from './types';

const fetched = '2026-12-09';
const SPIRAL_BLOG = 'https://spiral.xyz/blog/we-were-square-crypto-now-were-spiral/';

export const figure: Figure = {
  slug: 'steve-lee',
  name: 'Steve Lee',
  group: 'business',
  tagline:
    'Spiral（前身為 Square Crypto）的負責人，該團隊以 Lightning Development Kit 為主要投入。',
  summary:
    'Steve Lee 是 Spiral 的負責人（Spiral Lead）。Spiral 前身為 Square Crypto，團隊聘請了曾任 Google 產品總監的他；2021 年 12 月 Square Crypto 更名為 Spiral，並表示將持續以 Lightning Development Kit（LDK）為核心團隊的主要投入。',
  roles: [
    {
      label: '負責人（Spiral Lead）',
      org: 'Spiral',
      current: true,
      source: {
        url: 'https://spiral.xyz/team',
        quote: 'Steve Lee Tyrannicus Dominus ROLE: Spiral Lead',
        fetched,
      },
    },
    {
      label: '成員（前 Google 產品總監）',
      org: 'Square Crypto',
      source: {
        url: SPIRAL_BLOG,
        quote: 'Then, for balance, we hired ex-Google Product Director Steve Lee.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-12',
      kind: 'event',
      event: 'ZmnSCPxj 在工作紀錄中為獲得的資助感謝 Square Crypto 與 Steve Lee。',
      source: {
        url: 'https://zmnscpxj.github.io/activity/2019-12-19.html',
        quote:
          'Grant announcement last week had a number of well-wishers congratuliating me, so let me again thank them and Square Crypto and Steve Lee.',
        fetched,
      },
    },
    {
      date: '2021-12-01',
      kind: 'event',
      event: 'Square Crypto 更名為 Spiral，並宣布持續以 Lightning Development Kit 為主要投入。',
      source: {
        url: SPIRAL_BLOG,
        quote:
          'We expect the Lightning Development Kit to continue receiving a major investment of our core team’s time.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Spiral', url: 'https://spiral.xyz/', kind: 'site' },
    { title: 'Lightning Development Kit', url: 'https://lightningdevkit.org/', kind: 'software' },
  ],
  links: [
    { label: 'GitHub（moneyball）', url: 'https://github.com/moneyball' },
    { label: 'X（@moneyball）', url: 'https://x.com/moneyball' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Development Kit', 'Open-source funding'],
};
