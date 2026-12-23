import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const BITKEY = 'https://nunchuk.io/blog/bitkey';

export const figure: Figure = {
  slug: 'hugo-nguyen',
  name: 'Hugo Nguyen',
  group: 'wallet',
  tagline: '多簽比特幣錢包 Nunchuk 的創辦人，BIP 129（BSMS）共同作者。',
  summary:
    'Hugo Nguyen 創辦了專注於多簽比特幣錢包的新創公司 Nunchuk。2020 年與 Peter Gray、Marko Bencun、Aaron Chen、Rodolfo Novak 共同撰寫 BIP 129（Bitcoin Secure Multisig Setup，BSMS），為多簽錢包的安全設定訂出標準流程。2024 年也在 Nunchuk 部落格發表對 Block 推出的 Bitkey 的完整評測。',
  roles: [
    {
      label: '創辦人',
      org: 'Nunchuk',
      asOf: '2024-03-25',
      source: {
        url: BITKEY,
        quote:
          'I am the founder of nunchuk.io , a startup that specializes in multisig Bitcoin wallets.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020-11-10',
      kind: 'publication',
      event:
        '與 Peter Gray、Marko Bencun、Aaron Chen、Rodolfo Novak 共同撰寫的 BIP 129（Bitcoin Secure Multisig Setup）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0129.mediawiki`,
        quote:
          'Title: Bitcoin Secure Multisig Setup (BSMS) Authors: Hugo Nguyen Peter Gray Marko Bencun Aaron Chen Rodolfo Novak Status: Complete Type: Specification Assigned: 2020-11-10',
        fetched,
      },
    },
    {
      date: '2024-03-25',
      kind: 'publication',
      event: '在 Nunchuk 部落格發表〈Bitkey by Block: A Comprehensive Review〉。',
      source: {
        url: BITKEY,
        quote: 'Bitkey by Block: A Comprehensive Review Author Hugo Nguyen',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Nunchuk', url: 'https://nunchuk.io/', kind: 'software' },
    {
      title: 'BIP 129: Bitcoin Secure Multisig Setup (BSMS)',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0129.mediawiki',
      kind: 'spec',
      year: '2020',
    },
  ],
  bipAuthorNames: ['Hugo Nguyen'],
  links: [],
  knowsAbout: ['Bitcoin', 'Multisig', 'Self-custody', 'BSMS'],
};
