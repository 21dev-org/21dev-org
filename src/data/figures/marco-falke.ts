import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'marco-falke',
  name: 'MarcoFalke',
  group: 'core',
  tagline: '2016 年獲任命為 Bitcoin Core 的 Testing & QA 維護者，DrahtBot 的作者。',
  summary:
    'MarcoFalke（GitHub：maflcko）2016 年 4 月獲任命為 Bitcoin Core 的 Testing & QA 維護者，在此之前一年已大量貢獻測試框架與單元測試，同年 3 月也提議把 Python RPC 測試改用 Python 3。另寫了協助維護 Bitcoin Core 的機器人腳本 DrahtBot，2026 年的 32.1 版仍在貢獻者名單中。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      asOf: '2016-04-14',
      source: {
        url: 'https://bitcoincore.org/en/blog/2016/04/14/maintainer/',
        quote:
          'Marco has been doing a great job contributing to the project for the last year, especially on the test framework and unit tests',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2016-03-24',
      kind: 'event',
      event: '在 Bitcoin Core 開發者會議提議把 Python RPC 測試改用 Python 3。',
      source: {
        url: 'https://bitcoincore.org/en/meetings/2016/03/24/',
        quote: 'MarcoFalke proposes to switch the python RPC tests to python 3.',
        fetched,
      },
    },
    {
      date: '2016-04-14',
      kind: 'role',
      event: 'Bitcoin Core 宣布由 Marco Falke 擔任 Testing & QA 維護者。',
      source: {
        url: 'https://bitcoincore.org/en/blog/2016/04/14/maintainer/',
        quote:
          "Hereby I'm announcing Marco Falke as the new Testing & QA maintainer for Bitcoin Core.",
        fetched,
      },
    },
    {
      date: '2026-10-27',
      kind: 'event',
      event: 'Bitcoin Core 32.1 版本說明的貢獻者名單列出 maflcko。',
      source: {
        url: 'https://bitcoincore.org/en/releases/32.1/',
        quote: 'Luke Dashjr maflcko marcofleon',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Bitcoin Core 測試',
      url: 'https://github.com/bitcoin/bitcoin/tree/master/test',
      kind: 'software',
    },
    { title: 'DrahtBot', url: 'https://github.com/maflcko/DrahtBot', kind: 'software' },
  ],
  links: [{ label: 'GitHub（maflcko）', url: 'https://github.com/maflcko' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Software testing', 'Fuzzing', 'Continuous integration'],
};
