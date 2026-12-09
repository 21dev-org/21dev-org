import type { Figure } from './types';

const fetched = '2026-12-09';
const OPENSATS = 'https://opensats.org/about/odell';

export const figure: Figure = {
  slug: 'matt-odell',
  name: 'Matt Odell',
  group: 'education',
  tagline:
    '2020 年 12 月在 Citadel Dispatch 第一集與來賓對談；OpenSats 的介紹寫到 Matt Odell 是 Ten31 合夥人，並創辦了 Bitcoin Park。',
  summary:
    'Citadel Dispatch 第一集〈CD1: Self Custody〉於 2020 年 12 月播出，由 Matt Odell（ODELL）與 Rodolfo Novak、Evan Kaloudis 對談。OpenSats 網站上的個人介紹寫到 Matt Odell 是創投 Ten31 的合夥人，並在納許維爾創辦了以教育與社群為主的 Bitcoin Park。',
  roles: [
    {
      label: 'Citadel Dispatch 節目主持',
      org: 'Citadel Dispatch',
      source: {
        url: 'https://serve.podhome.fm/rss/c90e609a-df1e-596a-bd5e-57bcc8aad6cc',
        quote: 'Join Matt Odell as he sits down with Rodolfo Novak and Evan Kaloudis.',
        fetched,
      },
    },
    {
      label: '合夥人（Partner）',
      org: 'Ten31',
      source: { url: OPENSATS, quote: 'He is a Partner at Ten31 VC', fetched },
    },
    {
      label: '創辦',
      org: 'Bitcoin Park',
      source: {
        url: OPENSATS,
        quote:
          'Recently he launched Bitcoin Park in Nashville, a campus focused on in person education and community development.',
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
