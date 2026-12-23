import type { Figure } from './types';

const fetched = '2026-12-09';
const SNI = 'https://nakamotoinstitute.org/finney/';
const ME = 'https://nakamotoinstitute.org/library/bitcoin-and-me/';

export const figure: Figure = {
  slug: 'hal-finney',
  name: 'Hal Finney',
  deceased: true,
  group: 'pioneer',
  tagline: 'PGP 早期開發者、RPOW 作者，接收了比特幣的第一筆交易。',
  summary:
    'Hal Finney 從早期版本的 PGP 開始投入密碼學，與 Phil Zimmermann 密切合作，後來成為 PGP Corporation 的首批員工，同時參與 Cypherpunks。2004 年推出以 hashcash 為基礎的 RPOW（Reusable Proofs of Work）伺服器。2008 年中本聰發表比特幣論文時，Hal Finney 在密碼學郵件列表回應這是很有前景的構想；2009 年第一版軟體一發布就下載執行，收到中本聰作為測試發送的 10 枚比特幣，成為第一筆比特幣交易的接收者，之後幾天持續回報 bug。Hal Finney 於 2014 年逝世。',
  roles: [
    {
      label: 'PGP 開發者、首批員工',
      org: 'PGP Corporation',
      ended: true,
      source: {
        url: ME,
        quote:
          'I got my start in crypto working on an early version of PGP, working closely with Phil Zimmermann. When Phil decided to start PGP Corporation, I was one of the first hires. I would work on PGP until my retirement. At the same time, I got involved with the Cypherpunks.',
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
      event: '邀請郵件列表成員試用自己以 hashcash 為基礎的 RPOW 伺服器 rpow.net。',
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
      date: '2009-01-10',
      kind: 'event',
      event: '在 cryptography 郵件列表回覆中本聰的 Bitcoin v0.1 發布公告，表示期待試用。',
      source: {
        url: 'https://www.metzdowd.com/pipermail/cryptography/2009-January/015004.html',
        quote:
          'Congratulations to Satoshi on this first alpha release.  I am looking forward to trying it out.',
        fetched: '2026-12-09',
      },
    },
    {
      date: '2013-03-19',
      kind: 'publication',
      event:
        '發表〈Bitcoin and Me〉，回憶中本聰發布第一版軟體後隨即執行、收到中本聰作為測試發送的 10 枚比特幣（第一筆比特幣交易），並在之後幾天回報 bug。',
      source: {
        url: ME,
        quote:
          'When Satoshi announced the first release of the software, I grabbed it right away. I think I was the first person besides Satoshi to run bitcoin. I mined block 70-something, and I was the recipient of the first bitcoin transaction, when Satoshi sent ten coins to me as a test. I carried on an email conversation with Satoshi over the next few days, mostly me reporting bugs and him fixing them.',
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
