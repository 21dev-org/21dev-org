import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const TEAM = 'https://2140.dev/team';

export const figure: Figure = {
  slug: 'josie-baker',
  name: 'Josie Baker',
  group: 'privacy',
  tagline: 'Silent Payments（BIP 352）共同作者，2140 共同創辦人。',
  summary:
    'Josie Baker（GitHub：josibake）是 Bitcoin Core 貢獻者，也是 2024 年成立的 2140 的共同創辦人。2023 年與 Ruben Somsen、Sebastian Falbesoner 共同撰寫 Silent Payments 規範（BIP 352），2025 年再與 Andrew Toth、Ava Chow 合著以 PSBT 發送 Silent Payments 的 BIP 375。2023 年獲得 OpenSats 的長期支援（LTS）資助，持續投入 Bitcoin Core 的工作。',
  roles: [
    {
      label: '共同創辦人',
      org: '2140',
      current: true,
      source: { url: TEAM, quote: 'Josie Co-founder, Bitcoin Core Contributor', fetched },
    },
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      current: true,
      source: { url: TEAM, quote: 'Josie Co-founder, Bitcoin Core Contributor', fetched },
    },
  ],
  timeline: [
    {
      date: '2023-03-09',
      kind: 'publication',
      event:
        '與 Ruben Somsen、Sebastian Falbesoner 共同撰寫的 BIP 352（Silent Payments）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0352.mediawiki`,
        quote: 'Title: Silent Payments Authors: josibake Ruben Somsen Sebastian Falbesoner',
        fetched,
      },
    },
    {
      date: '2023-08-16',
      kind: 'event',
      event: 'OpenSats 宣布 Josie Baker 獲得長期支援（LTS）資助，持續從事 Bitcoin Core 工作。',
      source: {
        url: 'https://opensats.org/blog/josi-baker-receives-opensats-lts-grant',
        quote:
          "We're delighted to announce Josie Baker as our newest LTS grantee. Josie will receive long-term support from OpenSats for his continued work on Bitcoin Core.",
        fetched,
      },
    },
    {
      date: '2024',
      kind: 'role',
      event: '2140 Foundation 成立。',
      source: {
        url: 'https://2140.dev/about-us',
        quote: 'we founded the 2140 Foundation in 2024',
        fetched,
      },
    },
    {
      date: '2025-01-08',
      kind: 'publication',
      event:
        '與 Andrew Toth、Ava Chow 共同撰寫的 BIP 375（Sending Silent Payments with PSBTs）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0375.mediawiki`,
        quote: 'Title: Sending Silent Payments with PSBTs Authors: Andrew Toth Ava Chow josibake',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'BIP 352: Silent Payments',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0352.mediawiki',
      kind: 'spec',
      year: '2023',
    },
  ],
  bipAuthorNames: ['josibake'],
  links: [
    { label: 'GitHub（josibake）', url: 'https://github.com/josibake' },
    { label: 'X（@josibake）', url: 'https://x.com/josibake' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Silent Payments', 'Privacy', 'PSBT'],
};
