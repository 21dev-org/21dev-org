import type { Figure } from './types';

const fetched = '2026-12-09';
const ML = 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/';

export const figure: Figure = {
  slug: 'chris-belcher',
  name: 'Chris Belcher',
  group: 'privacy',
  tagline: '推出 CoinJoin 市場 JoinMarket，之後開發 CoinSwap 實作 Teleport。',
  summary:
    'Chris Belcher 在 2015 年推出 JoinMarket，以 taker 與 maker 組成的市場來設定 CoinJoin 的誘因，被認為是第一個可用的 CoinJoin 協定實作。2019 年 Chris Belcher 提出以 fidelity bond（時間鎖定地址）提升 JoinMarket 抵抗女巫攻擊的能力。2020 年起投入 CoinSwap，先在 bitcoin-dev 發表實作設計，再開發能做多交易、多跳 CoinSwap 的 Teleport Transactions，2022 年發布第一個 alpha 版。另一個作品是 Electrum Personal Server。',
  roles: [
    {
      label: '實作者',
      org: 'Teleport Transactions',
      asOf: '2021-02-17',
      source: {
        url: `${ML}msg09449.html`,
        quote: "For the last few months I've been working on implementing this project.",
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015-01-09',
      kind: 'work',
      event: '宣布 CoinJoin 市場 JoinMarket。',
      source: {
        url: 'https://bitcoinops.org/en/topics/coinjoin/',
        quote:
          'On January 9th 2015, Chris Belcher announced Joinmarket. It was the first non-broken implementation of a coinjoin protocol. The idea was simple: set the incentives right by creating a market of takers and makers',
        fetched,
      },
    },
    {
      date: '2019-07-25',
      kind: 'publication',
      event:
        '在 bitcoin-dev 提出以 fidelity bond（時間鎖定地址）提升 JoinMarket 對女巫攻擊的抵抗力。',
      source: {
        url: `${ML}msg08208.html`,
        quote:
          "Bitcoins can be sacrificed with burner outputs and time-locked addresses (also called fidelity bonds), and this can be used to greatly improve JoinMarket's resistance to sybil attacks.",
        fetched,
      },
    },
    {
      date: '2020-05-25',
      kind: 'publication',
      event:
        '在 bitcoin-dev 發表〈Design for a CoinSwap implementation for massively improving Bitcoin privacy and fungibility〉。',
      source: {
        url: `${ML}msg08928.html`,
        quote: 'This undetectable privacy can be developed today by implementing CoinSwap',
        fetched,
      },
    },
    {
      date: '2021-02-17',
      kind: 'work',
      event:
        '在 bitcoin-dev 介紹 CoinSwap 實作 Teleport Transactions，可建立多交易、多跳的 CoinSwap。',
      source: {
        url: `${ML}msg09449.html`,
        quote:
          'The project can create multi-transaction CoinSwaps (intended to avoid amount correlation), and multi-hop CoinSwaps',
        fetched,
      },
    },
    {
      date: '2022-02-28',
      kind: 'work',
      event: '發布 Teleport 的第一個 alpha 版本。',
      source: {
        url: `${ML}msg11040.html`,
        quote: 'Today I release the first alpha version of this software',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Teleport Transactions',
      url: 'https://github.com/bitcoin-teleport/teleport-transactions',
      kind: 'software',
    },
    {
      title: 'Electrum Personal Server',
      url: 'https://github.com/chris-belcher/electrum-personal-server',
      kind: 'software',
    },
  ],
  bipAuthorNames: ['Chris Belcher'],
  links: [{ label: 'GitHub', url: 'https://github.com/chris-belcher' }],
  knowsAbout: ['Bitcoin', 'Privacy', 'CoinJoin', 'CoinSwap', 'JoinMarket', 'Fidelity bonds'],
};
