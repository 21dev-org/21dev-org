import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'alex-bosworth',
  name: 'Alex Bosworth',
  group: 'lightning',
  tagline: 'Lightning Labs 的閃電網路流動性負責人，曾撰文推出 Lightning Loop。',
  summary:
    'Alex Bosworth 是 Lightning Labs 的閃電網路流動性負責人（Head of Lightning Liquidity）。2019 年與 2020 年，Alex Bosworth 先後撰文推出 Lightning Loop 的 Alpha 與 Beta 版：Loop 讓使用者更容易在閃電網路上收款，Beta 公告稱之為閃電網路的出入口（on and off ramp）。Alex Bosworth 的 GitHub 上也有在 LND 上處理餘額的工具 Balance of Satoshis（bos）。',
  roles: [
    {
      label: 'Head of Lightning Liquidity',
      org: 'Lightning Labs',
      current: true,
      source: {
        url: 'https://lightning.engineering/team/',
        quote: 'Alex Bosworth Head of Lightning Liquidity',
        fetched,
      },
    },
    {
      label: 'Balance of Satoshis（bos）儲存庫擁有者',
      org: 'Balance of Satoshis',
      asOf: '2026-12-09',
      source: {
        url: 'https://github.com/alexbosworth/balanceofsatoshis',
        quote:
          'alexbosworth/balanceofsatoshis: Tool for working with the balance of your satoshis on LND',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019-03-20',
      kind: 'publication',
      event:
        '署名發表 Lightning Labs 公告〈Announcing Lightning Loop Alpha: An Easier Way to Receive on Lightning〉。',
      source: {
        url: 'https://lightning.engineering/posts/2019-03-20-loop',
        quote:
          'Announcing Lightning Loop Alpha: An Easier Way to Receive on Lightning Alex Bosworth March 20, 2019',
        fetched,
      },
    },
    {
      date: '2020-02-05',
      kind: 'publication',
      event:
        '署名發表 Lightning Labs 公告〈Announcing Lightning Loop Beta: An On and Off Ramp for the Lightning Network〉。',
      source: {
        url: 'https://lightning.engineering/posts/2020-02-05-loop-beta/',
        quote:
          'Announcing Lightning Loop Beta: An On and Off Ramp for the Lightning Network Alex Bosworth February 5, 2020',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Balance of Satoshis',
      url: 'https://github.com/alexbosworth/balanceofsatoshis',
      kind: 'software',
    },
  ],
  links: [
    { label: 'GitHub（alexbosworth）', url: 'https://github.com/alexbosworth' },
    { label: 'X（@alexbosworth）', url: 'https://x.com/alexbosworth' },
  ],
  knowsAbout: ['Bitcoin', 'Lightning Network', 'LND', 'Lightning Loop', 'Liquidity management'],
};
