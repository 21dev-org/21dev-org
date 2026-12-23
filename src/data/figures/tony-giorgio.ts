import type { Figure } from './types';

const fetched = '2026-12-09';
const BLOG = 'https://blog.mutinywallet.com';

export const figure: Figure = {
  slug: 'tony-giorgio',
  name: 'Tony Giorgio',
  group: 'wallet',
  tagline: 'Mutiny Wallet 共同創辦人之一，該團隊也推出 ecash 錢包 Harbor。',
  summary:
    'Tony Giorgio 是 Mutiny Wallet 的三位共同創辦人之一。2023 年 7 月 Mutiny Wallet beta 對所有人開放；2024 年 5 月宣布以提升比特幣隱私為目標的 ecash 桌面錢包 Harbor，同年 8 月宣布 Mutiny Wallet 於年底關閉，使用者仍可自行架設。',
  roles: [
    {
      label: '共同創辦人',
      org: 'Mutiny Wallet',
      asOf: '2024-08-05',
      source: {
        url: 'https://web.archive.org/web/20240914015656/https://blog.mutinywallet.com/mutiny-wallet-is-shutting-down/',
        quote: 'As three first-time founders, we had no idea what we were doing',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2023-07-13',
      kind: 'work',
      event:
        '在 Mutiny 部落格發表〈Mutiny Wallet Open Beta〉，宣布 Mutiny Wallet beta 對所有人開放。',
      source: {
        url: `${BLOG}/mutiny-wallet-open-beta/`,
        quote: 'We are excited to announce that Mutiny Wallet beta is now available to everyone!',
        fetched,
      },
    },
    {
      date: '2024-05-30',
      kind: 'work',
      event:
        '在 Mutiny 部落格發表〈Announcing Harbor〉，宣布以提升比特幣隱私為目標的 ecash 桌面錢包 Harbor。',
      source: {
        url: `${BLOG}/author/tony/`,
        quote:
          "We're excited to announce our newest product, Harbor. Harbor is an ecash desktop wallet for better Bitcoin privacy.",
        fetched,
      },
    },
    {
      date: '2024-08-05',
      kind: 'event',
      event: '在 Mutiny 部落格宣布 Mutiny Wallet 將於年底關閉，但使用者仍可自行架設。',
      source: {
        url: 'https://web.archive.org/web/20240914015656/https://blog.mutinywallet.com/mutiny-wallet-is-shutting-down/',
        quote:
          "Our company is exploring alternative products, we'll be shutting down the wallet at the end of the year but you can still self host.",
        fetched,
      },
    },
  ],
  works: [{ title: 'Mutiny 部落格文章', url: `${BLOG}/author/tony/`, kind: 'site' }],
  links: [{ label: 'Mutiny 部落格作者頁', url: `${BLOG}/author/tony/`, archive: true }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Self-custody wallets', 'Ecash'],
};
