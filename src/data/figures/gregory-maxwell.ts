import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const CT = 'https://elementsproject.org/features/confidential-transactions/investigation';
const CT_2019 = `https://web.archive.org/web/20190524035801/${CT}`;
const REL012 = 'https://bitcoincore.org/en/releases/0.12.0/';

export const figure: Figure = {
  slug: 'gregory-maxwell',
  name: 'Gregory Maxwell',
  group: 'core',
  tagline:
    '曾為 Bitcoin Core 貢獻程式碼，Elements 專案頁面（2019 年存檔）列為 Confidential Transactions 研究主持人，BIP 9 與 BIP 173 的共同作者。',
  summary:
    'Gregory Maxwell（GitHub：gmaxwell）曾為 Bitcoin Core 貢獻程式碼，例如 2016 年 0.12.0 版收錄的多項 P2P 與錢包修改。Elements 專案的 Confidential Transactions 研究頁面（2019 年的存檔）將 Gregory Maxwell 列為主持人（Principal Investigator）；Gregory Maxwell 也是 BIP 9（Version bits with timeout and delay）與 BIP 173（Base32 address format for native v0-16 witness outputs）的共同作者，並名列〈Bulletproofs〉與〈Simple Schnorr Multi-Signatures with Applications to Bitcoin〉兩篇論文的作者。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      asOf: '2016-02-23',
      source: {
        url: REL012,
        quote:
          '#7079 1b5118b Prevent peer flooding inv request queue (redux) (redux) (Gregory Maxwell)',
        fetched,
      },
    },
    {
      label: 'Confidential Transactions 研究主持人（Principal Investigator）',
      org: 'Elements Project',
      asOf: '2019-05-24',
      source: {
        url: CT_2019,
        quote: 'Confidential Transactions - Investigation Principal Investigator: Gregory Maxwell',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015-10-04',
      kind: 'publication',
      event:
        '與 Pieter Wuille、Peter Todd、Rusty Russell 合著的 BIP 9（Version bits with timeout and delay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0009.mediawiki`,
        quote:
          'Title: Version bits with timeout and delay Authors: Pieter Wuille Peter Todd Greg Maxwell Rusty Russell Status: Deployed Type: Informational Assigned: 2015-10-04',
        fetched,
      },
    },
    {
      date: '2016-02-23',
      kind: 'work',
      event:
        'Bitcoin Core 0.12.0 發布，收錄 Gregory Maxwell 在剪枝模式下免重新掃描匯入錢包金鑰的修改（#6645）。',
      source: {
        url: REL012,
        quote:
          '#6645 4dbd43e Enable wallet key imports without rescan in pruned mode. (Gregory Maxwell)',
        fetched,
      },
    },
    {
      date: '2017-03-20',
      kind: 'publication',
      event:
        '與 Pieter Wuille 合著的 BIP 173（Base32 address format for native v0-16 witness outputs）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0173.mediawiki`,
        quote:
          'Title: Base32 address format for native v0-16 witness outputs Authors: Pieter Wuille Greg Maxwell Comments-Summary: No comments yet. Comments-URI: https://github.com/bitcoin/bips/wiki/Comments:BIP-0173 Status: Deployed Type: Informational Assigned: 2017-03-20',
        fetched,
      },
    },
    {
      date: '2017-11-10',
      kind: 'publication',
      event:
        '與 Benedikt Bünz、Jonathan Bootle、Dan Boneh、Andrew Poelstra、Pieter Wuille 合著的論文〈Bulletproofs: Short Proofs for Confidential Transactions and More〉提交至 IACR ePrint。',
      source: {
        url: 'https://eprint.iacr.org/2017/1066',
        quote:
          'Bulletproofs: Short Proofs for Confidential Transactions and More Benedikt Bünz, Jonathan Bootle, Dan Boneh, Andrew Poelstra, Pieter Wuille, and Greg Maxwell',
        fetched,
      },
    },
    {
      date: '2018-01-18',
      kind: 'publication',
      event:
        '與 Andrew Poelstra、Yannick Seurin、Pieter Wuille 合著的論文〈Simple Schnorr Multi-Signatures with Applications to Bitcoin〉提交至 IACR ePrint。',
      source: {
        url: 'https://eprint.iacr.org/2018/068',
        quote:
          'Simple Schnorr Multi-Signatures with Applications to Bitcoin Gregory Maxwell, Andrew Poelstra, Yannick Seurin, and Pieter Wuille',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Confidential Transactions - Investigation',
      url: CT,
      kind: 'article',
    },
    {
      title: 'Bulletproofs: Short Proofs for Confidential Transactions and More',
      url: 'https://eprint.iacr.org/2017/1066',
      kind: 'paper',
      year: '2017',
    },
    {
      title: 'Simple Schnorr Multi-Signatures with Applications to Bitcoin',
      url: 'https://eprint.iacr.org/2018/068',
      kind: 'paper',
      year: '2018',
    },
  ],
  bipAuthorNames: ['Greg Maxwell'],
  links: [{ label: 'GitHub（gmaxwell）', url: 'https://github.com/gmaxwell' }],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin Core',
    'Confidential Transactions',
    'Bulletproofs',
    'Schnorr signatures',
    'Bech32',
  ],
};
