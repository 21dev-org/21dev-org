import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://johnnewbery.com/about/';
const BLOG = 'https://johnnewbery.com/';

export const figure: Figure = {
  slug: 'john-newbery',
  name: 'John Newbery',
  group: 'core',
  tagline: '曾多年參與 Bitcoin Core 開發，2020 年創立資助比特幣開源開發的 Brink。',
  summary:
    'John Newbery 曾多年投入 Bitcoin Core 與其他比特幣開源專案，並任職於 Chaincode Labs；2017 年起陸續發表參與 Bitcoin Core 的心得、手續費估算入門與 0.15 版新功能介紹等文章。2020 年創立 Brink，為比特幣開源開發募得超過 400 萬美元的資金。',
  roles: [
    {
      label: 'Bitcoin Core 與比特幣開源專案貢獻者',
      org: 'Bitcoin Core',
      ended: true,
      source: {
        url: ABOUT,
        quote:
          'In my pre-energy days, I worked for many years on Bitcoin Core and other open source projects in the Bitcoin space.',
        fetched,
      },
    },
    {
      label: '員工',
      org: 'Chaincode Labs',
      ended: true,
      source: {
        url: ABOUT,
        quote: 'I was employed at Chaincode Labs and then set up Brink in 2020',
        fetched,
      },
    },
    {
      label: '創立者',
      org: 'Brink',
      since: '2020',
      ended: true,
      source: {
        url: ABOUT,
        quote:
          'I was employed at Chaincode Labs and then set up Brink in 2020, raising over $4 million to support open source Bitcoin development.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2017-08-11',
      kind: 'publication',
      event:
        '發表〈Contributing to Bitcoin Core, a Personal Account〉，記錄參與 Bitcoin Core 前六個月的心得。',
      source: {
        url: BLOG,
        quote:
          'Contributing to Bitcoin Core, a Personal Account August 11, 2017 Lessons from my first six months of contributing to Bitcoin Core.',
        fetched,
      },
    },
    {
      date: '2017-09-12',
      kind: 'publication',
      event: '發表〈An Introduction to Bitcoin Core Fee Estimation〉。',
      source: {
        url: BLOG,
        quote: 'An Introduction to Bitcoin Core Fee Estimation September 12, 2017',
        fetched,
      },
    },
    {
      date: '2017-09-14',
      kind: 'publication',
      event: "開始發表〈What's New in Bitcoin Core V0.15〉系列。",
      source: {
        url: BLOG,
        quote:
          "What's New in Bitcoin Core V0.15 - Part 1 September 14, 2017 What's new in Bitcoin Core: per-output chainstate database.",
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'role',
      event: '成立 Brink，為比特幣開源開發募款。',
      source: {
        url: ABOUT,
        quote:
          'set up Brink in 2020, raising over $4 million to support open source Bitcoin development.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Bitcoin Optech', url: 'https://bitcoinops.org', kind: 'site' },
    { title: 'BitDevs Socratic Meetups（NY）', url: 'https://bitdevs.org/', kind: 'site' },
    {
      title: 'BitDevs Socratic Meetups（London）',
      url: 'https://londonbitdevs.org/',
      kind: 'site',
    },
    { title: 'Bitcoin Core PR Review Club', url: 'https://bitcoincore.reviews/', kind: 'site' },
  ],
  links: [
    { label: '個人網站', url: 'https://johnnewbery.com/' },
    { label: 'GitHub（jnewbery）', url: 'https://github.com/jnewbery' },
    { label: 'X（@jfnewbery）', url: 'https://x.com/jfnewbery' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Bitcoin P2P network', 'Developer education'],
};
