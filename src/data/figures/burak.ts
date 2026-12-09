import type { Figure } from './types';

const fetched = '2026-12-09';
const ARK_POST = 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg12700.html';

export const figure: Figure = {
  slug: 'burak',
  name: 'Burak',
  group: 'lightning',
  tagline: '2023 年在 bitcoin-dev 提出比特幣第二層協議 Ark（當時名為 TBDXXX）。',
  summary:
    'Burak 在 2023 年 5 月於 bitcoin-dev 郵件列表公開比特幣第二層協議 Ark 的設計。Ark 協議官方網站記載此協議最初由 Burak 以 TBDXXX 之名在 bitcoin-dev 發表，之後才命名為 Ark。',
  roles: [
    {
      label: 'Ark 協議原始提出者',
      asOf: '2026-12-09',
      source: {
        url: 'https://ark-protocol.org/',
        quote:
          'Originally published as TBDXXX by Burak on the bitcoin-dev mailing list, it has since been named Ark',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2023-05-22',
      kind: 'publication',
      event: '在 bitcoin-dev 公開第二層協議 Ark 的設計。',
      source: {
        url: ARK_POST,
        quote:
          "I'm excited to publicly publish a new second-layer protocol design I've been working on over the past few months called Ark.",
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Ark: An Alternative Privacy-preserving Second Layer Solution',
      url: ARK_POST,
      kind: 'spec',
      year: '2023',
    },
  ],
  links: [],
  knowsAbout: ['Bitcoin', 'Ark', 'Layer 2'],
};
