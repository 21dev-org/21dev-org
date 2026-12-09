import type { Figure } from './types';

const fetched = '2026-12-09';
const R0210 = 'https://bitcoincore.org/en/releases/0.21.0/';
const R220 = 'https://bitcoincore.org/en/releases/22.0/';

export const figure: Figure = {
  slug: 'vasil-dimov',
  name: 'Vasil Dimov',
  group: 'core',
  tagline:
    '曾為 Bitcoin Core 貢獻修改，完成 BIP 155（addrv2）實作並升級到 Tor v3，也加入 I2P 支援。',
  summary:
    'Vasil Dimov（GitHub：vasild）曾為 Bitcoin Core 貢獻修改。Bitcoin Core 0.21.0 收錄了其讓 CNetAddr 支援 ADDRv2 序列化，以及完成 BIP 155 實作並升級到 Tor v3 的修改；Bitcoin Core 22.0 收錄了其透過 I2P SAM 加入 I2P 支援的修改。',
  roles: [
    {
      label: '貢獻者',
      org: 'Bitcoin Core',
      asOf: '2021-09-13',
      source: {
        url: R220,
        quote: '#20685 Add I2P support using I2P SAM (vasild)',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021-01-14',
      kind: 'work',
      event:
        'Bitcoin Core 0.21.0 發布，收錄其讓 CNetAddr 支援以 ADDRv2 格式序列化的修改（#19845）。',
      source: {
        url: R0210,
        quote: '#19845 CNetAddr: add support to (un)serialize as ADDRv2 (vasild)',
        fetched,
      },
    },
    {
      date: '2021-01-14',
      kind: 'work',
      event: 'Bitcoin Core 0.21.0 發布，收錄其完成 BIP 155 實作並升級到 Tor v3 的修改（#19954）。',
      source: {
        url: R0210,
        quote: '#19954 Complete the BIP155 implementation and upgrade to TORv3 (vasild)',
        fetched,
      },
    },
    {
      date: '2021-09-13',
      kind: 'work',
      event: 'Bitcoin Core 22.0 發布，收錄其透過 I2P SAM 加入 I2P 支援的修改（#20685）。',
      source: {
        url: R220,
        quote: '#20685 Add I2P support using I2P SAM (vasild)',
        fetched,
      },
    },
  ],
  links: [{ label: 'GitHub（vasild）', url: 'https://github.com/vasild' }],
  knowsAbout: ['Bitcoin', 'Bitcoin Core', 'P2P network', 'I2P', 'Tor', 'BIP 155'],
};
