import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'amir-taaki',
  name: 'Amir Taaki',
  group: 'pioneer',
  tagline:
    'BIP 1（BIP Purpose and Guidelines）與 2011–2013 年多份早期 BIP 的作者，2014 年名列 Dark Wallet 作者檔。',
  summary:
    'Amir Taaki 撰寫了 BIP 1（BIP Purpose and Guidelines，2011），以及 2011–2013 年間的多份早期 BIP，例如 BIP 15（Aliases）、BIP 33（Stratized Nodes）與 BIP 60。Dark Wallet 專案 2014 年的作者檔也列有 Amir Taaki，角色是「Bitcoin expert」。',
  roles: [
    {
      label: 'BIP 1 作者',
      org: 'Bitcoin Improvement Proposals',
      asOf: '2011-09-19',
      source: {
        url: `${BIPS}/bip-0001.mediawiki`,
        quote: 'Title: BIP Purpose and Guidelines Authors: Amir Taaki',
        fetched,
      },
    },
    {
      label: 'Bitcoin expert（作者檔所列角色）',
      org: 'Dark Wallet',
      asOf: '2014-04-02',
      source: {
        url: 'https://raw.githubusercontent.com/darkwallet/darkwallet/develop/AUTHORS',
        quote: 'Bitcoin expert: Amir Taaki',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2011-09-19',
      kind: 'publication',
      event: '撰寫的 BIP 1（BIP Purpose and Guidelines）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0001.mediawiki`,
        quote: 'Title: BIP Purpose and Guidelines Authors: Amir Taaki',
        fetched,
      },
    },
    {
      date: '2011-12-10',
      kind: 'publication',
      event: '撰寫的 BIP 15（Aliases）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0015.mediawiki`,
        quote: 'Title: Aliases Authors: Amir Taaki',
        fetched,
      },
    },
    {
      date: '2012-05-15',
      kind: 'publication',
      event: '撰寫的 BIP 33（Stratized Nodes）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0033.mediawiki`,
        quote: 'Title: Stratized Nodes Authors: Amir Taaki',
        fetched,
      },
    },
    {
      date: '2013-06-16',
      kind: 'publication',
      event: '撰寫的 BIP 60（Fixed Length "version" Message）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0060.mediawiki`,
        quote:
          'Title: Fixed Length "version" Message (Relay-Transactions Field) Authors: Amir Taaki',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Dark Wallet', url: 'https://github.com/darkwallet/darkwallet', kind: 'software' },
  ],
  bipAuthorNames: ['Amir Taaki'],
  links: [],
  knowsAbout: ['Bitcoin', 'Bitcoin Improvement Proposals', 'Dark Wallet'],
};
