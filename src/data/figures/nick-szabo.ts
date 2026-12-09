import type { Figure } from './types';

const fetched = '2026-12-09';
const NI = 'https://nakamotoinstitute.org/library';
const BLOG = 'https://unenumerated.blogspot.com';

export const figure: Figure = {
  slug: 'nick-szabo',
  name: 'Nick Szabo',
  group: 'pioneer',
  tagline:
    '1990 年代撰寫 smart contracts 系列文章，並在〈Bit Gold〉提出以工作量證明產生位元的 bit gold 構想。',
  summary:
    'Nick Szabo 在 1990 年代撰寫〈Smart Contracts: Building Blocks for Digital Markets〉與〈The Idea of Smart Contracts〉等文章，討論把合約嵌入以數位方式控制的財產中。2005 年的〈Bit Gold〉一文提出以工作量證明函數產生位元字串的 bit gold 構想；2011 年在個人部落格 Unenumerated 發表〈Bitcoin, what took ye so long?〉。',
  roles: [
    {
      label: 'bit gold 構想提出者',
      org: 'Bit gold',
      asOf: '2005-12-29',
      source: {
        url: `${NI}/bit-gold/`,
        quote:
          'My proposal for bit gold is based on computing a string of bits from a string of challenge bits, using functions called variously “client puzzle function,” “proof of work function,” or “secure benchmark function.”',
        fetched,
      },
    },
    {
      label: '部落格 Unenumerated 作者',
      org: 'Unenumerated',
      asOf: '2011-05-28',
      source: {
        url: `${BLOG}/2011/05/bitcoin-what-took-ye-so-long.html`,
        quote: 'Posted by Nick Szabo',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '1996',
      kind: 'publication',
      event: '發表〈Smart Contracts: Building Blocks for Digital Markets〉。',
      source: {
        url: 'https://nakamotoinstitute.org/authors/nick-szabo/',
        quote: 'Smart Contracts: Building Blocks for Digital Markets Nick Szabo • 1996',
        fetched,
      },
    },
    {
      date: '1997',
      kind: 'publication',
      event: '發表〈The Idea of Smart Contracts〉，提出把合約嵌入以數位方式控制的各種財產中。',
      source: {
        url: `${NI}/the-idea-of-smart-contracts/`,
        quote:
          'Smart contracts go beyond the vending machine in proposing to embed contracts in all sorts of property that is valuable and controlled by digital means.',
        fetched,
      },
    },
    {
      date: '2005-12-29',
      kind: 'publication',
      event: '發表〈Bit Gold〉一文。',
      source: {
        url: `${NI}/bit-gold/`,
        quote: 'Bit Gold Nick Szabo December 29, 2005',
        fetched,
      },
    },
    {
      date: '2011-05-28',
      kind: 'publication',
      event: '在部落格發表〈Bitcoin, what took ye so long?〉。',
      source: {
        url: `${BLOG}/2011/05/bitcoin-what-took-ye-so-long.html`,
        quote: 'Saturday, May 28, 2011 Bitcoin, what took ye so long?',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Bit Gold', url: `${NI}/bit-gold/`, kind: 'article', year: '2005' },
    {
      title: 'The Idea of Smart Contracts',
      url: `${NI}/the-idea-of-smart-contracts/`,
      kind: 'article',
      year: '1997',
    },
    { title: 'Unenumerated（部落格）', url: `${BLOG}/`, kind: 'site' },
  ],
  links: [
    { label: '部落格 Unenumerated', url: `${BLOG}/` },
    {
      label: 'Satoshi Nakamoto Institute 文獻庫',
      url: 'https://nakamotoinstitute.org/authors/nick-szabo/',
      archive: true,
    },
  ],
  knowsAbout: ['Bitcoin', 'Smart contracts', 'Bit gold', 'Cryptography', 'Monetary history'],
};
