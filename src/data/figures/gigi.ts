import type { Figure } from './types';

const fetched = '2026-12-09';
const OS = 'https://opensats.org/about/dergigi';

export const figure: Figure = {
  slug: 'gigi',
  name: 'Gigi',
  pseudonymous: true,
  group: 'education',
  tagline: '《21 Lessons》與〈Bitcoin Is Time〉作者，OpenSats 總裁兼執行長。',
  summary:
    'Gigi 是《21 Lessons》的作者，2021 年的〈Bitcoin Is Time〉一文寫明它是當時撰寫中的《21 Ways》的一章。Gigi 擔任 OpenSats 的總裁兼執行長（President & Executive Director），2019 年與共同主持人創辦德語比特幣 Podcast「Einundzwanzig」，2023 年發起面向自由科技開發者的 Sovereign Engineering。',
  roles: [
    {
      label: '總裁兼執行長（President & Executive Director）',
      org: 'OpenSats',
      current: true,
      source: {
        url: OS,
        quote: 'As the president and executive director of OpenSats',
        fetched,
      },
    },
    {
      label: '作者',
      org: '21 Lessons',
      current: true,
      source: { url: OS, quote: 'Gigi is the author of 21 Lessons', fetched },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'work',
      event: '與共同主持人創辦德語比特幣 Podcast「Einundzwanzig」。',
      source: {
        url: OS,
        quote:
          'In 2019 he launched the German-speaking Bitcoin podcast " Einundzwanzig " with one of his co-hosts',
        fetched,
      },
    },
    {
      date: '2021-01-14',
      kind: 'publication',
      event: '發表〈Bitcoin Is Time〉，文中寫明這是當時撰寫中的《21 Ways》的一章。',
      source: {
        url: 'https://dergigi.com/2021/01/14/bitcoin-is-time/',
        quote: 'Bitcoin Is Time is a chapter of my upcoming book 21 Ways .',
        fetched,
      },
    },
    {
      date: '2023',
      kind: 'work',
      event: '發起 Sovereign Engineering，一個面向自由科技開發者的計畫。',
      source: {
        url: OS,
        quote: 'In 2023 he launched Sovereign Engineering , a program for freedom tech builders',
        fetched,
      },
    },
  ],
  works: [
    { title: '21 Lessons', url: 'https://21lessons.com/', kind: 'book' },
    {
      title: 'Bitcoin Is Time',
      url: 'https://dergigi.com/2021/01/14/bitcoin-is-time/',
      kind: 'article',
      year: '2021',
    },
  ],
  links: [
    { label: '個人網站 dergigi.com', url: 'https://dergigi.com/' },
    { label: 'GitHub（dergigi）', url: 'https://github.com/dergigi' },
  ],
  knowsAbout: ['Bitcoin', 'Nostr', 'Bitcoin education', 'Open-source funding'],
};
