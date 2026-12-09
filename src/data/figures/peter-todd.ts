import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const OTS = 'https://petertodd.org/2016/opentimestamps-announcement';

export const figure: Figure = {
  slug: 'peter-todd',
  name: 'Peter Todd',
  group: 'core',
  tagline:
    '應用密碼學顧問，OpenTimestamps 作者，BIP 65（OP_CHECKLOCKTIMEVERIFY）與 BIP 125（Opt-in RBF）作者之一。',
  summary:
    'Peter Todd 在 GitHub 上自稱應用密碼學顧問。撰寫了 BIP 65（OP_CHECKLOCKTIMEVERIFY），並是 BIP 9、BIP 111 與 BIP 125（Opt-in Full Replace-by-Fee Signaling）的作者之一。2016 年發布了以比特幣區塊鏈做時間戳證明的 OpenTimestamps，並在個人網站撰寫 full-RBF 等主題的文章。',
  roles: [
    {
      label: '應用密碼學顧問（Applied Cryptography Consultant）',
      current: true,
      source: {
        url: 'https://github.com/petertodd',
        quote: "Applied Cryptography Consultant (what the cool kids call 'blockchain tech')",
        fetched,
      },
    },
    {
      label: 'OpenTimestamps 作者',
      org: 'OpenTimestamps',
      asOf: '2016-09-15',
      source: {
        url: OTS,
        quote: "project of mine, OpenTimestamps , and it's ready for a public alpha release",
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2014-10-01',
      kind: 'publication',
      event: '撰寫的 BIP 65（OP_CHECKLOCKTIMEVERIFY）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0065.mediawiki`,
        quote: 'Title: OP_CHECKLOCKTIMEVERIFY Authors: Peter Todd',
        fetched,
      },
    },
    {
      date: '2015-08-20',
      kind: 'publication',
      event: '與 Matt Corallo 合著的 BIP 111（NODE_BLOOM service bit）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0111.mediawiki`,
        quote: 'Title: NODE_BLOOM service bit Authors: Matt Corallo Peter Todd',
        fetched,
      },
    },
    {
      date: '2015-10-04',
      kind: 'publication',
      event: '與 Pieter Wuille 等人合著的 BIP 9（Version bits with timeout and delay）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0009.mediawiki`,
        quote: 'Authors: Pieter Wuille Peter Todd Greg Maxwell Rusty Russell',
        fetched,
      },
    },
    {
      date: '2015-12-04',
      kind: 'publication',
      event:
        '與 David A. Harding 合著的 BIP 125（Opt-in Full Replace-by-Fee Signaling）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0125.mediawiki`,
        quote: 'Title: Opt-in Full Replace-by-Fee Signaling Authors: David A. Harding Peter Todd',
        fetched,
      },
    },
    {
      date: '2016-09-15',
      kind: 'work',
      event:
        '在個人網站發表〈OpenTimestamps: Scalable, Trust-Minimized, Distributed Timestamping with Bitcoin〉，介紹以比特幣區塊鏈做時間戳證明的 OpenTimestamps。',
      source: {
        url: OTS,
        quote: 'OpenTimestamps: Scalable, Trust-Minimized, Distributed Timestamping with Bitcoin',
        fetched,
      },
    },
    {
      date: '2023-02-02',
      kind: 'publication',
      event:
        '在個人網站發表〈Why You Should Run Full-RBF On Your Node〉，呼籲節點與礦池啟用 full-RBF。',
      source: {
        url: 'https://petertodd.org/2023/why-you-should-run-mempoolfullrbf',
        quote: 'If you run a Bitcoin Core node or mining pool I want you to enable full-RBF.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'OpenTimestamps', url: 'https://opentimestamps.org/', kind: 'software', year: '2016' },
    { title: '個人網站文章', url: 'https://petertodd.org/', kind: 'site' },
  ],
  bipAuthorNames: ['Peter Todd'],
  links: [
    { label: '個人網站', url: 'https://petertodd.org/' },
    { label: 'GitHub（petertodd）', url: 'https://github.com/petertodd' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Applied cryptography',
    'OpenTimestamps',
    'Replace-by-fee',
    'OP_CHECKLOCKTIMEVERIFY',
  ],
};
