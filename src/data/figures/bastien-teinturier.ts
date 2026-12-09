import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'bastien-teinturier',
  name: 'Bastien Teinturier',
  group: 'lightning',
  tagline:
    '在 lightning-dev 發表 trampoline onion routing 規範提案，BIP 353 共同作者，2023 年以 ACINQ CTO 身分受訪。',
  summary:
    'Bastien Teinturier（t-bast）2019 年在 lightning-dev 發表 trampoline onion routing 的規範提案；2021 年以 ACINQ 成員身分在 podcast 談閃電網路隱私，2023 年以 ACINQ CTO 的身分受訪談 Phoenix 錢包。Bastien Teinturier 也是 BIP 353（DNS Payment Instructions）的共同作者。',
  roles: [
    {
      label: 'CTO',
      org: 'ACINQ',
      asOf: '2023-09-17',
      source: {
        url: 'https://stephanlivera.com/episode/513/',
        quote:
          'The next generation of Bitcoin Lightning wallets is here with Phoenix from ACINQ. Rejoining me is CTO of ACINQ, Bastien Teinturier',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-05-23',
      kind: 'publication',
      event: '在 lightning-dev 發表 trampoline onion routing 提案，並在規範儲存庫開 PR。',
      source: {
        url: 'https://www.mail-archive.com/lightning-dev@lists.linuxfoundation.org/msg01262.html',
        quote:
          'I have been working on formalizing how trampoline onion routing could work and just published a PR here',
        fetched,
      },
    },
    {
      date: '2021-11-06',
      kind: 'event',
      event: '以 ACINQ 成員身分在 Stephan Livera Podcast 談閃電網路隱私。',
      source: {
        url: 'https://stephanlivera.com/episode/319/',
        quote:
          'What can be done to improve Lightning network privacy? T-bast (Bastien Teinturier) of ACINQ joins me to talk about this.',
        fetched,
      },
    },
    {
      date: '2023-09-17',
      kind: 'event',
      event: '以 ACINQ CTO 身分在 Stephan Livera Podcast 談 Phoenix 錢包。',
      source: {
        url: 'https://stephanlivera.com/episode/513/',
        quote:
          'The next generation of Bitcoin Lightning wallets is here with Phoenix from ACINQ. Rejoining me is CTO of ACINQ, Bastien Teinturier',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'lightning-docs（閃電網路深入文章集）',
      url: 'https://github.com/t-bast/lightning-docs',
      kind: 'article',
    },
  ],
  bipAuthorNames: ['Bastien Teinturier'],
  links: [{ label: 'GitHub', url: 'https://github.com/t-bast' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Eclair', 'Phoenix', 'Trampoline routing'],
};
