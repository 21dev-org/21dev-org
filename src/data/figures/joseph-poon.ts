import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const LIST = 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org';

export const figure: Figure = {
  slug: 'joseph-poon',
  name: 'Joseph Poon',
  group: 'lightning',
  tagline: '與 Thaddeus Dryja 共同撰寫閃電網路論文〈The Bitcoin Lightning Network〉。',
  summary:
    'Joseph Poon 與 Thaddeus Dryja 共同撰寫了〈The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments〉。2016 年 2 月在 bitcoin-dev 郵件列表發表〈SIGHASH_NOINPUT in Segregated Witness〉，提議在 Segregated Witness 中加入不簽署輸入 txid/index 的新 SIGHASH 旗標。',
  roles: [
    {
      label: '〈The Bitcoin Lightning Network〉論文共同作者',
      org: 'Lightning Network',
      asOf: '2015-08-24',
      source: {
        url: `${BIPS}/bip-0106.mediawiki`,
        quote:
          'The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments] - by Joseph Poon & Thaddeus Dryja',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015-08-09',
      kind: 'publication',
      event:
        '在 bitcoin-dev 的〈What Lightning Is〉討論串表示，正在撰寫一份較易讀、偏重使用體驗的閃電網路摘要。',
      source: {
        url: `${LIST}/msg01153.html`,
        quote:
          "I'm writing a (hopefully more accessible) summary on Lightning currently. It might not go into too much detail with infrastructure, but is a bit more UX focused.",
        fetched,
      },
    },
    {
      date: '2016-02-25',
      kind: 'publication',
      event:
        '在 bitcoin-dev 發表〈SIGHASH_NOINPUT in Segregated Witness〉，為閃電網路等用途提議在 Segregated Witness 中加入不簽署輸入 txid/index 的新 SIGHASH 旗標。',
      source: {
        url: `${LIST}/msg03530.html`,
        quote:
          'helpful for Lightning Network and possibly other Bitcoin use cases. This requires a new SIGHASH flag inside Segregated Witness which does not sign the input txid/index.',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments',
      url: 'https://lightning.network/lightning-network-paper.pdf',
      kind: 'paper',
    },
  ],
  links: [{ label: 'lightning.network', url: 'https://lightning.network/', archive: true }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Payment channels', 'SIGHASH_NOINPUT'],
};
