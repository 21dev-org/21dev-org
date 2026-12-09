import type { Figure } from './types';

const fetched = '2026-12-09';
const JAN3 = 'https://jan3.com/about';
const BS2017 =
  'https://web.archive.org/web/20210418053857/https://www.blockstream.com/2017/04/12/en-why-i-joined-blockstream-samson-mow/';

export const figure: Figure = {
  slug: 'samson-mow',
  name: 'Samson Mow',
  group: 'business',
  tagline: 'JAN3 執行長，2017 年加入 Blockstream 擔任 Chief Strategy Officer。',
  summary:
    'Samson Mow 是 JAN3 的執行長（Chief Executive Officer）。他在 2013 年從一篇 TechCrunch 文章認識比特幣，2017 年 4 月在 Blockstream 部落格宣布加入該公司擔任 Chief Strategy Officer。',
  roles: [
    {
      label: '執行長（Chief Executive Officer）',
      org: 'JAN3',
      current: true,
      source: { url: JAN3, quote: 'Chief Executive Officer Samson Mow', fetched },
    },
  ],
  timeline: [
    {
      date: '2013',
      kind: 'event',
      event: '從一篇 TechCrunch 文章第一次認識比特幣。',
      source: {
        url: BS2017,
        quote: 'I first learned about Bitcoin from a TechCrunch article in 2013',
        fetched,
      },
    },
    {
      date: '2017-04-12',
      kind: 'role',
      event: '在 Blockstream 部落格宣布加入 Blockstream 擔任 Chief Strategy Officer。',
      source: {
        url: BS2017,
        quote:
          'I’m very excited to take the next step in my career and announce that I’ve joined Blockstream as Chief Strategy Officer.',
        fetched,
      },
    },
  ],
  links: [{ label: 'JAN3 團隊介紹', url: JAN3, archive: true }],
  knowsAbout: ['Bitcoin', 'Bitcoin adoption'],
};
