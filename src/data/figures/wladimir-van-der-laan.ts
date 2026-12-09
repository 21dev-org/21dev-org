import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const HANDOVER =
  'https://web.archive.org/web/20140915022516/https://bitcoinfoundation.org/2014/04/bitcoin-core-maintainer-wladimir-van-der-laan/';
const DECENTRALIZE = 'https://laanwj.github.io/2021/01/21/decentralize.html';

export const figure: Figure = {
  slug: 'wladimir-van-der-laan',
  name: 'Mara van der Laan',
  group: 'core',
  tagline: '前 Bitcoin Core 維護者，2014 年由 Gavin Andresen 宣布擔任；BIP 155（addrv2）作者。',
  summary:
    'Mara van der Laan（GitHub：laanwj）自 2011 年起為比特幣貢獻程式碼，2014 年 4 月 Gavin Andresen 在比特幣基金會部落格宣布 van der Laan 擔任 Bitcoin Core 維護者。van der Laan 撰寫了 addrv2 訊息規範（BIP 155）；2021 年 1 月在個人部落格表示將把自己的工作分派出去、減少參與。',
  roles: [
    {
      label: '維護者',
      org: 'Bitcoin Core',
      ended: true,
      source: {
        url: 'https://github.com/laanwj',
        quote: 'former bitcoin maintainer',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2011',
      kind: 'work',
      event: '開始為比特幣貢獻程式碼。',
      source: {
        url: DECENTRALIZE,
        quote: 'Bitcoin has grown a lot since I started contributing to it in 2011.',
        fetched,
      },
    },
    {
      date: '2014-04-07',
      kind: 'role',
      event:
        'Gavin Andresen 在比特幣基金會部落格發表〈Bitcoin Core Maintainer: Wladimir van der Laan〉，宣布 van der Laan 擔任 Bitcoin Core 維護者。',
      source: {
        url: HANDOVER,
        quote:
          'Bitcoin Core Maintainer: Wladimir van der Laan by Gavin Andresen, Chief Scientist, April 7, 2014',
        fetched,
      },
    },
    {
      date: '2019-02-27',
      kind: 'publication',
      event: '撰寫的 BIP 155（addrv2 message）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0155.mediawiki`,
        quote:
          'Title: addrv2 message Authors: Wladimir J. van der Laan Status: Deployed Type: Specification Assigned: 2019-02-27',
        fetched,
      },
    },
    {
      date: '2021-01-21',
      kind: 'publication',
      event: '在個人部落格發表〈The widening gyre〉，表示將把自己的工作分派出去並減少自己的參與。',
      source: {
        url: DECENTRALIZE,
        quote: 'I will start by delegating my own tasks, and decreasing my involvement.',
        fetched,
      },
    },
  ],
  bipAuthorNames: ['Wladimir J. van der Laan'],
  links: [
    { label: 'GitHub（laanwj）', url: 'https://github.com/laanwj' },
    { label: '個人部落格', url: 'https://laanwj.github.io/' },
    { label: 'Bluesky（@mara.x0f.nl）', url: 'https://bsky.app/profile/mara.x0f.nl' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'P2P network', 'Open source maintenance'],
};
