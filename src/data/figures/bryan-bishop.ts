import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'bryan-bishop',
  name: 'Bryan Bishop',
  group: 'education',
  tagline: '過去在比特幣技術演講現場手打逐字稿（kanzure），也提出並實作預簽交易式的比特幣金庫。',
  summary:
    'Bryan Bishop（kanzure）過去會在比特幣技術演講現場同步打逐字稿，Bitcoin Transcripts 記載 Bryan Bishop 一人完成了 900 多份。2019 年在 bitcoin-dev 提出不需軟分叉的預簽交易金庫（pre-signed vaults），2020 年發布了相應的開源原型。',
  roles: [
    {
      label: '比特幣技術演講逐字稿記錄者',
      ended: true,
      source: {
        url: 'https://btctranscripts.com/about',
        quote:
          'In the past, Bryan Bishop (@kanzure) and others would manually transcribe talks live. Bryan alone produced over 900 of these.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-08-07',
      kind: 'publication',
      event: '在 bitcoin-dev 提出不需軟分叉的預簽交易比特幣金庫（pre-signed vaults）。',
      source: {
        url: 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg08267.html',
        quote:
          "I have a proposal for implementing bitcoin vaults in a way that does not require any soft-forks or other software upgrades, although it could benefit from SIGHASH_NOINPUT which I'll describe later. I call them pre-signed vaults.",
        fetched,
      },
    },
    {
      date: '2020-04-13',
      kind: 'work',
      event: '發布以預簽交易與安全刪除金鑰實作鏈上金庫的開源原型。',
      source: {
        url: 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg08788.html',
        quote:
          'Today I would like to announce the release of an open-source prototype for on-chain bitcoin vaults using pre-signed transactions and secure key deletion.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'python-vaults（比特幣金庫原型）',
      url: 'https://github.com/kanzure/python-vaults',
      kind: 'software',
      year: '2020',
    },
  ],
  links: [
    { label: '個人網站', url: 'https://heybryan.org/' },
    { label: 'GitHub', url: 'https://github.com/kanzure' },
  ],
  knowsAbout: ['Bitcoin', 'Vaults', 'Transcripts'],
};
