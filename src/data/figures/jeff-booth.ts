import type { Figure } from './types';

const fetched = '2026-12-09';
const TEAM = 'https://www.egodeath.capital/team';

export const figure: Figure = {
  slug: 'jeff-booth',
  name: 'Jeff Booth',
  group: 'business',
  tagline: 'Ego Death Capital 創始合夥人，《The Price of Tomorrow》作者。',
  summary:
    'Jeff Booth 是 Ego Death Capital 的創始合夥人，多次創業，並有數十年輔導新創公司的經驗。著有《The Price of Tomorrow》，2020 年上 Stephan Livera Podcast 談比特幣與通縮的未來。',
  roles: [
    {
      label: '創始合夥人（founding partner）',
      org: 'Ego Death Capital',
      current: true,
      source: { url: TEAM, quote: 'jeff booth founding partner multi-time entrepreneur.', fetched },
    },
    {
      label: '《The Price of Tomorrow》作者',
      asOf: fetched,
      source: {
        url: TEAM,
        quote:
          'jeff booth founding partner multi-time entrepreneur. decades experience advising startups. author, The Price of Tomorrow.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020-07-10',
      kind: 'event',
      event: '上 Stephan Livera Podcast 第 191 集〈Bitcoin & Our Deflationary Future〉。',
      source: {
        url: 'https://stephanlivera.com/episode/191/',
        quote: 'SLP191 Bitcoin & Our Deflationary Future with Jeff Booth DATE 10 July 2020',
        fetched,
      },
    },
  ],
  links: [{ label: 'X（@JeffBooth）', url: 'https://x.com/JeffBooth' }],
  knowsAbout: ['Bitcoin', 'Deflation', 'Venture capital'],
};
