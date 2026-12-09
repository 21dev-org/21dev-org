import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'alex-bosworth',
  name: 'Alex Bosworth',
  group: 'lightning',
  tagline:
    'Lightning Labs 的 Head of Lightning Liquidity，署名發表 Lightning Loop 的 Alpha 與 Beta 公告。',
  summary:
    'Alex Bosworth 在 Lightning Labs 擔任 Head of Lightning Liquidity。Lightning Loop 的 Alpha（2019）與 Beta（2020）公告由 Alex Bosworth 署名；Beta 公告把 Loop 稱為閃電網路的 on and off ramp。2026 年時 Alex Bosworth 的 GitHub 帳號下有 LND 工具 Balance of Satoshis（bos）的儲存庫。',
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
