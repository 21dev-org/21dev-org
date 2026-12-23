import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'fanquake',
  name: 'fanquake',
  pseudonymous: true,
  group: 'core',
  tagline: 'Bitcoin Core 全職維護者，專注於建置系統與專案安全。',
  summary:
    'fanquake 全職擔任 Bitcoin Core 的維護者，大部分心力放在建置系統，以及提升專案的安全性。在 Bitcoin Core 的版本說明裡，2016 年的 0.13.0 版已收錄其對 gitian 建置指南的修改，2021 年的 22.0 版則讓 depends 依賴套件改用 C++17。此外也在郵件列表發布 Bitcoin Core 的新版本公告，例如 2026 年 11 月的 v31.3。',
  roles: [
    {
      label: '全職維護者（建置系統與專案安全）',
      org: 'Bitcoin Core',
      current: true,
      source: {
        url: 'https://github.com/sponsors/fanquake',
        quote:
          'I work full time as a Bitcoin Core maintainer. Most of my work is on the build system, and in trying to improve the security of the project.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016-08-23',
      kind: 'work',
      event: 'Bitcoin Core 0.13.0 發布，收錄 fanquake 更新 gitian 建置指南的修改（#7441）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.13.0/',
        quote: '#7441 a6771fc Use Debian 8.3 in gitian build guide (fanquake)',
        fetched,
      },
    },
    {
      date: '2021-09-13',
      kind: 'work',
      event: 'Bitcoin Core 22.0 發布，收錄 fanquake 讓 depends 改用 C++17 的修改（#20471）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/22.0/',
        quote: '#20471 Use C++17 in depends (fanquake)',
        fetched,
      },
    },
    {
      date: '2026-11-20',
      kind: 'work',
      event: '在 bitcoindev 郵件列表發布 Bitcoin Core v31.3 的發布公告。',
      source: {
        url: 'https://mailing-list.bitcoindevs.xyz/bitcoindev/26f1e8e8-3f01-462a-b87a-ff7375911ecan@googlegroups.com/',
        quote: '[bitcoindev] Bitcoin Core v31.3 Released - fanquake',
        fetched,
      },
    },
  ],
  links: [{ label: 'GitHub（fanquake）', url: 'https://github.com/fanquake' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Build systems'],
};
