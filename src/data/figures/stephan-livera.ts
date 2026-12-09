import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://stephanlivera.com/';

export const figure: Figure = {
  slug: 'stephan-livera',
  name: 'Stephan Livera',
  group: 'education',
  tagline: 'Stephan Livera Podcast 主持人，節目第一集於 2018 年 7 月播出。',
  summary:
    'Stephan Livera 主持 Stephan Livera Podcast，訪談形塑比特幣的建造者、開發者、創辦人與思想者（builders, developers, founders and thinkers），主題涵蓋自我託管、閃電網路、支付與挖礦。節目第一集於 2018 年 7 月播出，來賓是 Saifedean Ammous。',
  roles: [
    {
      label: '主持人',
      org: 'Stephan Livera Podcast',
      current: true,
      source: {
        url: SITE,
        quote:
          'Stephan Livera talks with the builders, developers, founders and thinkers shaping Bitcoin, covering self-custody, Lightning, payments, mining, markets and where Bitcoin goes next.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2018-07-23',
      kind: 'work',
      event: 'Stephan Livera Podcast 第一集（SLP1）播出，來賓是 Saifedean Ammous。',
      source: {
        url: 'https://stephanlivera.com/episode/1/',
        quote:
          "Okay, guys, welcome to the first show. For the first guest, we've got Saifedean Ammous.",
        fetched,
      },
    },
  ],
  works: [{ title: 'Stephan Livera Podcast', url: SITE, kind: 'site' }],
  links: [
    { label: 'Stephan Livera Podcast', url: SITE },
    { label: 'X（@stephanlivera）', url: 'https://x.com/stephanlivera' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin podcasts', 'Self-custody', 'Lightning Network'],
};
