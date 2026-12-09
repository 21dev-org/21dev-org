import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'adam-gibson',
  name: 'Adam Gibson',
  group: 'privacy',
  tagline:
    '曾為 joinmarket-clientserver 的維護者之一（見 JoinMarket 0.6.2 版發布說明），SNICKER BIP 草案的作者。',
  summary:
    'JoinMarket 0.6.2 版的發布說明列出 Adam Gibson（GitHub：AdamISZ）與 chris-belcher、kristapsk 同為 joinmarket-clientserver 的維護者。2019 年 Adam Gibson 在 Understanding Bitcoin 研討會示範 JoinMarket 的安裝與使用，同年在 bitcoin-dev 郵件列表發布 SNICKER（Simple Non-Interactive Coinjoin with Keys for Encryption Reused）的 BIP 草案。',
  roles: [
    {
      label: '維護者',
      org: 'JoinMarket（joinmarket-clientserver）',
      ended: true,
      source: {
        url: 'https://raw.githubusercontent.com/JoinMarket-Org/joinmarket-clientserver/master/docs/release-notes/release-notes-0.6.2.md',
        quote:
          '@kristapsk is now a maintainer of this repository along with @chris-belcher and @AdamISZ.',
        fetched,
      },
    },
    {
      label: 'SNICKER BIP 草案作者',
      org: 'SNICKER',
      asOf: '2019-07-27',
      source: {
        url: 'https://gist.githubusercontent.com/AdamISZ/2c13fb5819bd469ca318156e2cf25d79/raw',
        quote:
          'Title: SNICKER - Simple Non-Interactive Coinjoin with Keys for Encryption Reused Author: Adam Gibson',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-04-06',
      kind: 'event',
      event: '在 Understanding Bitcoin 研討會示範 JoinMarket 的安裝與使用。',
      source: {
        url: 'https://github.com/JoinMarket-Org/joinmarket-clientserver',
        quote:
          'demonstration of installation and usage given by Adam Gibson during the Understanding Bitcoin conference on April 6 2019',
        fetched,
      },
    },
    {
      date: '2019-09-01',
      kind: 'publication',
      event: '在 bitcoin-dev 郵件列表發布 SNICKER 的 BIP 草案。',
      source: {
        url: 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg08320.html',
        quote:
          "Here is a link for a draft of a BIP for a different type of CoinJoin I've named 'SNICKER'",
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'JoinMarket（joinmarket-clientserver）',
      url: 'https://github.com/JoinMarket-Org/joinmarket-clientserver',
      kind: 'software',
    },
    {
      title: 'SNICKER BIP 草案',
      url: 'https://gist.github.com/AdamISZ/2c13fb5819bd469ca318156e2cf25d79',
      kind: 'spec',
      year: '2019',
    },
  ],
  links: [
    { label: 'GitHub（AdamISZ）', url: 'https://github.com/AdamISZ' },
    { label: '部落格', url: 'https://reyify.com/blog/' },
  ],
  knowsAbout: ['Bitcoin', 'CoinJoin', 'JoinMarket', 'SNICKER', 'Privacy'],
};
