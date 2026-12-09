import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'joost-jager',
  name: 'Joost Jager',
  group: 'lightning',
  tagline:
    '2023 年自述主要是閃電網路開發者、過去幾年大量參與 LND 開發；2022 年介紹自己的節點防護工具 CircuitBreaker。',
  summary:
    'Joost Jager 在 2023 年的 Bitcoin Optech podcast 自述主要是閃電網路開發者，過去幾年大量參與 LND 的開發。2022 年在 Lightning-Dev 郵件列表介紹自己的專案 CircuitBreaker，用來限制節點替各個對等節點轉發的待決 HTLC 數量；2023 年在 Bitcoin-Dev 郵件列表徵求對以 Nostr 轉發交易這個構想的意見。',
  roles: [
    {
      label: 'LND 開發者',
      org: 'LND',
      asOf: '2023-06-01',
      source: {
        url: 'https://bitcoinops.org/en/podcast/2023/06/01/',
        quote:
          "So I'm mostly a Lightning developer, I've been working on LND a lot over the past years, and recently also gained more interest for layer 1.",
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2022-12-14',
      kind: 'work',
      event:
        'Bitcoin Optech 週報報導 Joost Jager 在 Lightning-Dev 郵件列表介紹自己的專案 CircuitBreaker：與 LND 相容，限制替各對等節點轉發的待決 HTLC 數量。',
      source: {
        url: 'https://bitcoinops.org/en/newsletters/2022/12/14/',
        quote:
          'Joost Jager posted to the Lightning-Dev mailing list a link and explanation for his project, CircuitBreaker . This program, designed to be compatible with LND, enforces limits on the number of pending payments ( HTLCs ) the local node will forward on behalf of each of its peers.',
        fetched,
      },
    },
    {
      date: '2022-12-15',
      kind: 'event',
      event: '上 Bitcoin Optech podcast 時表示自己任職於 NYDIG，主要參與 LND 與部分協議工作。',
      source: {
        url: 'https://bitcoinops.org/en/podcast/2022/12/15/',
        quote:
          "I work at NYDIG, and I'm active in the Lightning development sphere, mostly LND and some protocol",
        fetched,
      },
    },
    {
      date: '2023-05-31',
      kind: 'publication',
      event:
        'Bitcoin Optech 週報報導 Joost Jager 在 Bitcoin-Dev 郵件列表徵求對 Ben Carman 以 Nostr 轉發交易構想的意見。',
      source: {
        url: 'https://bitcoinops.org/en/newsletters/2023/05/31/',
        quote:
          'Joost Jager posted to the Bitcoin-Dev mailing list to request feedback on the idea by Ben Carman of using the Nostr protocol for relaying transactions',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'CircuitBreaker',
      url: 'https://github.com/lightningequipment/circuitbreaker',
      kind: 'software',
    },
  ],
  links: [{ label: 'GitHub（joostjager）', url: 'https://github.com/joostjager' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'LND', 'Channel jamming'],
};
