import type { Figure } from './types';

const fetched = '2026-12-09';
const STRIKE = 'https://strike.me/en/about/';
const ZAP = 'https://github.com/LN-Zap/zap-desktop';

export const figure: Figure = {
  slug: 'jack-mallers',
  name: 'Jack Mallers',
  group: 'business',
  tagline: 'Strike 創辦人兼 CEO，也曾維護閃電網路錢包 Zap Desktop。',
  summary:
    'Jack Mallers 2019 年找不到一家只為比特幣打造的金融服務公司，於是自己創辦了 Strike，並擔任創辦人兼 CEO 至今。Strike 在 2020 年 1 月公開上線，2021 年 6 月擴展到薩爾瓦多，同月薩爾瓦多將比特幣定為法定貨幣。Jack Mallers 也曾是閃電網路錢包 Zap Desktop 的維護者之一，該專案已於 2023 年封存。',
  roles: [
    {
      label: '創辦人兼 CEO',
      org: 'Strike',
      since: '2019',
      current: true,
      source: {
        url: STRIKE,
        quote:
          "Jack Mallers Founder and CEO Bitcoin is the most important thing to happen to money in 5,000 years. When I looked around in 2019, I couldn't find a single financial services company built only for it. So I built one.",
        fetched,
      },
    },
    {
      label: '維護者',
      org: 'Zap（閃電網路錢包）',
      ended: true,
      source: {
        url: ZAP,
        quote: 'Maintainers Jack Mallers (@JimmyMow) Tom Kirkpatrick (@mrfelton)',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'role',
      event: '創辦 Strike。',
      source: {
        url: STRIKE,
        quote:
          "When I looked around in 2019, I couldn't find a single financial services company built only for it. So I built one.",
        fetched,
      },
    },
    {
      date: '2020-01',
      kind: 'event',
      event: 'Strike 公開上線。',
      source: { url: STRIKE, quote: '01.2020 Strike launches publicly.', fetched },
    },
    {
      date: '2021-06',
      kind: 'event',
      event: 'Strike 擴展到薩爾瓦多；同月薩爾瓦多將比特幣定為法定貨幣。',
      source: {
        url: STRIKE,
        quote: '06.2021 Strike expands to El Salvador. El Salvador adopts Bitcoin as legal tender.',
        fetched,
      },
    },
    {
      date: '2023-11-17',
      kind: 'event',
      event: 'Zap Desktop 的 GitHub 儲存庫被封存。',
      source: {
        url: ZAP,
        quote: 'This repository was archived by the owner on Nov 17, 2023.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Strike', url: 'https://strike.me/', kind: 'software' },
    { title: 'Zap Desktop', url: ZAP, kind: 'software' },
  ],
  links: [{ label: 'GitHub（JimmyMow）', url: 'https://github.com/JimmyMow' }],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'Bitcoin payments'],
};
