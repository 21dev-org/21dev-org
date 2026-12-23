import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'john-carvalho',
  name: 'John Carvalho',
  group: 'wallet',
  tagline: 'Synonym CEO，提議重新定義比特幣基本單位的 BIP 177 作者。',
  summary:
    'John Carvalho 是 Synonym 的 CEO。2025 年撰寫 BIP 177（Redefine Bitcoin’s Base Unit），提議重新定義比特幣的基本單位。',
  roles: [
    {
      label: 'CEO',
      org: 'Synonym',
      current: true,
      source: {
        url: 'https://synonym.to/team',
        quote: 'Management John Carvalho CEO @BitcoinErrorLog',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2025-04-23',
      kind: 'publication',
      event: '撰寫的 BIP 177（Redefine Bitcoin’s Base Unit）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0177.mediawiki`,
        quote:
          "Title: Redefine Bitcoin's Base Unit Authors: John Carvalho Status: Draft Type: Informational Assigned: 2025-04-23",
        fetched,
      },
    },
  ],
  works: [
    {
      title: "BIP 177: Redefine Bitcoin's Base Unit",
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0177.mediawiki',
      kind: 'spec',
      year: '2025',
    },
  ],
  bipAuthorNames: ['John Carvalho'],
  links: [
    { label: 'GitHub（BitcoinErrorLog）', url: 'https://github.com/BitcoinErrorLog' },
    { label: 'X（@bitcoinerrorlog）', url: 'https://x.com/bitcoinerrorlog' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Bitcoin wallets'],
};
