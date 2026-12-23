import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const BLOG = 'https://blog.nicolas-dorier.com/posts';

export const figure: Figure = {
  slug: 'nicolas-dorier',
  name: 'Nicolas Dorier',
  group: 'wallet',
  tagline: 'BTCPay Server 專案創辦人，Payjoin 規範 BIP 78 的作者。',
  summary:
    'Nicolas Dorier 是 BTCPay Server 專案的創辦人，也撰寫了 Payjoin 規範 BIP 78（2019 年），並是相對時間鎖 BIP 68 的作者之一。2026 年時在 GitHub 發布 BTCPay Server 的新版本（例如 10 月的 v2.4.7），並與 Pavlenex 一起在專案部落格發布版本公告，同時維護 .NET 比特幣函式庫 NBitcoin 的 NuGet 套件。個人部落格上有〈Erosion of the Meaning of Custody〉（2024 年）與〈Does BTCPay Server Still Serve a Purpose?〉（2026 年）等文章。',
  roles: [
    {
      label: '專案創辦人',
      org: 'BTCPay Server',
      current: true,
      source: {
        url: 'https://foundation.btcpayserver.org/about-us.html',
        quote: 'Nicolas Dorier, founder of the BTCPay Server Project, shall possess two votes',
        fetched: '2026-12-23',
      },
    },
    {
      label: '版本發布者（GitHub releases）',
      org: 'BTCPay Server',
      asOf: '2026-10-29',
      source: {
        url: 'https://github.com/btcpayserver/btcpayserver/releases/tag/v2.4.7',
        quote: 'NicolasDorier released this',
        fetched,
      },
    },
    {
      label: 'NBitcoin NuGet 套件擁有者',
      org: 'NBitcoin',
      asOf: fetched,
      source: {
        url: 'https://www.nuget.org/packages/NBitcoin',
        quote: 'Owners Contact owners → NicolasDorier',
        fetched,
      },
    },
    {
      label: 'BIP 68（Relative lock-time using consensus-enforced sequence numbers）作者之一',
      org: 'Bitcoin Improvement Proposals',
      asOf: fetched,
      source: {
        url: `${BIPS}/bip-0068.mediawiki`,
        quote: 'Authors: Mark Friedenbach BtcDrak Nicolas Dorier kinoshitajona',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-05-01',
      kind: 'publication',
      event: '撰寫的 BIP 78（A Simple Payjoin Proposal）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0078.mediawiki`,
        quote: 'Title: A Simple Payjoin Proposal Authors: Nicolas Dorier',
        fetched,
      },
    },
    {
      date: '2024-12-03',
      kind: 'publication',
      event: '在個人部落格發表〈Erosion of the Meaning of Custody〉。',
      source: {
        url: `${BLOG}/custody/`,
        quote: 'Erosion of the Meaning of Custody',
        fetched,
      },
    },
    {
      date: '2026-10-05',
      kind: 'work',
      event: '在 BTCPay Server 部落格與 Pavlenex 共同署名發布 BTCPay Server 2.4.5 的版本公告。',
      source: {
        url: 'https://blog.btcpayserver.org/btcpay-server-2-4-5/',
        quote: 'Releases by Nicolas Dorier, Pavlenex on 10/5/2026',
        fetched,
      },
    },
    {
      date: '2026-11-03',
      kind: 'publication',
      event: '在個人部落格發表〈Does BTCPay Server Still Serve a Purpose?〉。',
      source: {
        url: `${BLOG}/does-btcpay-server-still-serve-a-purpose/`,
        quote: 'Does BTCPay Server Still Serve a Purpose?',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'BTCPay Server',
      url: 'https://github.com/btcpayserver/btcpayserver',
      kind: 'software',
    },
    { title: 'NBitcoin', url: 'https://github.com/MetacoSA/NBitcoin', kind: 'software' },
    { title: '個人部落格', url: 'https://blog.nicolas-dorier.com/', kind: 'site' },
  ],
  bipAuthorNames: ['Nicolas Dorier'],
  links: [
    { label: '個人部落格', url: 'https://blog.nicolas-dorier.com/' },
    { label: 'GitHub（NicolasDorier）', url: 'https://github.com/NicolasDorier' },
    { label: 'X（@NicolasDorier）', url: 'https://x.com/NicolasDorier' },
  ],
  knowsAbout: ['Bitcoin', 'BTCPay Server', 'Payjoin', 'NBitcoin', '.NET'],
};
