import type { Figure } from './types';

const fetched = '2026-12-09';
const PUBS = 'https://snyke.net/publications/';

export const figure: Figure = {
  slug: 'christian-decker',
  name: 'Christian Decker',
  group: 'lightning',
  tagline: '發表閃電網路的 eltoo 更新機制，2026 年時負責 Core Lightning 多個模組。',
  summary:
    'Christian Decker 與 Roger Wattenhofer 合作發表過比特幣網路資訊傳播（獲 P2P 2013 最佳論文獎）、交易延展性與 MtGox、duplex micropayment channels 等論文，博士論文題為〈On the Scalability and Security of Bitcoin〉。2018 年 Christian Decker 在 Blockstream 部落格發表 eltoo，替閃電網路與鏈下合約簡化狀態更新；2021 年公布 Blockstream 的閃電網路服務 Greenlight。2026 年時，Christian Decker 是 Core Lightning 中 cln-grpc、cln-rpc 等模組的程式碼負責人。',
  roles: [
    {
      label: '程式碼負責人（cln-grpc、cln-rpc 等模組）',
      org: 'Core Lightning',
      asOf: '2026-12-09',
      source: {
        url: 'https://raw.githubusercontent.com/ElementsProject/lightning/master/.github/CODEOWNERS',
        quote: 'cln-grpc/ @cdecker cln-rpc/ @cdecker',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2013-09',
      kind: 'publication',
      event:
        '與 Roger Wattenhofer 發表〈Information Propagation in the Bitcoin Network〉（P2P 2013），獲最佳論文獎。',
      source: {
        url: PUBS,
        quote:
          'Information Propagation in the Bitcoin Network Christian Decker and Roger Wattenhofer. 13th IEEE International Conference on Peer-to-Peer Computing (P2P), Trento, Italy, September 2013. Awarded the Best Paper Award',
        fetched,
      },
    },
    {
      date: '2014-09',
      kind: 'publication',
      event:
        '與 Roger Wattenhofer 發表〈Bitcoin Transaction Malleability and MtGox〉（ESORICS 2014）。',
      source: {
        url: PUBS,
        quote:
          'Bitcoin Transaction Malleability and MtGox Christian Decker and Roger Wattenhofer. 19th European Symposium on Research in Computer Security (ESORICS), Wroclaw, Poland, September 2014.',
        fetched,
      },
    },
    {
      date: '2015-08',
      kind: 'publication',
      event:
        '與 Roger Wattenhofer 發表〈A Fast and Scalable Payment Network with Bitcoin Duplex Micropayment Channels〉（SSS 2015）。',
      source: {
        url: PUBS,
        quote:
          'A Fast and Scalable Payment Network with Bitcoin Duplex Micropayment Channels Christian Decker and Roger Wattenhofer. 17th International Symposium on Stabilization, Safety, and Security of Distributed Systems (SSS), Edmonton, Canada, August 2015.',
        fetched,
      },
    },
    {
      date: '2018-04-30',
      kind: 'publication',
      event:
        '在 Blockstream 部落格署名發表〈eltoo: A Simplified Update Mechanism for Lightning and Off-Chain Contracts〉。',
      source: {
        url: 'https://blog.blockstream.com/en-eltoo-next-lightning/',
        quote:
          'eltoo: A Simplified Update Mechanism for Lightning and Off-Chain Contracts Christian Decker Apr 30, 2018',
        fetched,
      },
    },
    {
      date: '2021-07-21',
      kind: 'work',
      event: '在 Blockstream 部落格署名發表閃電網路服務 Greenlight 的公告。',
      source: {
        url: 'https://blog.blockstream.com/en-greenlight-by-blockstream-lightning-made-easy',
        quote:
          'Greenlight by Blockstream: Lightning Made Easy Christian Decker Jul 21, 2021 Return to blog Today we’re excited to unveil Greenlight, our latest Lightning Network service.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'On the Scalability and Security of Bitcoin（博士論文）', url: PUBS, kind: 'paper' },
    {
      title: 'eltoo: A Simplified Update Mechanism for Lightning and Off-Chain Contracts',
      url: 'https://blog.blockstream.com/en-eltoo-next-lightning/',
      kind: 'article',
      year: '2018',
    },
  ],
  bipAuthorNames: ['Christian Decker'],
  links: [
    { label: '個人網站 snyke.net', url: 'https://snyke.net/' },
    { label: 'GitHub', url: 'https://github.com/cdecker' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Payment channels', 'eltoo', 'Core Lightning'],
};
