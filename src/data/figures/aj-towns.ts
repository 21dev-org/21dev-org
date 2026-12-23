import type { Figure } from './types';

const fetched = '2026-12-09';
const BLOG = 'https://www.erisian.com.au/wordpress';

export const figure: Figure = {
  slug: 'aj-towns',
  name: 'Anthony Towns',
  group: 'core',
  tagline: 'Taproot 規範 BIP 341、342 的共同作者，也撰文討論軟分叉啟用。',
  summary:
    'Anthony Towns（GitHub：ajtowns）與 Pieter Wuille、Jonas Nick 共同撰寫了 Taproot 的規範 BIP 341 與 BIP 342。2020 到 2021 年間，Anthony Towns 在個人部落格寫了〈Activating Soft forks in Bitcoin〉、〈Fixing UASF〉等文章，討論軟分叉與 Taproot 該如何啟用。2026 年又提出 BIP 434（Peer Feature Negotiation），處理對等節點之間的功能協商。',
  roles: [
    {
      label: 'Taproot 規範共同作者',
      org: 'BIP 341、BIP 342',
      asOf: '2026-12-09',
      source: {
        url: 'https://wuille.net/work/',
        quote:
          'BIP 340, BIP 341, BIP 342, Taproot — Pieter Wuille, Jonas Nick, Anthony Towns, 2020.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020',
      kind: 'publication',
      event: '與 Pieter Wuille、Jonas Nick 共同撰寫 Taproot 規範 BIP 341、342。',
      source: {
        url: 'https://wuille.net/work/',
        quote:
          'BIP 340, BIP 341, BIP 342, Taproot — Pieter Wuille, Jonas Nick, Anthony Towns, 2020.',
        fetched,
      },
    },
    {
      date: '2020-10-26',
      kind: 'publication',
      event: '在個人部落格發表〈Activating Soft forks in Bitcoin〉。',
      source: {
        url: `${BLOG}/2020/10/26/activating-soft-forks-in-bitcoin`,
        quote: 'Activating Soft forks in Bitcoin Posted on 2020-10-26, 21:51, by aj, under btc',
        fetched,
      },
    },
    {
      date: '2021-03-14',
      kind: 'publication',
      event: '在個人部落格發表〈Fixing UASF〉。',
      source: {
        url: `${BLOG}/2021/03/14/fixing-uasf`,
        quote: 'Fixing UASF Posted on 2021-03-14, 10:48, by aj, under btc',
        fetched,
      },
    },
    {
      date: '2021-05-18',
      kind: 'publication',
      event: '在個人部落格發表〈Sturm und drang und taproot activation〉。',
      source: {
        url: `${BLOG}/2021/05/18/sturm-und-drang-und-taproot-activation`,
        quote:
          'Sturm und drang und taproot activation Posted on 2021-05-18, 00:46, by aj, under btc',
        fetched,
      },
    },
    {
      date: '2026-01-14',
      kind: 'publication',
      event: '撰寫的 BIP 434（Peer Feature Negotiation）獲指派編號。',
      source: {
        url: 'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a/bip-0434.md',
        quote: 'Title: Peer Feature Negotiation Authors: Anthony Towns',
        fetched,
      },
    },
  ],
  bipAuthorNames: ['Anthony Towns'],
  links: [
    { label: '部落格 inamerrata', url: 'https://www.erisian.com.au/wordpress/' },
    { label: 'GitHub（ajtowns）', url: 'https://github.com/ajtowns' },
    { label: 'X（@ajtowns）', url: 'https://x.com/ajtowns' },
  ],
  knowsAbout: ['Bitcoin', 'Taproot', 'Soft fork activation', 'SIGHASH_ANYPREVOUT', 'Signet'],
};
