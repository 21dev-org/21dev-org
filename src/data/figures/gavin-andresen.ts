import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const ML = 'https://mailing-list.bitcoindevs.xyz/bitcoindev';
const HANDOVER =
  'https://web.archive.org/web/20140915022516/https://bitcoinfoundation.org/2014/04/bitcoin-core-maintainer-wladimir-van-der-laan/';

export const figure: Figure = {
  slug: 'gavin-andresen',
  name: 'Gavin Andresen',
  group: 'core',
  tagline:
    '曾任 Bitcoin Core 首席開發者，2014 年交由 Mara van der Laan 擔任維護者；P2SH（BIP 16）等多份早期 BIP 的作者。',
  summary:
    'Gavin Andresen 撰寫了 BIP 11（M-of-N 標準交易）、BIP 16（Pay to Script Hash）、BIP 34、BIP 50（2013 年 3 月分岔的事後檢討）與 BIP 70（Payment Protocol，與 Mike Hearn 合著）等早期 BIP。2014 年 Gavin Andresen 以比特幣基金會 Chief Scientist 的署名參與郵件列表討論，並發布 Bitcoin Core 0.9.0 的發布公告；2015 年在部落格宣布加入 MIT Media Lab 的 Digital Currency Initiative。',
  roles: [
    {
      label: '首席開發者（lead developer）',
      org: 'Bitcoin Core',
      until: '2014-04',
      source: {
        url: HANDOVER,
        quote:
          'Over the last 18 months I’ve filled two roles: “lead developer” for Bitcoin Core (the reference implementation), and “Chief Scientist” for the Foundation.',
        fetched,
      },
    },
    {
      label: 'Chief Scientist',
      org: 'Bitcoin Foundation',
      asOf: '2014-06-17',
      source: {
        url: `${ML}/CABsx9T2+_tLOPELm+K54D=6SNkHg1ZeO_T1jSM=CQZYJKGODFw@mail.gmail.com/`,
        quote: 'Gavin Andresen Chief Scientist, Bitcoin Foundation',
        fetched,
      },
    },
    {
      label: 'BIP 16（Pay to Script Hash）作者',
      org: 'Bitcoin Improvement Proposals',
      asOf: '2012-01-03',
      source: {
        url: `${BIPS}/bip-0016.mediawiki`,
        quote:
          'Title: Pay to Script Hash Authors: Gavin Andresen Status: Deployed Type: Specification Assigned: 2012-01-03',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014-04',
      kind: 'role',
      event:
        '在比特幣基金會網站宣布，由 Mara van der Laan 接任 Bitcoin Core 維護者（Bitcoin Core Maintainer）。',
      source: {
        url: HANDOVER,
        quote: 'He has agreed to take over for me as the “Bitcoin Core Maintainer.”',
        fetched,
      },
    },
    {
      date: '2011-10-18',
      kind: 'publication',
      event: '撰寫的 BIP 11（M-of-N Standard Transactions）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0011.mediawiki`,
        quote:
          'Title: M-of-N Standard Transactions Authors: Gavin Andresen Status: Deployed Type: Specification Assigned: 2011-10-18',
        fetched,
      },
    },
    {
      date: '2012-01-03',
      kind: 'publication',
      event: '撰寫的 BIP 16（Pay to Script Hash）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0016.mediawiki`,
        quote:
          'Title: Pay to Script Hash Authors: Gavin Andresen Status: Deployed Type: Specification Assigned: 2012-01-03',
        fetched,
      },
    },
    {
      date: '2012-07-06',
      kind: 'publication',
      event: '撰寫的 BIP 34（Block v2, Height in Coinbase）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0034.mediawiki`,
        quote:
          'Title: Block v2, Height in Coinbase Authors: Gavin Andresen Status: Deployed Type: Specification Assigned: 2012-07-06',
        fetched,
      },
    },
    {
      date: '2013-03-20',
      kind: 'publication',
      event: '撰寫 BIP 50（March 2013 Chain Fork Post-Mortem），記錄 2013 年 3 月的區塊鏈分岔。',
      source: {
        url: `${BIPS}/bip-0050.mediawiki`,
        quote:
          'Title: March 2013 Chain Fork Post-Mortem Authors: Gavin Andresen Status: Deployed Type: Informational Assigned: 2013-03-20',
        fetched,
      },
    },
    {
      date: '2013-07-29',
      kind: 'publication',
      event: '與 Mike Hearn 合著的 BIP 70（Payment Protocol）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0070.mediawiki`,
        quote:
          'Title: Payment Protocol Authors: Gavin Andresen Mike Hearn Status: Deployed Type: Specification Assigned: 2013-07-29',
        fetched,
      },
    },
    {
      date: '2014-03-19',
      kind: 'work',
      event: '在 Bitcoin-development 郵件列表發布 Bitcoin Core 0.9.0 的發布公告。',
      source: {
        url: `${ML}/CABsx9T3wa-ZnkDrYfeHYEy4UftgE+Bwcco2tR0Yn7KqtXHBrAg@mail.gmail.com/`,
        quote: '[Bitcoin-development] Bitcoin Core version 0.9.0 released - Gavin Andresen',
        fetched,
      },
    },
    {
      date: '2015-04',
      kind: 'role',
      event: '在個人部落格宣布加入 MIT Media Lab 的 Digital Currency Initiative。',
      source: {
        url: 'https://gavintech.blogspot.com/2015/04/joining-mit-media-lab-digital-currency.html',
        quote: 'Joining the MIT Media Lab Digital Currency Initiative',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'BIP 16: Pay to Script Hash',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0016.mediawiki',
      kind: 'spec',
      year: '2012',
    },
    { title: 'GavinTech（個人部落格）', url: 'https://gavintech.blogspot.com/', kind: 'site' },
  ],
  bipAuthorNames: ['Gavin Andresen'],
  links: [
    { label: 'GitHub（gavinandresen）', url: 'https://github.com/gavinandresen' },
    { label: '部落格 GavinTech', url: 'https://gavintech.blogspot.com/' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'P2SH', 'Multisig', 'Payment Protocol'],
};
