import type { Figure } from './types';

const fetched = '2026-12-09';
const SNI = 'https://satoshi.nakamotoinstitute.org';

export const figure: Figure = {
  slug: 'satoshi-nakamoto',
  name: 'Satoshi Nakamoto',
  pseudonymous: true,
  group: 'pioneer',
  tagline: '比特幣白皮書的作者，也寫出並發布了最初的 Bitcoin 軟體。',
  summary:
    'Satoshi Nakamoto 在 2008 年 10 月 31 日於密碼學郵件列表發表〈Bitcoin: A Peer-to-Peer Electronic Cash System〉，描述一套點對點的電子現金系統。比特幣創世區塊的時間是 2009 年 1 月 3 日，coinbase 內嵌當天《The Times》的頭版標題；1 月 8 日 Bitcoin v0.1 發布。之後在郵件列表與論壇陸續發布新版本，包括 2010 年 12 月的 0.3.19。',
  roles: [
    {
      label: '比特幣白皮書作者',
      asOf: '2008-10-31',
      source: {
        url: 'https://nakamotoinstitute.org/library/bitcoin/',
        quote: 'Bitcoin: A Peer-to-Peer Electronic Cash System Satoshi Nakamoto October 31, 2008',
        fetched,
      },
    },
    {
      label: 'Bitcoin 最初程式碼的作者與發布者',
      asOf: '2008-11-15',
      source: {
        url: `${SNI}/code/`,
        quote:
          'the first three available Bitcoin codebases written by Satoshi Nakamoto. Version control and releases from v0.1.5 onward can be viewed in the Bitcoin GitHub repository . Bitcoin Pre-Release Date November 15, 2008',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2008-10-31',
      kind: 'publication',
      event: '在密碼學郵件列表發表比特幣論文〈Bitcoin: A Peer-to-Peer Electronic Cash System〉。',
      source: {
        url: `${SNI}/emails/cryptography/1/`,
        quote: 'The paper is available at: http://www.bitcoin.org/bitcoin.pdf',
        fetched,
      },
    },
    {
      date: '2009-01-03',
      kind: 'event',
      event: '比特幣創世區塊（區塊 0）的時間；其 coinbase 內嵌《The Times》當日的頭版標題。',
      source: {
        url: 'https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/kernel/chainparams.cpp',
        quote: 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks',
        fetched,
      },
    },
    {
      date: '2009-01-08',
      kind: 'work',
      event: '在密碼學郵件列表宣布 Bitcoin v0.1 發布。',
      source: {
        url: `${SNI}/emails/cryptography/16/`,
        quote: 'Announcing the first release of Bitcoin, a new electronic cash',
        fetched,
      },
    },
    {
      date: '2009-02-11',
      kind: 'publication',
      event: '在 P2P Foundation 論壇介紹 Bitcoin。',
      source: {
        url: `${SNI}/posts/p2pfoundation/1/`,
        quote: "I've developed a new open source P2P e-cash system called Bitcoin.",
        fetched,
      },
    },
    {
      date: '2010-12-12',
      kind: 'publication',
      event: '在 BitcoinTalk 發布 Bitcoin 0.3.19 的公告。',
      source: {
        url: `${SNI}/posts/bitcointalk/543/`,
        quote: 'Added some DoS limits, removed safe mode (0.3.19)',
        fetched,
      },
    },
    {
      date: '2010-12-13',
      kind: 'publication',
      event: '在 bitcoin-list 郵件列表宣布 Bitcoin 0.3.19。',
      source: {
        url: `${SNI}/emails/bitcoin-list/34/`,
        quote: 'This is a minor release to add some DoS protection.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
      url: 'https://bitcoin.org/bitcoin.pdf',
      kind: 'paper',
      year: '2008',
    },
    {
      title: 'Bitcoin v0.1 原始碼（SNI 收錄）',
      url: `${SNI}/code/`,
      kind: 'software',
      year: '2009',
    },
  ],
  links: [
    {
      label: 'The Complete Satoshi（Satoshi Nakamoto Institute 文獻集）',
      url: `${SNI}/`,
      archive: true,
    },
  ],
  knowsAbout: [
    'Bitcoin',
    'Cryptography',
    'Peer-to-peer networks',
    'Proof of work',
    'Digital currency',
  ],
};
