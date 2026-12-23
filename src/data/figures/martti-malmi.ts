import type { Figure } from './types';

const fetched = '2026-12-09';
const NI = 'https://satoshi.nakamotoinstitute.org';

export const figure: Figure = {
  slug: 'martti-malmi',
  name: 'Martti Malmi',
  group: 'pioneer',
  tagline: '2009–2011 年參與比特幣開發，為 Bitcoin 0.2 做出 Linux 版本。',
  summary:
    'Martti Malmi 在 2009 至 2011 年間參與比特幣開發。2009 年 11 月，Satoshi Nakamoto 表示 Martti 的 Linux 移植已併入主程式碼分支；同年 12 月發布的 Bitcoin 0.2，新功能中有多項出自 Martti Malmi：最小化到系統匣、開機自動啟動、新的選項視窗、Windows 安裝程式，以及在 Ubuntu 上測試過的 Linux 版本。',
  roles: [
    {
      label: '比特幣開發',
      org: 'Bitcoin',
      since: '2009',
      until: '2011',
      source: {
        url: 'https://mmalmi.github.io/about/',
        quote: 'I worked with Bitcoin in 2009-2011.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2009-11-27',
      kind: 'work',
      event:
        'Satoshi Nakamoto 在論壇表示，Martti 的 Linux 移植已併入主程式碼分支，將隨 0.2 版發布。',
      source: {
        url: `${NI}/posts/bitcointalk/13/`,
        quote:
          "Martti's Linux port was merged into the main code branch and New Liberty Standard has been testing it. It'll be in the next release, version 0.2.",
        fetched,
      },
    },
    {
      date: '2009-12-17',
      kind: 'work',
      event:
        'Bitcoin 0.2 發布，公告列出 Martti Malmi 開發的新功能：最小化到系統匣、開機自動啟動、新的選項對話框、Windows 安裝程式與 Linux 版本。',
      source: {
        url: `${NI}/emails/bitcoin-list/29/`,
        quote:
          'New Features Martti Malmi - Minimize to system tray option - Autostart on boot option so you can keep it running in the background automatically - New options dialog layout for future expansion - Setup program for Windows - Linux version (tested on Ubuntu)',
        fetched,
      },
    },
  ],
  links: [
    { label: '個人網站 Sirius Business', url: 'https://mmalmi.github.io/' },
    { label: 'GitHub（mmalmi）', url: 'https://github.com/mmalmi' },
    { label: 'X（@marttimalmi）', url: 'https://x.com/marttimalmi' },
    {
      label: 'Satoshi Nakamoto Institute：Bitcoin 0.2 發布公告',
      url: `${NI}/emails/bitcoin-list/29/`,
      archive: true,
    },
  ],
  knowsAbout: ['Bitcoin', 'Early Bitcoin development', 'Linux'],
};
