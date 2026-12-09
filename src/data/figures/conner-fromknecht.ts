import type { Figure } from './types';

const fetched = '2026-12-09';
const ML = 'https://www.mail-archive.com/lightning-dev@lists.linuxfoundation.org/';

export const figure: Figure = {
  slug: 'conner-fromknecht',
  name: 'Conner Fromknecht',
  group: 'lightning',
  tagline:
    '在 lightning-dev 參與閃電網路協議設計，與 Olaoluwa Osuntokun 共同提出 AMP（Atomic Multi-Path Payments）。',
  summary:
    'Conner Fromknecht 在 lightning-dev 郵件列表上參與閃電網路協議設計：2018 年提出 Sphinx 洋蔥封包的線性建構演算法，並與 Olaoluwa Osuntokun 共同提出 AMP（Atomic Multi-Path Payments）。2019 年討論 eltoo 下 watchtower 的設計，2020 年在 lightning-dev 發表〈CVE-2020-26896: LND Invoice Preimage Extraction〉。',
  roles: [
    {
      label: 'AMP（Atomic Multi-Path Payments）共同提出者',
      asOf: '2018-02-05',
      source: {
        url: `${ML}msg00256.html`,
        quote:
          'Conner Fromknecht and I have come up with a way to achieve this over Lightning while (1) not re-using any payment hashes across all payment flows',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2018-02-03',
      kind: 'publication',
      event:
        '在 lightning-dev 發表〈QuickMaths for Onions〉，提出以線性演算法建構 Sphinx 共享密鑰、減少純量乘法次數。',
      source: {
        url: `${ML}msg00244.html`,
        quote:
          'I spent some time working on a linear algorithm that reduces the total number of scalar multiplications.',
        fetched,
      },
    },
    {
      date: '2018-02-05',
      kind: 'publication',
      event:
        'Olaoluwa Osuntokun 在 lightning-dev 發表兩人共同提出的 AMP（Atomic Multi-Path Payments）。',
      source: {
        url: `${ML}msg00256.html`,
        quote: 'Conner Fromknecht and I have come up with a way to achieve this over Lightning',
        fetched,
      },
    },
    {
      date: '2019-11-26',
      kind: 'publication',
      event: '在 lightning-dev 討論 eltoo 對 watchtower 與 settlement 金鑰推導的影響。',
      source: {
        url: `${ML}msg01610.html`,
        quote:
          'I recently revisited the eltoo paper and noticed some things related watchtowers that might affect channel construction.',
        fetched,
      },
    },
    {
      date: '2020-10-20',
      kind: 'publication',
      event: '在 lightning-dev 發表〈CVE-2020-26896: LND Invoice Preimage Extraction〉。',
      source: {
        url: `${ML}msg02110.html`,
        quote: 'CVE-2020-26896: LND Invoice Preimage Extraction Conner Fromknecht Tue, 20 Oct 2020',
        fetched,
      },
    },
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/cfromknecht' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'lnd', 'Onion routing', 'Watchtowers'],
};
