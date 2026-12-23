import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://caitlin-long.com/about-caitlin/';

export const figure: Figure = {
  slug: 'caitlin-long',
  name: 'Caitlin Long',
  group: 'business',
  tagline: 'Custodia Bank 創辦人兼 CEO，曾任懷俄明州區塊鏈工作小組成員。',
  summary:
    'Caitlin Long 2012 年開始接觸比特幣，2018 到 2019 年獲懷俄明州州長任命加入區塊鏈工作小組，2020 到 2023 年也是該州 Blockchain Select Committee 的成員；2019 年曾撰文解讀懷俄明州已通過的 13 項區塊鏈相關法律。2020 年 Caitlin Long 創辦 Custodia Bank 並擔任 CEO，2023 年以傑出校友身分在懷俄明大學發表講座〈The Engineering of Bitcoin〉。',
  roles: [
    {
      label: '創辦人兼 CEO',
      org: 'Custodia Bank',
      since: '2020',
      current: true,
      source: { url: ABOUT, quote: 'Founder & CEO, Custodia Bank, 2020-present', fetched },
    },
    {
      label: '州長任命成員',
      org: 'Wyoming Blockchain Task Force',
      since: '2018',
      until: '2019',
      source: {
        url: ABOUT,
        quote: 'Wyoming Blockchain Task Force, gubernatorial appointee, 2018-2019',
        fetched,
      },
    },
    {
      label: '成員',
      org: 'Wyoming Blockchain Select Committee',
      since: '2020',
      until: '2023',
      source: { url: ABOUT, quote: 'Wyoming Blockchain Select Committee, 2020-2023', fetched },
    },
    {
      label: '主席',
      org: 'WyoHackathon',
      since: '2018',
      source: { url: ABOUT, quote: 'Chairman, WyoHackathon, 2018-present', fetched },
    },
    {
      label: '董事長兼總裁',
      org: 'Symbiont',
      since: '2016',
      until: '2018',
      source: { url: ABOUT, quote: 'Chairman & president, Symbiont, 2016-2018', fetched },
    },
  ],
  timeline: [
    {
      date: '2012',
      kind: 'event',
      event: '開始接觸比特幣。',
      source: {
        url: ABOUT,
        quote: 'Blockchain evangelist since 2014 and bitcoin since 2012',
        fetched,
      },
    },
    {
      date: '2018',
      kind: 'role',
      event: '獲州長任命加入懷俄明州區塊鏈工作小組（至 2019 年）。',
      source: {
        url: ABOUT,
        quote: 'Wyoming Blockchain Task Force, gubernatorial appointee, 2018-2019',
        fetched,
      },
    },
    {
      date: '2019-03-04',
      kind: 'publication',
      event:
        '發表〈What Do Wyoming’s 13 New Blockchain Laws Mean?〉，解讀懷俄明州已通過的 13 項區塊鏈相關法律。',
      source: {
        url: 'https://caitlin-long.com/what-do-wyomings-13-new-blockchain-laws-mean/',
        quote: 'Wyoming has now enacted a total of 13 blockchain-enabling laws',
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'role',
      event: '創辦 Custodia Bank 並擔任 CEO。',
      source: { url: ABOUT, quote: 'Founder & CEO, Custodia Bank, 2020-present', fetched },
    },
    {
      date: '2023-09-29',
      kind: 'publication',
      event: '在懷俄明大學發表講座〈The Engineering of Bitcoin〉。',
      source: {
        url: 'https://caitlin-long.com/the-engineering-of-bitcoin/',
        quote:
          'H.T. Person Distinguished Lecture September 29, 2023 by Caitlin Long, 2023 University of Wyoming Distinguished Alumni University of Wyoming College of Engineering & Physical Sciences',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'What Do Wyoming’s 13 New Blockchain Laws Mean?',
      url: 'https://caitlin-long.com/what-do-wyomings-13-new-blockchain-laws-mean/',
      kind: 'article',
      year: '2019',
    },
    {
      title: 'The Engineering of Bitcoin',
      url: 'https://caitlin-long.com/the-engineering-of-bitcoin/',
      kind: 'talk',
      year: '2023',
    },
  ],
  links: [{ label: '個人網站 caitlin-long.com', url: 'https://caitlin-long.com/' }],
  knowsAbout: ['Bitcoin', 'Banking', 'Digital asset law', 'Wyoming blockchain legislation'],
};
