import type { Figure } from './types';

const fetched = '2026-12-09';
const DCI = 'https://dci.mit.edu/people';

export const figure: Figure = {
  slug: 'cory-fields',
  name: 'Cory Fields',
  group: 'core',
  tagline: '2015 年起在 MIT DCI 從事 Bitcoin Core 開發。',
  summary:
    'Cory Fields 自 MIT Digital Currency Initiative（DCI）2015 年成立起，就在那裡擔任 Bitcoin Core 開發者，參與過專案幾乎每個面向，包括 P2P 實作、驗證引擎、建置系統、發布流程與確定性建置。2018 年 Cory Fields 在 bitcoin-dev 公布 Bitcoin Core 新的 macOS 程式碼簽章金鑰，並以舊金鑰簽署新公鑰作為紀錄；同年提出 UHS 構想，讓節點只保存未花費輸出的雜湊，而非完整的 UTXO 集。',
  roles: [
    {
      label: 'Bitcoin Core 開發者',
      org: 'MIT Digital Currency Initiative',
      since: '2015',
      current: true,
      source: {
        url: DCI,
        quote:
          'has been a Bitcoin Core developer at the DCI since its formation in 2015. During that time, he has contributed to nearly all aspects of the project including the peer-to-peer implementation, validation engine, build-system, release process, deterministic build process',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015',
      kind: 'role',
      event: '在 MIT DCI 成立時加入，擔任 Bitcoin Core 開發者。',
      source: {
        url: DCI,
        quote: 'has been a Bitcoin Core developer at the DCI since its formation in 2015',
        fetched,
      },
    },
    {
      date: '2018-01-11',
      kind: 'event',
      event: '在 bitcoin-dev 公布 Bitcoin Core 新的 macOS 簽章憑證，並以舊金鑰簽署新公鑰作為紀錄。',
      source: {
        url: 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg06601.html',
        quote:
          'I used the old code-signing key/certificate to sign a message containing the pubkey that matches the new key/certificate.',
        fetched,
      },
    },
    {
      date: '2018-05-16',
      kind: 'publication',
      event: '在 bitcoin-dev 提出 UHS：節點只保存未花費輸出的雜湊，而非完整 UTXO 集。',
      source: {
        url: 'https://www.mail-archive.com/bitcoin-dev@lists.linuxfoundation.org/msg07023.html',
        quote: 'Rather than storing all unspent outputs, store their hashes.',
        fetched,
      },
    },
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/theuni' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'Build systems', 'Deterministic builds'],
};
