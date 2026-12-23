import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'bryan-bishop',
  name: 'Bryan Bishop',
  group: 'education',
  tagline: '曾在比特幣技術演講現場手打逐字稿，也提出預簽交易式金庫。',
  summary:
    'Bryan Bishop（kanzure）是現任 BIP 編輯之一，過去也會在比特幣技術演講現場即時打逐字稿，一人完成了 900 多份。2019 年在 bitcoin-dev 提出一種不需軟分叉就能實作的比特幣金庫，稱為 pre-signed vaults；2020 年發布了以預簽交易加上安全刪除金鑰實作鏈上金庫的開源原型 python-vaults。',
  roles: [
    {
      label: 'BIP 編輯（BIP Editor）',
      org: 'Bitcoin Improvement Proposals',
      current: true,
      source: {
        url: 'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a/bip-0003.md',
        quote: 'The current BIP Editors are: * Bryan Bishop',
        fetched: '2026-12-23',
      },
    },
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
