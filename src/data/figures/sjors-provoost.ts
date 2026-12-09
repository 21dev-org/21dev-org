import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://sprovoost.nl/';
const SPONSORS = 'https://github.com/sponsors/Sjors';

export const figure: Figure = {
  slug: 'sjors-provoost',
  name: 'Sjors Provoost',
  group: 'core',
  tagline:
    'Bitcoin Core 貢獻者，《Bitcoin: A Work in Progress》作者，Bitcoin, Explained podcast 共同主持人。',
  summary:
    'Sjors Provoost 自 2014 年起在比特幣產業工作，2017 年成為 Bitcoin Core 貢獻者，大部分時間用於審查與測試別人的修改，也提交自己的 pull request，例如 Bitcoin Core 0.17.0 收錄的 GUI 修剪（prune）設定。著有《Bitcoin: A Work in Progress》，並共同主持 Bitcoin, Explained podcast；2023 年獲得 OpenSats 資助。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      since: '2017',
      source: {
        url: SITE,
        quote: 'became a Bitcoin Core contributor in 2017',
        fetched,
      },
    },
    {
      label: '共同主持人',
      org: 'Bitcoin, Explained podcast',
      current: true,
      source: {
        url: SITE,
        quote:
          'I’m the author of Bitcoin: A Work in Progress and co-host the Bitcoin, Explained podcast.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014',
      kind: 'role',
      event: '開始在比特幣產業工作。',
      source: { url: SITE, quote: 'I’ve been working in the Bitcoin industry since 2014', fetched },
    },
    {
      date: '2017',
      kind: 'work',
      event: '開始以兼職方式為 Bitcoin Core 貢獻，主要工作是審查與測試別人的修改。',
      source: {
        url: SPONSORS,
        quote:
          "I've been contributing to Bitcoin Core on a part-time basis since mid 2017. Most of my time is spent on reviewing and testing work by others",
        fetched,
      },
    },
    {
      date: '2018-10-03',
      kind: 'work',
      event:
        'Bitcoin Core 0.17.0 發布，收錄其在 GUI 選項對話框加入修剪（prune）設定的修改（#13043）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.17.0/',
        quote: '#13043 6e249e4 OptionsDialog: add prune setting (Sjors)',
        fetched,
      },
    },
    {
      date: '2023-09',
      kind: 'event',
      event: '獲得 OpenSats 資助。',
      source: {
        url: SPONSORS,
        quote: 'Update 2023-09: I recently received a grant from OpenSats',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Bitcoin: A Work in Progress', url: 'https://btcwip.com/', kind: 'book' },
    { title: '個人網站', url: 'https://sprovoost.nl/', kind: 'site' },
  ],
  links: [
    { label: '個人網站', url: 'https://sprovoost.nl/' },
    { label: 'GitHub（Sjors）', url: 'https://github.com/Sjors' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Code review'],
};
