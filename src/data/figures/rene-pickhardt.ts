import type { Figure } from './types';

const fetched = '2026-12-09';
const OPENSATS = 'https://opensats.org/blog/rene-pickhardt-receives-lts-grant';

export const figure: Figure = {
  slug: 'rene-pickhardt',
  name: 'Rene Pickhardt',
  group: 'lightning',
  tagline:
    '閃電網路支付路由研究者，Pickhardt Payments 的提出者，《Mastering the Lightning Network》共同作者。',
  summary:
    'Rene Pickhardt 自 2018 年起研究閃電網路的路由動態，2021 年與 Stefan Richter 發表〈Optimally Reliable & Cheap Payment Flows on the Lightning Network〉，同年與 Andreas M. Antonopoulos、Olaoluwa Osuntokun 合著的《Mastering the Lightning Network》由 O’Reilly 出版。OpenSats 在 2024 年授予長期支持資助，公告列出 Pickhardt Payments 與 Just in Time Routing 等貢獻；2026 年發表新論文〈A Mathematical Theory of Payment Channel Networks〉，並在 Delving Bitcoin 發文介紹。',
  roles: [
    {
      label: '閃電網路路由研究',
      since: '2018',
      source: {
        url: 'https://www.btcplusplus.dev/whois/renepickhardt',
        quote: 'Since 2018 I have been studying the Routing dynamics of the Lightning Network.',
        fetched,
      },
    },
    {
      label: '導師（Chaincode Labs Lightning Residency、Summer of Bitcoin）',
      asOf: '2024-01-24',
      source: {
        url: OPENSATS,
        quote: 'mentoring at Chaincode Labs Lightning Residency , and Summer of Bitcoin',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-03-15',
      kind: 'publication',
      event:
        '與 Sergei Tikhomirov、Alex Biryukov、Mariusz Nowostawski 在 arXiv 發表〈Security and Privacy of Lightning Network Payments with Uncertain Channel Balances〉。',
      source: {
        url: 'https://arxiv.org/abs/2103.08576',
        quote:
          'Security and Privacy of Lightning Network Payments with Uncertain Channel Balances Authors: Rene Pickhardt , Sergei Tikhomirov , Alex Biryukov , Mariusz Nowostawski',
        fetched,
      },
    },
    {
      date: '2021-07-12',
      kind: 'publication',
      event:
        '與 Stefan Richter 在 arXiv 發表〈Optimally Reliable & Cheap Payment Flows on the Lightning Network〉。',
      source: {
        url: 'https://arxiv.org/abs/2107.05322',
        quote:
          'Title: Optimally Reliable & Cheap Payment Flows on the Lightning Network Authors: Rene Pickhardt , Stefan Richter',
        fetched,
      },
    },
    {
      date: '2021-12-21',
      kind: 'publication',
      event:
        '與 Andreas M. Antonopoulos、Olaoluwa Osuntokun 合著的《Mastering the Lightning Network》由 O’Reilly Media 出版。',
      source: {
        url: 'https://github.com/lnbook/lnbook',
        quote:
          "Mastering the Lightning Network is an O'Reilly Media book, by authors Andreas M. Antonopoulos (@aantonop), Olaoluwa Osuntokun (@roasbeef), Rene Pickhardt (@renepickhardt). It was published on Dec 21, 2021",
        fetched,
      },
    },
    {
      date: '2024-01-24',
      kind: 'event',
      event:
        'OpenSats 授予長期支持資助，公告列出其創造 Pickhardt Payments、共同撰寫《Mastering the Lightning Network》、提出 Just in Time Routing 等貢獻。',
      source: {
        url: OPENSATS,
        quote:
          'including creating Pickhardt Payments , actively answering most questions about the LN on Stack Exchange , co-authoring the openly licensed book " Mastering the Lightning Network ," proposing Just in Time Routing',
        fetched,
      },
    },
    {
      date: '2026-01',
      kind: 'publication',
      event:
        '發表新論文〈A Mathematical Theory of Payment Channel Networks〉，並在 Delving Bitcoin 發文介紹。',
      source: {
        url: 'https://bitcoinops.org/en/newsletters/2026/01/23/',
        quote:
          'René Pickhardt posted to Delving Bitcoin about the publication of his new paper called “A Mathematical Theory of Payment Channel Networks”.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Optimally Reliable & Cheap Payment Flows on the Lightning Network',
      url: 'https://arxiv.org/abs/2107.05322',
      kind: 'paper',
      year: '2021',
    },
    {
      title: 'Mastering the Lightning Network',
      url: 'https://github.com/lnbook/lnbook',
      kind: 'book',
      year: '2021',
    },
  ],
  links: [
    { label: 'GitHub（renepickhardt）', url: 'https://github.com/renepickhardt' },
    { label: 'X（@renepickhardt）', url: 'https://x.com/renepickhardt' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Lightning Network',
    'Payment routing',
    'Pickhardt Payments',
    'Min-cost flow',
  ],
};
