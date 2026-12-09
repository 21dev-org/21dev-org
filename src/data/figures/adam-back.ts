import type { Figure } from './types';

const fetched = '2026-12-09';
const BS = 'https://blockstream.com/about';
const WP = 'https://nakamotoinstitute.org/library/bitcoin/';

export const figure: Figure = {
  slug: 'adam-back',
  name: 'Adam Back',
  group: 'pioneer',
  tagline: 'Hashcash 發明者，Blockstream 共同創辦人兼 CEO。',
  summary:
    'Adam Back 發明了比特幣採用的工作量證明演算法 Hashcash；2002 年的〈Hashcash - a denial of service counter-measure〉被比特幣白皮書列為參考文獻，白皮書也寫到比特幣的工作量證明「similar to Adam Back’s Hashcash」。2014 年 Adam Back 與 Erik Svenson、Pieter Wuille 等人共同創立 Blockstream，並擔任共同創辦人兼 CEO。',
  roles: [
    {
      label: '共同創辦人兼 CEO',
      org: 'Blockstream',
      current: true,
      source: {
        url: BS,
        quote: 'Co-founder and CEO of Blockstream, Dr. Adam Back invented Hashcash',
        fetched,
      },
    },
    {
      label: 'Hashcash 發明者',
      org: 'Hashcash',
      asOf: '2026-12-09',
      source: {
        url: BS,
        quote: 'Dr. Adam Back invented Hashcash, the proof-of-work algorithm used by bitcoin',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2002',
      kind: 'publication',
      event:
        '〈Hashcash - a denial of service counter-measure〉（2002）被比特幣白皮書列為參考文獻。',
      source: {
        url: WP,
        quote:
          'A. Back, "Hashcash - a denial of service counter-measure," http://www.hashcash.org/papers/hashcash.pdf , 2002.',
        fetched,
      },
    },
    {
      date: '2008-10-31',
      kind: 'event',
      event:
        '比特幣白皮書在工作量證明一節寫到，比特幣使用類似 Adam Back 的 Hashcash 的工作量證明系統。',
      source: {
        url: WP,
        quote: 'we will need to use a proof-of-work system similar to Adam Back’s Hashcash',
        fetched,
      },
    },
    {
      date: '2014',
      kind: 'role',
      event: '與 Erik Svenson、Pieter Wuille 等人共同創立 Blockstream。',
      source: {
        url: BS,
        quote: '2014 Founded by Adam Back, Erik Svenson, Pieter Wuille, and others.',
        fetched,
      },
    },
  ],
  links: [
    { label: 'GitHub（adam3us）', url: 'https://github.com/adam3us' },
    { label: 'X（@adam3us）', url: 'https://x.com/adam3us' },
  ],
  knowsAbout: ['Bitcoin', 'Hashcash', 'Proof of work', 'Cryptography', 'Blockstream'],
};
