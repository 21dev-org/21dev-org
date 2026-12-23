import { describe, expect, it } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  absoluteUrl,
  generateBreadcrumbSchema,
  generateOrganizationSchema,
  generateTechArticleSchema,
  generateWebPageSchema,
  generateWebSiteSchema,
  ORGANIZATION_ID,
  ORGANIZATION_LOGO,
  WEBSITE_ID,
} from '../src/utils/schema';
import { pageTitle, siteConfig, titleWeight, TITLE_BUDGET } from '../src/data/site';
import { distFileFor, filterIndexable, sitemapExclusion } from '../scripts/generate-sitemaps.mjs';

describe('absoluteUrl', () => {
  it('gives page paths the trailing slash the site serves', () => {
    expect(absoluteUrl('/')).toBe('https://21dev.org/');
    expect(absoluteUrl('')).toBe('https://21dev.org/');
    expect(absoluteUrl('/bips/bip-0340')).toBe('https://21dev.org/bips/bip-0340/');
    expect(absoluteUrl('/learn/basics/')).toBe('https://21dev.org/learn/basics/');
  });
  it('leaves files, queries, fragments and absolute URLs alone', () => {
    expect(absoluteUrl('/og-image.png')).toBe('https://21dev.org/og-image.png');
    expect(absoluteUrl('/search/?q=utxo')).toBe('https://21dev.org/search/?q=utxo');
    expect(absoluteUrl('/bips/#list')).toBe('https://21dev.org/bips/#list');
    expect(absoluteUrl('https://example.com/x')).toBe('https://example.com/x');
  });
  it('is what the generators emit', () => {
    expect(generateWebPageSchema({ title: 't', description: 'd', url: '' }).url).toBe(
      'https://21dev.org/'
    );
    const crumbs = generateBreadcrumbSchema([{ name: '技術', url: '/tech' }, { name: '頁' }]);
    expect(crumbs.itemListElement[0].item).toBe('https://21dev.org/tech/');
    expect(crumbs.itemListElement[1]).not.toHaveProperty('item');
  });
});

describe('WebSite / Organization JSON-LD', () => {
  it('SearchAction targets /search/?q= (the search page reads q, no 308 hop)', () => {
    const ws = generateWebSiteSchema();
    expect(ws['@id']).toBe(WEBSITE_ID);
    expect(ws.url).toBe('https://21dev.org/');
    expect(ws.potentialAction.target.urlTemplate).toBe(
      'https://21dev.org/search/?q={search_term_string}'
    );
    expect(ws.potentialAction['query-input']).toBe('required name=search_term_string');
    expect(ws.publisher['@id']).toBe(ORGANIZATION_ID);
  });
  it('Organization has a raster logo that exists in public/', () => {
    const org = generateOrganizationSchema();
    expect(org['@id']).toBe(ORGANIZATION_ID);
    expect(org.logo).toEqual(ORGANIZATION_LOGO);
    expect(org.logo.url).toMatch(/\.png$/);
    const file = join(process.cwd(), 'public', new URL(org.logo.url).pathname);
    expect(existsSync(file)).toBe(true);
  });
  it('TechArticle publisher is the same Organization, with logo', () => {
    const a = generateTechArticleSchema({ title: 't', description: 'd', url: '/x/' });
    expect(a.publisher['@id']).toBe(ORGANIZATION_ID);
    expect(a.publisher.logo.url).toBe(ORGANIZATION_LOGO.url);
  });
  it('round-trips through JSON', () => {
    for (const s of [generateWebSiteSchema(), generateOrganizationSchema()])
      expect(JSON.parse(JSON.stringify(s))).toEqual(s);
  });
});

describe('pageTitle', () => {
  it('weights CJK and full-width characters double', () => {
    expect(titleWeight('abc')).toBe(3);
    expect(titleWeight('比特幣')).toBe(6);
    expect(titleWeight('（UTXO）')).toBe(8);
  });
  it('adds the brand suffix while it fits', () => {
    expect(pageTitle('UTXO 是什麼？', '/glossary/utxo/')).toBe('UTXO 是什麼？ | 21dev.org');
  });
  it('drops the suffix when it alone would overflow the budget', () => {
    const t = 'ECDSA 是什麼？（Elliptic Curve Digital Signature Algorithm）';
    expect(titleWeight(`${t} | 21dev.org`)).toBeGreaterThan(TITLE_BUDGET);
    expect(pageTitle(t, '/glossary/ecdsa/')).toBe(t);
  });
  it('keeps the brand on the home page and never doubles it', () => {
    const t = '比特幣技術教育：互動圖解、BIP、閃電網路與 Nostr 中文解說';
    expect(pageTitle(t, '/')).toBe(`${t} | 21dev.org`);
    expect(pageTitle('關於 21dev.org', '/about/')).toBe('關於 21dev.org');
    expect(pageTitle(siteConfig.title, '/')).toBe(siteConfig.title);
  });
});

describe('sitemap filter', () => {
  const redirect =
    '<!doctype html><title>Redirecting to: https://21dev.org/b/</title><meta http-equiv="refresh" content="0;url=https://21dev.org/b/"><meta name="robots" content="noindex"><link rel="canonical" href="https://21dev.org/b/">';
  const page = (robots = '') =>
    `<!doctype html><html lang="zh-Hant"><head><title>x</title>${robots}</head><body><a href="/">x</a></body></html>`;

  it('classifies redirect stubs, noindex pages and normal pages', () => {
    expect(sitemapExclusion(redirect)).toBe('redirect');
    expect(sitemapExclusion(page('<meta name="robots" content="noindex, follow">'))).toBe(
      'noindex'
    );
    expect(
      sitemapExclusion(
        page('<meta name="robots" content="index, follow, max-image-preview:large">')
      )
    ).toBe(null);
    expect(sitemapExclusion(page())).toBe(null);
    // "noindex" in body text is not a robots directive
    expect(sitemapExclusion(page() + '<p>name="robots" content="noindex"</p>')).toBe(null);
  });

  it('drops redirect, noindex and missing pages from a built dist', () => {
    const dir = mkdtempSync(join(tmpdir(), 'seo-sitemap-'));
    try {
      const put = (p: string, html: string) => {
        mkdirSync(join(dir, p), { recursive: true });
        writeFileSync(join(dir, p, 'index.html'), html);
      };
      put('a', page());
      put('old', redirect);
      put('hidden', page('<meta name="robots" content="noindex">'));
      writeFileSync(join(dir, 'index.html'), page());
      const loc = (p: string) => ({ loc: `https://21dev.org${p}`, lastmod: '2026-01-01' });
      expect(distFileFor('https://21dev.org/a/', dir)).toBe(join(dir, 'a', 'index.html'));
      const { kept, dropped } = filterIndexable(
        ['/', '/a/', '/old/', '/hidden/', '/gone/'].map(loc),
        dir
      );
      expect(kept.map((u: { loc: string }) => new URL(u.loc).pathname)).toEqual(['/', '/a/']);
      expect(dropped.map((d: { reason: string }) => d.reason)).toEqual([
        'redirect',
        'noindex',
        'missing',
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
