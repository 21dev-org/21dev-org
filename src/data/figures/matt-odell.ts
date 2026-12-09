import type { Figure } from './types';

const fetched = '2026-12-09';
const OPENSATS = 'https://opensats.org/about/odell';
const TEN31 = 'https://ten31.xyz/';

export const figure: Figure = {
  slug: 'matt-odell',
  name: 'Matt Odell',
  group: 'education',
  tagline:
    '2020 年 12 月在 Citadel Dispatch 第一集與來賓對談；Ten31 的 Managing Partner，Bitcoin Park 共同創辦人。',
  summary:
    'Citadel Dispatch 第一集〈CD1: Self Custody〉於 2020 年 12 月播出，由 Matt Odell（ODELL）與 Rodolfo Novak、Evan Kaloudis 對談。Ten31 網站的團隊介紹將 Matt Odell 列為 Managing Partner，以及 Bitcoin Park 的共同創辦人。',
  roles: [
    {
      label: 'Citadel Dispatch 節目主持',
      org: 'Citadel Dispatch',
      asOf: '2020-12-24',
      source: {
        url: 'https://serve.podhome.fm/rss/c90e609a-df1e-596a-bd5e-57bcc8aad6cc',
        quote: 'Join Matt Odell as he sits down with Rodolfo Novak and Evan Kaloudis.',
        fetched,
      },
    },
    {
      label: 'Managing Partner',
      org: 'Ten31',
      current: true,
      source: { url: TEN31, quote: 'Matt Odell Managing Partner', fetched },
    },
    {
      label: '共同創辦人',
      org: 'Bitcoin Park',
      current: true,
      source: {
        url: TEN31,
        quote: 'Matt Odell Managing Partner Co-founder, OpenSats and Bitcoin Park.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020-12-24',
      kind: 'work',
      event:
        'Citadel Dispatch 第一集〈CD1: Self Custody〉播出，由 Matt Odell 與 Rodolfo Novak、Evan Kaloudis 對談。',
      source: {
        url: 'https://serve.podhome.fm/rss/c90e609a-df1e-596a-bd5e-57bcc8aad6cc',
        quote: 'Join Matt Odell as he sits down with Rodolfo Novak and Evan Kaloudis.',
        fetched,
      },
    },
  ],
  works: [{ title: 'Citadel Dispatch', url: 'https://citadeldispatch.com/', kind: 'site' }],
  links: [
    { label: 'odell.xyz', url: 'https://odell.xyz/' },
    { label: 'GitHub（modl21）', url: 'https://github.com/modl21' },
    { label: 'OpenSats 董事介紹', url: OPENSATS, archive: true },
  ],
  knowsAbout: ['Bitcoin', 'Privacy', 'Self-custody', 'Nostr', 'Open-source funding'],
};
