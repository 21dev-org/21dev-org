import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';

export const figure: Figure = {
  slug: 'murch',
  name: 'Murch',
  group: 'core',
  tagline: 'BIP 編輯之一、BIP 3 作者，Bitcoin Stack Exchange 版主。',
  summary:
    'Murch 是現任 BIP 編輯之一，也是 Bitcoin Stack Exchange 的版主；2025 年撰寫了更新 BIP 流程的 BIP 3（Updated BIP Process），同年在 Bitcoin Optech 的 podcast 自述任職於 Localhost Research。在 coin selection 方面，2018 年的 Bitcoin Core 0.17.0 收錄了以 Murch 演算法進行 coin selection 的修改，2022 年又在個人部落格解釋 coin selection 的 waste 指標。2020 年另撰文說明以 Pay-to-Taproot 實作 2-of-3 輸入。',
  roles: [
    {
      label: 'BIP 編輯（BIP Editor）',
      org: 'Bitcoin Improvement Proposals',
      current: true,
      source: {
        url: `${BIPS}/bip-0003.md`,
        quote:
          'The current BIP Editors are: * Bryan Bishop ([kanzure@gmail.com](mailto:kanzure@gmail.com)) * Jon Atack ([jon@atack.com](mailto:jon@atack.com)) * Mark "Murch" Erhardt',
        fetched,
      },
    },
    {
      label: '版主（Moderator）',
      org: 'Bitcoin Stack Exchange',
      current: true,
      source: {
        url: 'https://bitcoin.stackexchange.com/users/5406/murch',
        quote: 'Murch Moderator',
        fetched,
      },
    },
    {
      label: '任職於 Localhost Research',
      asOf: '2025-03-11',
      source: {
        url: 'https://bitcoinops.org/en/podcast/2025/03/11/',
        quote: 'Mark Erhardt : Hi, I’m Murch, I work at Localhost Research.',
        fetched: '2026-12-23',
      },
    },
  ],
  timeline: [
    {
      date: '2018-10-03',
      kind: 'work',
      event:
        'Bitcoin Core 0.17.0 發布，版本說明收錄「Coin Selection with Murch’s algorithm」這項修改（#10637）。',
      source: {
        url: 'https://bitcoincore.org/en/releases/0.17.0/',
        quote: '#10637 e057589 Coin Selection with Murch’s algorithm',
        fetched,
      },
    },
    {
      date: '2020-08-18',
      kind: 'publication',
      event: '在 Medium 發表〈2-of-3 inputs using Pay-to-Taproot〉，後轉載於個人部落格。',
      source: {
        url: 'https://murch.one/posts/2-of-3-using-p2tr/',
        quote: 'This article was originally published on my medium page on 2020-08-18.',
        fetched,
      },
    },
    {
      date: '2024-10-29',
      kind: 'event',
      event: '在 Bitcoin Optech 的 podcast 宣布在美國西岸成立新辦公室 Localhost Research。',
      source: {
        url: 'https://bitcoinops.org/en/podcast/2024/10/29/',
        quote:
          'we just announced that we’re founding a new office on the West Coast, Localhost Research.',
        fetched: '2026-12-23',
      },
    },
    {
      date: '2022-05-06',
      kind: 'publication',
      event: '在個人部落格發表〈What is the Waste Metric?〉，說明 coin selection 的 waste 指標。',
      source: {
        url: 'https://murch.one/posts/waste-metric/',
        quote: 'What is the Waste Metric? 6 May, 2022 Tags: Coin-Selection',
        fetched,
      },
    },
    {
      date: '2025-01-09',
      kind: 'publication',
      event: '撰寫的 BIP 3（Updated BIP Process）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0003.md`,
        quote: 'Title: Updated BIP Process Authors: Murch',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Murch ado about nothing（個人部落格）', url: 'https://murch.one/', kind: 'site' },
  ],
  bipAuthorNames: ['Murch'],
  links: [
    { label: '個人網站', url: 'https://murch.one/' },
    { label: 'GitHub（murchandamus）', url: 'https://github.com/murchandamus' },
    { label: 'Bitcoin Stack Exchange', url: 'https://bitcoin.stackexchange.com/users/5406/murch' },
  ],
  knowsAbout: ['Bitcoin', 'Coin selection', 'BIP process', 'Bitcoin Core'],
};
