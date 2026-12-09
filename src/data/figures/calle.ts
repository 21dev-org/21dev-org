import type { Figure } from './types';

const fetched = '2026-12-09';
const TIP =
  'https://www.theinvestorspodcast.com/bitcoin-fundamentals/ecash-on-bitcoin-nostr-w-calle-from-cashu/';

export const figure: Figure = {
  slug: 'calle',
  name: 'Calle',
  pseudonymous: true,
  group: 'privacy',
  tagline: '以化名 Calle 活動，創建了 ecash 協議 Cashu。',
  summary:
    'Calle 創建了 Cashu 協議；Cashu 以注重隱私的方式在比特幣閃電網路上提供小額支付。Calle 多次在 podcast 說明 ecash 與 Cashu 的運作與隱私特性，2026 年介紹開源比特幣支付終端 Numopay。作品包括 Cashu 協議規範 NUTs，以及兼具錢包與 mint 的 Nutshell。',
  roles: [
    {
      label: '創建者',
      org: 'Cashu',
      asOf: '2024-09-24',
      source: { url: TIP, quote: 'Calle, the creator of Cashu Protocol', fetched },
    },
  ],
  timeline: [
    {
      date: '2024-09-24',
      kind: 'event',
      event: '在 The Investor’s Podcast 以 Cashu 創建者身分談 ecash 如何用於閃電網路小額支付。',
      source: {
        url: TIP,
        quote:
          'Join us as Calle, the creator of Cashu Protocol, explores how Cashu enhances the Bitcoin Lightning Network by offering a privacy-focused solution for micropayments.',
        fetched,
      },
    },
    {
      date: '2025-08-19',
      kind: 'event',
      event: '在 Stephan Livera Podcast 說明 ecash 與 Cashu 協議的運作。',
      source: {
        url: 'https://stephanlivera.com/episode/687/',
        quote:
          'Calle elaborates on the mechanics of eCash and the Cashu protocol, highlighting its potential for enabling microtransactions while maintaining user privacy.',
        fetched,
      },
    },
    {
      date: '2026-03-10',
      kind: 'event',
      event: '在 Stephan Livera Podcast 介紹開源比特幣支付終端 Numopay。',
      source: {
        url: 'https://stephanlivera.com/episode/728/',
        quote:
          'Calle introduces Numopay, an open-source Bitcoin payment terminal that enables tap-to-pay experiences similar to fiat systems.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Cashu NUTs（協議規範）', url: 'https://github.com/cashubtc/nuts', kind: 'spec' },
    {
      title: 'Nutshell（Cashu 錢包與 mint）',
      url: 'https://github.com/cashubtc/nutshell',
      kind: 'software',
    },
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/callebtc' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Ecash', 'Cashu', 'Privacy'],
};
