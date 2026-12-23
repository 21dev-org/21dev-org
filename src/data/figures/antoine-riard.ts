import type { Figure } from './types';

const fetched = '2026-12-09';
const BM =
  'https://bitcoinmagazine.com/technical/okcoin-provides-grant-to-lightning-developer-antoine-riard';

export const figure: Figure = {
  slug: 'antoine-riard',
  name: 'Antoine Riard',
  group: 'lightning',
  tagline: '閃電網路開發者，2023 年揭露 CVE-2023-40231 等四個漏洞。',
  summary:
    'Antoine Riard 是閃電網路開發者，2019 到 2020 年任職於 Chaincode Labs，2021 年獲 OKCoin 資助，當時工作重心是 Rust-Lightning。2020 年 Antoine Riard 在 bitcoin-dev 參與交易釘選（RBF pinning）攻擊的討論；2023 年 10 月在 bitcoin-dev 與 lightning-dev 發表 CVE-2023-40231 至 CVE-2023-40234 四個漏洞的完整揭露〈All your mempool are belong to us〉。',
  roles: [
    {
      label: '任職',
      org: 'Chaincode Labs',
      since: '2019',
      until: '2020',
      source: {
        url: BM,
        quote:
          'Riard worked at Bitcoin research and development firm Chaincode Labs in 2019 and 2020 and now focuses on building Rust-Lightning',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020-04-22',
      kind: 'publication',
      event:
        '在 bitcoin-dev 的〈RBF Pinning with Counterparties and Competing Interest〉討論串中回覆，討論交易釘選攻擊。',
      source: {
        url: 'https://mirror.b10c.me/lists/bitcoindev/CALZpt+HHJ6rKJK8FBdJ1gznWDsfkUo26rOy=mNLbvMwicv9muQ@mail.gmail.com/',
        quote: 'RBF Pinning with Counterparties and Competing Interest - Antoine Riard',
        fetched,
      },
    },
    {
      date: '2021-03-04',
      kind: 'event',
      event: '獲得 OKCoin 的開發者資助。',
      source: {
        url: BM,
        quote:
          'OKCoin has announced that it has granted an undisclosed sum to Lightning Network developer Antoine Riard',
        fetched,
      },
    },
    {
      date: '2023-10-16',
      kind: 'publication',
      event:
        '在 bitcoin-dev 與 lightning-dev 郵件列表發表 CVE-2023-40231、40232、40233、40234 的完整揭露〈All your mempool are belong to us〉。',
      source: {
        url: 'https://mirror.b10c.me/lists/bitcoindev/CALZpt+GdyfDotdhrrVkjTALg5DbxJyiS8ruO2S7Ggmi9Ra5B9g@mail.gmail.com/',
        quote:
          'Full Disclosure: CVE-2023-40231 / CVE-2023-40232 / CVE-2023-40233 / CVE-2023-40234 "All your mempool are belong to us" - Antoine Riard',
        fetched,
      },
    },
  ],
  links: [{ label: 'GitHub（ariard）', url: 'https://github.com/ariard' }],
  knowsAbout: [
    'Bitcoin',
    'Lightning Network',
    'Rust-Lightning',
    'Transaction pinning',
    'Mempool policy',
  ],
};
