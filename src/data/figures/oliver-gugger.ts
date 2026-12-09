import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const SITE = 'https://gugger.guru/';

export const figure: Figure = {
  slug: 'oliver-gugger',
  name: 'Oliver Gugger',
  group: 'lightning',
  tagline: 'Lightning Labs 的閃電網路基礎設施工程師，BIP 322 作者之一。',
  summary:
    'Oliver Gugger（GitHub：guggero）在個人網站上表示自己在 Lightning Labs 擔任閃電網路基礎設施工程師。2026 年 12 月的 BIP 322（Generic Signed Message Format）的作者欄列有 Oliver Gugger 與 Karl-Johan Alm；個人網站也列出 2018 年以閃電網路與比特幣密碼學為題的演講。',
  roles: [
    {
      label: '閃電網路基礎設施工程師（lightning infrastructure engineer）',
      org: 'Lightning Labs',
      current: true,
      source: {
        url: SITE,
        quote:
          'currently working as a lightning infrastructure engineer for Lightning Labs remotely',
        fetched,
      },
    },
    {
      label: 'BIP 322（Generic Signed Message Format）作者之一',
      org: 'Bitcoin Improvement Proposals',
      asOf: fetched,
      source: {
        url: `${BIPS}/bip-0322.mediawiki`,
        quote: 'Title: Generic Signed Message Format Authors: Karl-Johan Alm Oliver Gugger',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2018-02-07',
      kind: 'event',
      event: '在 Impact Hub 以 smart contracts 與閃電網路為題演講。',
      source: {
        url: SITE,
        quote: 'Smart Contracts/The Lightning Network: Talk at the Impact Hub on 2018-02-07',
        fetched,
      },
    },
    {
      date: '2018-06-26',
      kind: 'event',
      event: '在 BernerJS 聚會演講〈Bitcoin Cryptography with JavaScript〉。',
      source: {
        url: SITE,
        quote: 'Bitcoin Cryptography with JavaScript: Talk at the BernerJS meetup on 2018-06-26',
        fetched,
      },
    },
    {
      date: '2026-05-08',
      kind: 'publication',
      event: '在 bips 儲存庫提交〈BIP-0322: change role to author, add required BIPs〉這項修改。',
      source: {
        url: 'https://github.com/bitcoin/bips/commit/ad0e02f746',
        quote: 'guggero committed BIP-0322: change role to author, add required BIPs',
        fetched,
      },
    },
  ],
  works: [{ title: '個人專案頁', url: SITE, kind: 'site' }],
  bipAuthorNames: ['Oliver Gugger'],
  links: [
    { label: '個人網站', url: SITE },
    { label: 'GitHub（guggero）', url: 'https://github.com/guggero' },
    { label: 'Keybase（guggero）', url: 'https://keybase.io/guggero' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'lnd', 'BIP 322'],
};
