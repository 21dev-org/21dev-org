import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://www.lopp.net/';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'jameson-lopp',
  name: 'Jameson Lopp',
  group: 'wallet',
  tagline: 'Casa 共同創辦人兼資安長，BIP 361 作者之一。',
  summary:
    'Jameson Lopp 是 Casa 的共同創辦人兼資安長（Chief Security Officer），也擔任 CCSS 與 AnchorWatch 的顧問。BIP 94（Testnet 4）的動機一節引用了 Jameson Lopp 在郵件列表上的貼文；Jameson Lopp 也是 BIP 361（Post Quantum Migration and Legacy Signature Sunset）的作者之一。',
  roles: [
    {
      label: '共同創辦人兼資安長（Chief Security Officer）',
      org: 'Casa',
      current: true,
      source: { url: SITE, quote: 'Casa Co-founder & Chief Security Officer', fetched },
    },
    {
      label: '顧問',
      org: 'CCSS',
      current: true,
      source: { url: SITE, quote: 'CCSS Advisor', fetched },
    },
    {
      label: '顧問',
      org: 'AnchorWatch',
      current: true,
      source: { url: SITE, quote: 'AnchorWatch Advisor', fetched },
    },
  ],
  timeline: [
    {
      date: '2024-05-27',
      kind: 'event',
      event:
        'BIP 94（Testnet 4）獲指派編號，其動機一節引用 Jameson Lopp 在郵件列表上指出 testnet3 已運行 13 年的貼文。',
      source: {
        url: `${BIPS}/bip-0094.mediawiki`,
        quote:
          'Quoting the original mailing list post from Jameson Lopp https://gnusha.org/pi/bitcoindev/CADL_X_eXjbRFROuJU0b336vPVy5Q2RJvhcx64NSNPH-3fDCUfw@mail.gmail.com/ : Testnet3 has been running for 13 years.',
        fetched,
      },
    },
    {
      date: '2026-02-11',
      kind: 'publication',
      event:
        '與 Christian Papathanasiou 等人共同撰寫的 BIP 361（Post Quantum Migration and Legacy Signature Sunset）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0361.mediawiki`,
        quote:
          'Title: Post Quantum Migration and Legacy Signature Sunset Authors: Jameson Lopp Christian Papathanasiou Ian Smith Joe Ross Steve Vaile Pierre-Luc Dallaire-Demers Status: Draft Type: Informational Assigned: 2026-02-11',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Statoshi（Bitcoin Core + statistics logging）',
      url: 'https://github.com/jlopp/statoshi',
      kind: 'software',
    },
    { title: '個人網站與文章', url: 'https://www.lopp.net/articles.html', kind: 'site' },
  ],
  bipAuthorNames: ['Jameson Lopp'],
  links: [
    { label: '個人網站', url: 'https://www.lopp.net/' },
    { label: 'GitHub（jlopp）', url: 'https://github.com/jlopp' },
    { label: 'X（@lopp）', url: 'https://x.com/lopp' },
  ],
  knowsAbout: ['Bitcoin', 'Self-custody', 'Multisig', 'Bitcoin security', 'Bitcoin Core'],
};
