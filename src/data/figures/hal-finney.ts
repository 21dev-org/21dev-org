import type { Figure } from './types';

const fetched = '2026-12-09';
const SNI = 'https://nakamotoinstitute.org/finney/';
const ME = 'https://nakamotoinstitute.org/library/bitcoin-and-me/';

export const figure: Figure = {
  slug: 'hal-finney',
  name: 'Hal Finney',
  deceased: true,
  group: 'pioneer',
  tagline: '密碼龐克、PGP 早期開發者，RPOW 作者，比特幣第一筆交易的接收者。',
  summary:
    'Hal Finney 是 Cypherpunks 的早期成員，曾參與 PGP 早期版本的開發，並在 2004 年推出以 hashcash 為基礎的 RPOW（Reusable Proofs of Work）。2008 年中本聰在密碼學郵件列表發表比特幣論文後，他是少數正面回應的人；比特幣 v0.1 發布後他隨即執行軟體，回報 bug，並收到中本聰作為測試發送的 10 枚比特幣。',
  roles: [
    {
      label: 'PGP 開發者、首批員工',
      org: 'PGP Corporation',
      until: '2011',
      source: {
        url: ME,
        quote: 'When Phil decided to start PGP Corporation, I was one of the first hires.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '1992-11-15',
      kind: 'publication',
      event: '發表〈Why Remailers I〉，談匿名轉信器（remailer）。',
      source: { url: SNI, quote: 'Why Remailers I (November 15, 1992)', fetched },
    },
    {
      date: '2004-08-15',
      kind: 'work',
      event: '發表 RPOW（Reusable Proofs of Work），以 hashcash 換取可轉讓的 RSA 簽章代幣。',
      source: {
        url: 'https://nakamotoinstitute.org/library/rpow/',
        quote:
          'I’d like to invite members of this list to try out my new hashcash-based server, rpow.net.',
        fetched,
      },
    },
    {
      date: '2008-11-08',
      kind: 'publication',
      event: '在密碼學郵件列表回應中本聰的比特幣論文。',
      source: {
        url: 'https://www.mail-archive.com/cryptography@metzdowd.com/msg09975.html',
        quote: 'Bitcoin seems to be a very promising idea.',
        fetched,
      },
    },
    {
      date: '2009-01',
      kind: 'event',
      event: '執行 Bitcoin v0.1，收到中本聰作為測試發送的 10 枚比特幣，即比特幣第一筆交易。',
      source: {
        url: ME,
        quote:
          'I was the recipient of the first bitcoin transaction, when Satoshi sent ten coins to me as a test.',
        fetched,
      },
    },
    {
      date: '2013-03-19',
      kind: 'publication',
      event: '發表回顧文章〈Bitcoin and Me〉，記述他參與比特幣早期的經過。',
      source: {
        url: ME,
        quote:
          'I thought I’d write about the last four years, an eventful time for Bitcoin and me.',
        fetched,
      },
    },
    {
      date: '2014-08-28',
      kind: 'event',
      event: '逝世。',
      source: { url: SNI, quote: 'August 28, 2014', fetched },
    },
  ],
  works: [
    {
      title: 'RPOW - Reusable Proofs of Work',
      url: 'https://nakamotoinstitute.org/finney/rpow/',
      kind: 'software',
      year: '2004',
    },
    { title: 'Bitcoin and Me', url: ME, kind: 'article', year: '2013' },
  ],
  links: [{ label: 'Satoshi Nakamoto Institute：Hal Finney 文集', url: SNI, archive: true }],
  knowsAbout: ['Bitcoin', 'Cryptography', 'PGP', 'RPOW', 'Anonymous remailers'],
};
