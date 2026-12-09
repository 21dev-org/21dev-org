import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://www.michael.com';
const ARTICLES = `${SITE}/articles`;

export const figure: Figure = {
  slug: 'michael-saylor',
  name: 'Michael Saylor',
  group: 'business',
  tagline: 'Strategy（前身 MicroStrategy）創辦人暨執行董事長，撰文倡議 Bitcoin Standard。',
  summary:
    'Michael Saylor 是 Strategy 的創辦人暨執行董事長，這家公司在 2025 年由 MicroStrategy 更名為 Strategy。Michael Saylor 在個人網站自述倡議 Bitcoin Standard，並發表〈The Four Ideologies of Bitcoin〉、〈Bitcoin Evolves by Not Changing〉等談比特幣的文章。',
  roles: [
    {
      label: '創辦人暨執行董事長',
      org: 'Strategy（前身 MicroStrategy）',
      current: true,
      source: {
        url: `${SITE}/`,
        quote: 'Michael Saylor is the Founder & Executive Chairman of Strategy (MSTR)',
        fetched,
      },
    },
    {
      label: 'Bitcoin Standard 倡議者',
      asOf: fetched,
      source: {
        url: `${SITE}/`,
        quote: 'He is an advocate for the Bitcoin Standard (hope.com)',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2024-12-13',
      kind: 'publication',
      event: '發表〈A Digital Assets Strategy to Dominate the 21st Century Global Economy〉。',
      source: {
        url: `${ARTICLES}/a-digital-assets-strategy`,
        quote:
          'A Digital Assets Strategy to Dominate the 21st Century Global Economy By Michael Saylor · Dec 13, 2024',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'event',
      event: '公司由 MicroStrategy 更名為 Strategy。',
      source: {
        url: `${SITE}/biography`,
        quote: 'In 2025, the company rebranded from MicroStrategy to Strategy.',
        fetched,
      },
    },
    {
      date: '2026-06-05',
      kind: 'publication',
      event:
        '發表〈The Four Ideologies of Bitcoin〉，把比特幣社群分為 Maximalist、Capitalist、Technologist、Fundamentalist 四種意識形態。',
      source: {
        url: `${ARTICLES}/the-four-ideologies-of-bitcoin`,
        quote:
          'This paper describes four major Bitcoin ideologies: Bitcoin Maximalists Bitcoin Capitalists Bitcoin Technologists Bitcoin Fundamentalists',
        fetched,
      },
    },
    {
      date: '2026-07-05',
      kind: 'publication',
      event: '發表〈Bitcoin Evolves by Not Changing〉。',
      source: {
        url: `${ARTICLES}/bitcoin-evolves-by-not-changing`,
        quote: 'Bitcoin Evolves by Not Changing By Michael Saylor · Jul 5, 2026',
        fetched,
      },
    },
  ],
  works: [{ title: '個人網站文章', url: 'https://www.michael.com/articles', kind: 'site' }],
  links: [
    { label: '個人網站 michael.com', url: 'https://www.michael.com/' },
    { label: 'X（@saylor）', url: 'https://x.com/saylor' },
  ],
  knowsAbout: ['Bitcoin', 'Digital assets policy'],
};
