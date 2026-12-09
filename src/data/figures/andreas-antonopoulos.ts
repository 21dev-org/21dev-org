import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://aantonop.com/about/';

export const figure: Figure = {
  slug: 'andreas-antonopoulos',
  name: 'Andreas M. Antonopoulos',
  group: 'education',
  tagline:
    '技術書《Mastering Bitcoin》與《Mastering the Lightning Network》的作者，曾任 Let’s Talk Bitcoin podcast 固定主持人。',
  summary:
    'Andreas M. Antonopoulos 撰寫了技術書《Mastering Bitcoin》（2023 年出版第三版），並與 Olaoluwa Osuntokun、Rene Pickhardt 合著《Mastering the Lightning Network》（2021）。Andreas M. Antonopoulos 曾任尼科西亞大學 Introduction to Digital Currencies 課程的 teaching fellow，也曾是 Let’s Talk Bitcoin podcast 的固定主持人。本人網站寫到，2013 年提出「not your keys, not your coins」一語，2025 年退出公開生活。',
  roles: [
    {
      label: '作者',
      org: 'Mastering Bitcoin',
      asOf: '2026-12-09',
      source: {
        url: ABOUT,
        quote: 'He wrote and co-authored the best-selling technical books Mastering Bitcoin',
        fetched,
      },
    },
    {
      label: 'Teaching fellow（Introduction to Digital Currencies）',
      org: 'University of Nicosia',
      ended: true,
      source: {
        url: ABOUT,
        quote:
          'Andreas served as a teaching fellow for the free Introduction to Digital Currencies course offered to the public by the University of Nicosia',
        fetched,
      },
    },
    {
      label: '固定主持人',
      org: 'Let’s Talk Bitcoin',
      ended: true,
      source: {
        url: ABOUT,
        quote: 'was a permanent host of the Let’s Talk Bitcoin podcast',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2013',
      kind: 'event',
      event: '據本人網站，提出「not your keys, not your coins」一語。',
      source: {
        url: ABOUT,
        quote: 'In 2013, he coined the phrase “not your keys, not your coins,”',
        fetched,
      },
    },
    {
      date: '2021-12-21',
      kind: 'publication',
      event:
        '與 Olaoluwa Osuntokun、Rene Pickhardt 合著的《Mastering the Lightning Network》由 O’Reilly 出版。',
      source: {
        url: 'https://github.com/lnbook/lnbook',
        quote:
          "Mastering the Lightning Network is an O'Reilly Media book, by authors Andreas M. Antonopoulos ( @aantonop ), Olaoluwa Osuntokun ( @roasbeef ), Rene Pickhardt ( @renepickhardt ). It was published on Dec 21, 2021",
        fetched,
      },
    },
    {
      date: '2023-12',
      kind: 'publication',
      event: '《Mastering Bitcoin》第三版出版。',
      source: {
        url: 'https://github.com/bitcoinbook/bitcoinbook',
        quote: 'The third edition, first print, published in December 2023',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'event',
      event: '退出公開生活。',
      source: {
        url: 'https://aantonop.com/',
        quote: 'In 2025, Andreas retired from public life',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Mastering Bitcoin', url: 'https://github.com/bitcoinbook/bitcoinbook', kind: 'book' },
    {
      title: 'Mastering the Lightning Network',
      url: 'https://github.com/lnbook/lnbook',
      kind: 'book',
      year: '2021',
    },
  ],
  links: [{ label: '個人網站 aantonop.com', url: 'https://aantonop.com/' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Bitcoin education', 'Self-custody'],
};
