import type { Figure } from './types';

const fetched = '2026-12-09';
const ABOUT = 'https://niccarter.info/about/';
const PAPERS = 'https://niccarter.info/papers/';

export const figure: Figure = {
  slug: 'nic-carter',
  name: 'Nic Carter',
  group: 'business',
  tagline: 'Castle Island Ventures 普通合夥人，Coin Metrics 共同創辦人。',
  summary:
    'Nic Carter 是創投公司 Castle Island Ventures 的普通合夥人（general partner），也共同主持 On The Brink podcast；曾共同創辦 Coin Metrics，該公司後由 Talos Trading 收購。2021 年與 Ross Stevens 及 NYDIG 合著〈Bitcoin Net Zero〉報告，2023 年與 Shaun Connell 等人合著探討以比特幣礦工作為電網彈性負載的報告。2025 年在 Substack 發表量子運算與比特幣的系列文章。',
  roles: [
    {
      label: '普通合夥人（general partner）',
      org: 'Castle Island Ventures',
      current: true,
      source: { url: ABOUT, quote: 'I am a general partner at Castle Island Ventures', fetched },
    },
    {
      label: '共同創辦人',
      org: 'Coin Metrics',
      asOf: '2026-12-09',
      source: {
        url: ABOUT,
        quote: 'I cofounded Coin Metrics (acquired by Talos Trading )',
        fetched,
      },
    },
    {
      label: 'On The Brink podcast 共同主持人',
      org: 'On The Brink',
      current: true,
      source: { url: ABOUT, quote: 'I co-host the On The Brink podcast', fetched },
    },
  ],
  timeline: [
    {
      date: '2021',
      kind: 'publication',
      event: '與 Ross Stevens 及 NYDIG 合著報告〈Bitcoin Net Zero〉。',
      source: { url: PAPERS, quote: 'Bitcoin Net Zero With Ross Stevens and NYDIG', fetched },
    },
    {
      date: '2023',
      kind: 'publication',
      event:
        '與 Shaun Connell 等人合著〈Leveraging Bitcoin Miners as Flexible Load Resources for Power System Stability and Efficiency〉，探討比特幣挖礦作為電網彈性負載。',
      source: {
        url: PAPERS,
        quote:
          'Leveraging Bitcoin Miners as Flexible Load Resources for Power System Stability and Efficiency With Shaun Connell, Brad Jones, Dennis Porter, and Murray Rudd',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'publication',
      event:
        '在 Substack 發表〈Bitcoin and the Quantum Problem – Part I: Discrete Logs are Hard〉。',
      source: {
        url: 'https://niccarter.info/',
        quote: 'Substack , Bitcoin and the Quantum Problem – Part I: Discrete Logs are Hard (2025)',
        fetched,
      },
    },
  ],
  works: [{ title: '個人網站與文章索引', url: 'https://niccarter.info/', kind: 'site' }],
  links: [
    { label: '個人網站', url: 'https://niccarter.info/' },
    { label: 'X（@nic_carter）', url: 'https://x.com/nic_carter' },
  ],
  knowsAbout: ['Bitcoin', 'Bitcoin mining', 'Venture capital', 'On-chain analytics'],
};
