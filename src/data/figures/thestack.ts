import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'thestack',
  name: 'Sebastian Falbesoner',
  group: 'core',
  tagline:
    '曾為 Bitcoin Core 貢獻修改（2021 年版本說明收錄），Silent Payments（BIP 352）與 DLEQ 證明（BIP 374）的共同作者。',
  summary:
    'Sebastian Falbesoner（GitHub：theStack）曾為 Bitcoin Core 貢獻修改，2021 年 1 月發布的 Bitcoin Core 0.21.0 版本說明收錄了其修正 SQLite 檔案檢查越界讀取的修改。與 josibake、Ruben Somsen 共同撰寫 Silent Payments 規範（BIP 352），並與 Andrew Toth、Ruben Somsen 共同撰寫 Discrete Log Equality Proofs（BIP 374）。2026 年 8 月在 bitcoindev 郵件列表發布 libsecp256k1 v0.8.0 的發布公告。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      asOf: '2021-01-14',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.21.0/',
        quote: '#20216 Fix buffer over-read in SQLite file magic check (theStack)',
        fetched,
      },
    },
    {
      label: 'BIP 352（Silent Payments）共同作者',
      org: 'Bitcoin Improvement Proposals',
      asOf: fetched,
      source: {
        url: `${BIPS}/bip-0352.mediawiki`,
        quote: 'Title: Silent Payments Authors: josibake Ruben Somsen Sebastian Falbesoner',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-01-14',
      kind: 'work',
      event: 'Bitcoin Core 0.21.0 發布，收錄其修正 SQLite 檔案檢查越界讀取的修改（#20216）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.21.0/',
        quote: '#20216 Fix buffer over-read in SQLite file magic check (theStack)',
        fetched,
      },
    },
    {
      date: '2023-03-09',
      kind: 'publication',
      event: '與 josibake、Ruben Somsen 共同撰寫的 BIP 352（Silent Payments）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0352.mediawiki`,
        quote:
          'Title: Silent Payments Authors: josibake Ruben Somsen Sebastian Falbesoner Status: Complete Type: Specification Assigned: 2023-03-09',
        fetched,
      },
    },
    {
      date: '2024-12-26',
      kind: 'publication',
      event:
        '與 Andrew Toth、Ruben Somsen 共同撰寫的 BIP 374（Discrete Log Equality Proofs）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0374.mediawiki`,
        quote:
          'Title: Discrete Log Equality Proofs Authors: Andrew Toth Ruben Somsen Sebastian Falbesoner Status: Draft Type: Specification Assigned: 2024-12-26',
        fetched,
      },
    },
    {
      date: '2026-08-03',
      kind: 'work',
      event: '在 bitcoindev 郵件列表發布 libsecp256k1 v0.8.0 的發布公告。',
      source: {
        url: 'https://mailing-list.bitcoindevs.xyz/bitcoindev/9561e809-5fbe-4df6-9726-59ccaa00680bn@googlegroups.com/',
        quote: '[bitcoindev] libsecp256k1 v0.8.0 released - Sebastian Falbesoner',
        fetched,
      },
    },
  ],
  bipAuthorNames: ['Sebastian Falbesoner'],
  links: [{ label: 'GitHub（theStack）', url: 'https://github.com/theStack' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Silent Payments', 'libsecp256k1', 'DLEQ proofs'],
};
