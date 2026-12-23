import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'olaoluwa-osuntokun',
  name: 'Olaoluwa Osuntokun',
  group: 'lightning',
  tagline: 'Lightning Labs 共同創辦人兼 CTO，BIP 157/158 作者之一、BIP 編輯。',
  summary:
    'Olaoluwa Osuntokun（GitHub：Roasbeef）是 Lightning Labs 的共同創辦人兼 CTO，也是現任 BIP 編輯之一。2017 年與 Alex Akselrod 等人合著輕量客戶端用的區塊過濾規範：BIP 157（Client Side Block Filtering）與 BIP 158（Compact Block Filters for Light Clients）。2021 年撰寫了 Taproot Assets Protocol（TAP）的規格草案。',
  roles: [
    {
      label: '共同創辦人兼 CTO',
      org: 'Lightning Labs',
      current: true,
      source: {
        url: 'https://lightning.engineering/team/',
        quote: 'Olaoluwa Osuntokun CTO and Co-Founder',
        fetched,
      },
    },
    {
      label: 'BIP 編輯（BIP Editor）',
      org: 'Bitcoin Improvement Proposals',
      current: true,
      source: {
        url: `${BIPS}/bip-0003.md`,
        quote:
          'The current BIP Editors are: * Bryan Bishop ([kanzure@gmail.com](mailto:kanzure@gmail.com)) * Jon Atack ([jon@atack.com](mailto:jon@atack.com)) * Mark "Murch" Erhardt ([murch@murch.one](mailto:murch@murch.one)) * Olaoluwa Osuntokun',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2017-05-24',
      kind: 'publication',
      event:
        '與 Alex Akselrod、Jim Posen 合著的 BIP 157（Client Side Block Filtering）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0157.mediawiki`,
        quote:
          'Title: Client Side Block Filtering Authors: Olaoluwa Osuntokun Alex Akselrod Jim Posen',
        fetched,
      },
    },
    {
      date: '2017-05-24',
      kind: 'publication',
      event:
        '與 Alex Akselrod 合著的 BIP 158（Compact Block Filters for Light Clients）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0158.mediawiki`,
        quote:
          'Title: Compact Block Filters for Light Clients Authors: Olaoluwa Osuntokun Alex Akselrod',
        fetched,
      },
    },
    {
      date: '2021-12-10',
      kind: 'publication',
      event: '撰寫 Taproot Assets Protocol（TAP）的 BIP 格式規格草案。',
      source: {
        url: 'https://raw.githubusercontent.com/Roasbeef/bips/bd3cdc153beaa901f26ef6504ea89e8f5e00b921/bip-tap.mediawiki',
        quote: 'Title: TAP: Taproot Assets Protocol Author: Olaoluwa Osuntokun',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'TAP: Taproot Assets Protocol（規格草案）',
      url: 'https://github.com/Roasbeef/bips/blob/bd3cdc153beaa901f26ef6504ea89e8f5e00b921/bip-tap.mediawiki',
      kind: 'spec',
    },
  ],
  bipAuthorNames: ['Olaoluwa Osuntokun'],
  links: [
    { label: 'GitHub（Roasbeef）', url: 'https://github.com/Roasbeef' },
    { label: 'X（@roasbeef）', url: 'https://x.com/roasbeef' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'lnd', 'Compact block filters', 'Taproot Assets'],
};
