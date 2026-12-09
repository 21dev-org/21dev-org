import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://www.giacomozucco.com/';
const CONTENT = 'https://www.giacomozucco.com/content/';

export const figure: Figure = {
  slug: 'giacomo-zucco',
  name: 'Giacomo Zucco',
  group: 'education',
  tagline:
    '比特幣教育者、創業者與投資人，參與 RGB Protocol Association、LNP/BP Association 等機構。',
  summary:
    'Giacomo Zucco 自稱「Bitcoin educator, entrepreneur and investor」，以董事、投資人、顧問或教授等身分參與 Plan ₿ Foundation、RGB Protocol Association、LNP/BP Association 等多個機構。他在個人網站整理的演講與訪談包括 Breaking Bitcoin 2017 的〈Bitcoin and Banks〉、談 RGB 的 Podcast，以及 Baltic Honeybadger 2025 的〈RGB live on mainnet〉訪談；2017 年他撰文說明自己支持 BIP148 與 UASF 啟用 SegWit 的理由。',
  roles: [
    {
      label: '比特幣教育者、創業者與投資人',
      current: true,
      source: { url: SITE, quote: 'Bitcoin educator, entrepreneur and investor', fetched },
    },
    {
      label: '董事、在地主管、投資人、顧問或教授（未逐一區分各機構的角色）',
      org: 'Plan ₿ Foundation、RGB Protocol Association、LNP/BP Association 等',
      current: true,
      source: {
        url: SITE,
        quote:
          'I am involved as a board member, local director, investor, advisor or professor in the following entities: Plan ₿ Foundation , Plan ₿ Network SA , OCEAN , Bull Bitcoin Switzerland , Breez , Ark Labs , LTNG Ventures , Enclavia , xsats , Satsback , Geyser , Relai , Debifi , BitVault , RGB Protocol Association , LNP/BP Association',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2017-06-15',
      kind: 'publication',
      event:
        '發表〈SPLIT: Thoughts on BIP148, UASF, SegWit, Bitcoin, Life, the Universe and Everything〉，說明他為何支持以 BIP148 與 UASF 啟用 SegWit。',
      source: {
        url: CONTENT,
        quote:
          '2017-06-15 text EN SPLIT: Thoughts on BIP148, UASF, SegWit, Bitcoin, Life, the Universe and Everything Why I supported BIP148 and the UASF to activate SegWit',
        fetched,
      },
    },
    {
      date: '2017-09-09',
      kind: 'event',
      event: '在巴黎 Breaking Bitcoin 2017 演講〈Bitcoin and Banks〉。',
      source: {
        url: CONTENT,
        quote: '2017-09-09 video EN Bitcoin and Banks Breaking Bitcoin 2017, Paris · talk',
        fetched,
      },
    },
    {
      date: '2020-07-02',
      kind: 'event',
      event: '在 Konsensus Ry 的 Podcast 談 sidechains、layers、metachains 與 RGB。',
      source: {
        url: CONTENT,
        quote:
          '2020-07-02 audio EN Sidechains, layers, metachains and RGB with Giacomo Zucco Konsensus Ry · podcast',
        fetched,
      },
    },
    {
      date: '2025-08',
      kind: 'event',
      event: '在 Baltic Honeybadger 2025（里加）接受訪談〈RGB live on mainnet〉。',
      source: {
        url: CONTENT,
        quote: 'RGB live on mainnet Baltic Honeybadger 2025, Riga (9-10 Aug 2025) · interview',
        fetched,
      },
    },
  ],
  works: [{ title: '演講、文章與訪談列表', url: CONTENT, kind: 'site' }],
  links: [
    { label: '個人網站', url: SITE },
    { label: 'X（@giacomozucco）', url: 'https://x.com/giacomozucco' },
  ],
  knowsAbout: ['Bitcoin', 'RGB', 'Lightning Network', 'Bitcoin education'],
};
