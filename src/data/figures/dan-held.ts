import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://danheld.com/';
const BLOG = 'https://danheld.com/blog';

export const figure: Figure = {
  slug: 'dan-held',
  name: 'Dan Held',
  group: 'education',
  tagline: '加密貨幣產業的行銷顧問，曾任 Kraken 行銷主管。',
  summary:
    'Dan Held 是加密貨幣連續創業者，創立的 Interchange 與 ZeroBlock 分別由 Kraken 與 Blockchain.com 收購；曾擔任 Kraken 的行銷主管（Head of Marketing），目前也是多家交易所、錢包與基礎設施公司的行銷顧問。Dan Held 在個人部落格寫比特幣文章，例如 2018 年談工作量證明能源使用的〈PoW is Efficient〉、以種樹比喻比特幣起源的〈Planting Bitcoin〉系列，以及 2020 年的〈Bitcoin’s Marketing Team〉。',
  roles: [
    {
      label: '行銷顧問（交易所、錢包、基礎設施公司與協定）',
      current: true,
      source: {
        url: SITE,
        quote:
          'He is also a marketing advisor at major exchanges, wallets, infrastructure companies, and protocols.',
        fetched,
      },
    },
    {
      label: 'Head of Marketing',
      org: 'Kraken',
      ended: true,
      source: { url: SITE, quote: 'He was formerly the Head of Marketing at Kraken', fetched },
    },
    {
      label: '加密貨幣連續創業者',
      current: true,
      source: {
        url: SITE,
        quote:
          'He is a serial crypto entrepreneur with two exits ( Interchange > Kraken , ZeroBlock > Blockchain.com ).',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2013',
      kind: 'event',
      event: '參與 2013 年舊金山最早的加密貨幣聚會。',
      source: {
        url: SITE,
        quote: 'He was part of the original 2013 crypto meetup group in SF',
        fetched,
      },
    },
    {
      date: '2018-09-14',
      kind: 'publication',
      event: '發表〈PoW is Efficient〉，討論比特幣工作量證明的能源使用。',
      source: {
        url: BLOG,
        quote:
          "PoW is Efficient Bitcoin's energy usage is efficient Read More Bitcoin Dan Held September 14, 2018",
        fetched,
      },
    },
    {
      date: '2018-10-25',
      kind: 'publication',
      event: '發表〈Planting Bitcoin〉四篇系列文章，以種樹比喻比特幣的起源。',
      source: {
        url: BLOG,
        quote:
          "Planting Bitcoin - Species (1/4) Bitcoin's origin is akin to planting a tree Read More Bitcoin Dan Held October 25, 2018",
        fetched,
      },
    },
    {
      date: '2020-06-17',
      kind: 'publication',
      event: '發表〈Bitcoin’s Marketing Team〉。',
      source: {
        url: BLOG,
        quote:
          "Bitcoin's Marketing Team We're all part of Bitcoin's marketing team Read More Dan Held June 17, 2020",
        fetched,
      },
    },
  ],
  works: [
    { title: 'Dan Held 部落格', url: BLOG, kind: 'site' },
    { title: 'The Held Report（電子報）', url: 'https://danheld.substack.com/', kind: 'site' },
  ],
  links: [{ label: '個人網站 danheld.com', url: 'https://danheld.com/' }],
  knowsAbout: ['Bitcoin', 'Marketing', 'Bitcoin education'],
};
