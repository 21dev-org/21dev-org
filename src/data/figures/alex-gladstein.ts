import type { Figure } from './types';

const fetched = '2026-12-09';
const SITE = 'https://www.alexgladstein.com/';

export const figure: Figure = {
  slug: 'alex-gladstein',
  name: 'Alex Gladstein',
  group: 'education',
  tagline: '人權基金會策略長，著有《Check Your Financial Privilege》。',
  summary:
    'Alex Gladstein 是人權基金會（Human Rights Foundation，HRF）的策略長（Chief Strategy Officer）。2022 年出版《Check Your Financial Privilege》，談威權體制下金錢、人權與金融壓迫的交集。Alex Gladstein 也撰寫比特幣文章，例如 2021 年刊於 Bitcoin Magazine 的〈Bitcoin is a Trojan Horse for Freedom〉，以及 2025 年刊於 Journal of Democracy 的〈Why Bitcoin Is Freedom Money〉。',
  roles: [
    {
      label: 'Chief Strategy Officer',
      org: 'Human Rights Foundation',
      current: true,
      source: {
        url: 'https://hrf.org/about/team/',
        quote: 'Alex Gladstein Chief Strategy Officer',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2021',
      kind: 'publication',
      event: '在 Bitcoin Magazine 發表〈Bitcoin is a Trojan Horse for Freedom〉。',
      source: {
        url: SITE,
        quote: 'Bitcoin is a Trojan Horse for Freedom Bitcoin Magazine · 2021',
        fetched,
      },
    },
    {
      date: '2022-03-14',
      kind: 'publication',
      event:
        'HRF 宣布 Alex Gladstein 出版新書《Check Your Financial Privilege》，談威權體制下金錢、人權與金融壓迫的交集。',
      source: {
        url: 'https://hrf.org/hrfs-alex-gladstein-publishes-new-book/',
        quote:
          'HRF Chief Strategy Officer Alex Gladstein has published a new book called “Check Your Financial Privilege,” detailing the intersection of money, human rights, and financial repression inside authoritarian regimes around the world.',
        fetched,
      },
    },
    {
      date: '2025',
      kind: 'publication',
      event: '在 Journal of Democracy 發表〈Why Bitcoin Is Freedom Money〉。',
      source: {
        url: SITE,
        quote: 'Why Bitcoin Is Freedom Money Journal of Democracy · 2025',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Check Your Financial Privilege',
      url: 'https://hrf.org/hrfs-alex-gladstein-publishes-new-book/',
      kind: 'book',
      year: '2022',
    },
  ],
  links: [{ label: '個人網站', url: SITE }],
  knowsAbout: ['Bitcoin', 'Human rights', 'Financial freedom', 'Authoritarianism'],
};
