import type { Figure } from './types';

const fetched = '2026-12-09';
const HOME = 'https://chaum.com/';
const PUBS = 'https://chaum.com/publications/';
const ECASH = 'https://chaum.com/ecash/';

export const figure: Figure = {
  slug: 'david-chaum',
  name: 'David Chaum',
  group: 'pioneer',
  tagline:
    '1982 年發表盲簽章論文〈Blind Signatures for Untraceable Payments〉，DigiCash 與 IACR 的創辦人。',
  summary:
    'David Chaum 在 1981 年發表不可追蹤電子郵件的論文，1982 年發表〈Blind Signatures for Untraceable Payments〉。David Chaum 創辦了 DigiCash，1994 年 DigiCash 宣布透過電腦網路完成第一筆電子現金支付；也創辦了國際密碼學研究協會（IACR），目前領導 xx network。',
  roles: [
    {
      label: '創辦人',
      org: 'DigiCash',
      asOf: '2026-12-09',
      source: {
        url: HOME,
        quote:
          'David is the founder of the International Association for Cryptologic Research, the Cryptography Group at the Center for Mathematics and Computer Science in Amsterdam, and DigiCash.',
        fetched,
      },
    },
    {
      label: '創辦人',
      org: 'International Association for Cryptologic Research（IACR）',
      asOf: '2026-12-09',
      source: {
        url: HOME,
        quote: 'David is the founder of the International Association for Cryptologic Research',
        fetched,
      },
    },
    {
      label: '領導者',
      org: 'xx network',
      current: true,
      source: { url: HOME, quote: 'David is currently leading xx network', fetched },
    },
  ],
  timeline: [
    {
      date: '1981-02',
      kind: 'publication',
      event:
        '在 Communications of the ACM 發表〈Untraceable Electronic Mail, Return Addresses, and Digital Pseudonyms〉。',
      source: {
        url: PUBS,
        quote:
          'Untraceable Electronic Mail, Return Addresses, and Digital Pseudonyms ," D. Chaum, Communications of the ACM , vol. 24 no. 2, February, 1981.',
        fetched,
      },
    },
    {
      date: '1982-06',
      kind: 'publication',
      event:
        '完成 UC Berkeley 資訊科學博士論文〈Computer Systems Established, Maintained and Trusted by Mutually Suspicious Groups〉。',
      source: {
        url: PUBS,
        quote:
          'Computer Systems Established, Maintained and Trusted by Mutually Suspicious Groups ," D. Chaum, Dissertation, Computer Science, UC Berkeley, June 1982.',
        fetched,
      },
    },
    {
      date: '1982',
      kind: 'publication',
      event: '發表〈Blind Signatures for Untraceable Payments〉。',
      source: {
        url: ECASH,
        quote: '1982 David Chaum Publishes "Blind Signatures for Untraceable Payments"',
        fetched,
      },
    },
    {
      date: '1985-10',
      kind: 'publication',
      event:
        '在 Communications of the ACM 發表〈Security Without Identification: Transaction Systems to Make Big Brother Obsolete〉。',
      source: {
        url: PUBS,
        quote:
          'Security Without Identification: Transaction Systems to Make Big Brother Obsolete ," D. Chaum, (invited) Communications of the ACM , vol. 28 no. 10, October 1985',
        fetched,
      },
    },
    {
      date: '1991',
      kind: 'publication',
      event: '與 E. van Heyst 在 EUROCRYPT ’91 發表〈Group Signatures〉。',
      source: {
        url: PUBS,
        quote: 'Group Signatures ," D. Chaum & E van Heyst, Advances in Cryptology EUROCRYPT \'91',
        fetched,
      },
    },
    {
      date: '1994-05-27',
      kind: 'event',
      event:
        'DigiCash 發布〈World’s first electronic cash payment over computer networks〉，宣布透過電腦網路完成第一筆電子現金支付。',
      source: {
        url: ECASH,
        quote: 'World’s first electronic cash payment over computer networks DigiCash - 05/27/1994',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Blind Signatures for Untraceable Payments', url: ECASH, kind: 'paper', year: '1982' },
    { title: 'chaum.com 論文列表', url: PUBS, kind: 'site' },
  ],
  links: [{ label: '個人網站 chaum.com', url: 'https://chaum.com/' }],
  knowsAbout: ['Cryptography', 'Blind signatures', 'Ecash', 'DigiCash', 'Mix networks'],
};
