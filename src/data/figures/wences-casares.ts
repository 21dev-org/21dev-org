import type { Figure } from './types';

const fetched = '2026-12-09';
const XAPO = 'https://www.xapo.com/en/company/about-us';

export const figure: Figure = {
  slug: 'wences-casares',
  name: 'Wences Casares',
  group: 'business',
  tagline: '比特幣公司 Xapo 的創辦人。',
  summary:
    'Wences Casares 是 Xapo 的創辦人。Xapo Bank 官網的公司沿革記載，Xapo 於 2013 年成立，目的是以比特幣保護人們的畢生積蓄。',
  roles: [
    {
      label: '創辦人',
      org: 'Xapo',
      since: '2013',
      source: {
        url: XAPO,
        quote:
          '2013 An Early Foundation of Trust for Bitcoin Born from founder Wences Casares’ experience with hyperinflation in Argentina, Xapo was founded to protect life savings in Bitcoin.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2013',
      kind: 'role',
      event: '創立 Xapo，以比特幣保護人們的畢生積蓄為目標。',
      source: {
        url: XAPO,
        quote:
          '2013 An Early Foundation of Trust for Bitcoin Born from founder Wences Casares’ experience with hyperinflation in Argentina, Xapo was founded to protect life savings in Bitcoin.',
        fetched,
      },
    },
  ],
  links: [{ label: 'Xapo Bank 公司沿革', url: XAPO, archive: true }],
  knowsAbout: ['Bitcoin', 'Bitcoin custody'],
};
