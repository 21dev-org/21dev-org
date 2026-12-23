export const siteConfig = {
  name: '21dev.org',
  title: '21dev.org | 比特幣技術教育平台',
  description:
    '以繁體中文寫成的比特幣技術教育網站：互動圖解、BIP 解說、Bitcoin Core、閃電網路與 Nostr 技術文件，每個說法附原始出處。',
  url: 'https://21dev.org',
  locale: 'zh-Hant',
  author: '21dev.org Community',

  // Social links
  social: {
    github: 'https://github.com/21dev-org',
    twitter: 'https://x.com/21dev_org',
    signal:
      'https://signal.group/#CjQKIKEW5NtKmgLKX9JOei4GOaTCl1enEIOpFC1R6vjm5_RCEhD3TXZew1_1HSLkD9sh8r5K',
  },

  /**
   * Owner-supplied values. Each stays empty until the site owner provides it;
   * empty means the matching byline / signup / profile link is not rendered.
   */
  owner: {
    /** Named editor shown on /about/ and in article JSON-LD, e.g. { name, url } */
    editor: null as null | { name: string; url?: string },
    /** Newsletter signup page (e.g. a Buttondown form URL) */
    newsletterUrl: '',
    /** Nostr profile, e.g. 'npub1…'; shown in the follow box */
    nostrNpub: '',
  },

  // Default Open Graph image (PNG for social media compatibility)
  ogImage: '/og-image.png',

  // Navigation
  navLinks: [
    { label: '學習', href: '/learn/' },
    { label: '書籍', href: '/books/' },
    { label: '技術', href: '/tech/' },
    { label: 'BIPs', href: '/bips/' },
  ],

  secondaryLinks: [
    { label: '關於', href: '/about/' },
    { label: '貢獻', href: '/contribute/' },
  ],
};

export const priorityTech = [
  {
    id: 'bitcoin-core',
    name: 'Bitcoin Core',
    description: '比特幣核心協定與開發',
    icon: 'bitcoin',
    color: 'bitcoin',
  },
  {
    id: 'lightning',
    name: 'Lightning Network',
    description: 'Layer 2 擴展方案',
    icon: 'lightning',
    color: 'yellow',
  },
  {
    id: 'nostr',
    name: 'Nostr',
    description: '去中心化社交協定',
    icon: 'nostr',
    color: 'purple',
  },
];

/**
 * Display width of a string as search results truncate it: CJK and full-width
 * characters count 2, everything else 1. Google cuts titles near 600 px, about
 * 60 of these units.
 */
export function titleWeight(s: string): number {
  let n = 0;
  for (const c of s) n += /[\u2E80-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]/.test(c) ? 2 : 1;
  return n;
}

export const TITLE_BUDGET = 60;

/**
 * The <title> for a page: `title | 21dev.org`, unless the suffix alone would push
 * it past the budget, in which case the page title stands alone (og:site_name
 * still names the site). The home page always keeps the brand.
 */
export function pageTitle(title: string, pathname = ''): string {
  if (title === siteConfig.title || title.includes(siteConfig.name)) return title;
  const full = `${title} | ${siteConfig.name}`;
  if (pathname === '/' || titleWeight(full) <= TITLE_BUDGET) return full;
  return title;
}
