import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://saifedean.com/about/';

export const figure: Figure = {
  slug: 'saifedean-ammous',
  name: 'Saifedean Ammous',
  group: 'education',
  tagline:
    '《The Bitcoin Standard》與《The Fiat Standard》作者，主持 The Bitcoin Standard Podcast。',
  summary:
    'Saifedean Ammous 著有 2018 年出版、探討貨幣史與比特幣經濟論證的《The Bitcoin Standard》，以及 2021 年的《The Fiat Standard》。目前主持 The Bitcoin Standard Podcast，並開設關於比特幣、貨幣與經濟學的錄製課程。',
  roles: [
    {
      label: '主持人',
      org: 'The Bitcoin Standard Podcast',
      current: true,
      source: {
        url: ABOUT,
        quote:
          'He hosts The Bitcoin Standard Podcast and teaches recorded courses on Bitcoin, money and economics.',
        fetched,
      },
    },
    {
      label: '比特幣、貨幣與經濟學課程講師',
      current: true,
      source: {
        url: ABOUT,
        quote: 'teaches recorded courses on Bitcoin, money and economics',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2018',
      kind: 'publication',
      event: '出版《The Bitcoin Standard》，探討貨幣史與比特幣的經濟論證。',
      source: {
        url: ABOUT,
        quote:
          'Saifedean Ammous is the author of The Bitcoin Standard, published in 2018, which examines monetary history and the economic case for Bitcoin.',
        fetched,
      },
    },
    {
      date: '2018-07-23',
      kind: 'event',
      event: '擔任 Stephan Livera Podcast 第一集（SLP1）的來賓。',
      source: {
        url: 'https://stephanlivera.com/episode/1/',
        quote: 'SLP1 Bitcoin as Sound Money with Saifedean Ammous DATE 23 July 2018',
        fetched,
      },
    },
    {
      date: '2021',
      kind: 'publication',
      event: '出版《The Fiat Standard》。',
      source: { url: ABOUT, quote: 'He followed it with The Fiat Standard in 2021', fetched },
    },
  ],
  works: [
    {
      title: 'The Bitcoin Standard',
      url: 'https://saifedean.com/books/',
      kind: 'book',
      year: '2018',
    },
    { title: 'The Fiat Standard', url: 'https://saifedean.com/books/', kind: 'book', year: '2021' },
  ],
  links: [{ label: '個人網站', url: 'https://saifedean.com/' }],
  knowsAbout: ['Bitcoin', 'Monetary history', 'Economics'],
};
