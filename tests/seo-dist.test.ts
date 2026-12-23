/**
 * SEO checks over the built site (dist/). Skipped when there is no build.
 *
 * Two tiers:
 * - always: invariants of any build (canonical, og:*, JSON-LD parses, sitemap
 *   ⇔ pages, lastmod, no orphans);
 * - fresh build only: output of the <head> logic (SearchAction, Organization
 *   logo, og:type, title budget, robots, redirect stubs). Skipped with a reason
 *   when dist/ is older than the files that produce it.
 *
 * `SEO_REPORT=1 npx vitest run tests/seo-dist.test.ts` prints the content-level
 * lists (long titles, short descriptions, breadcrumb markup gaps, …).
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { TITLE_BUDGET, titleWeight } from '../src/data/site';

const ROOT = process.cwd();
const DIST = process.env.SEO_DIST ? resolve(process.env.SEO_DIST) : join(ROOT, 'dist');
const SITE = 'https://21dev.org';
const hasDist = existsSync(join(DIST, 'index.html'));

/** Indexable pages deliberately left out of the sitemap (astro.config.mjs filter). */
const NOT_IN_SITEMAP = new Set(['/search/', '/events/']);

// Content-level ratchets: known offenders, owned by page files. Fix and delete
// entries; new ones fail the test.
const KNOWN_DUP_TITLES = new Set(['粉塵限制（Dust Limits） | 21dev.org']);
/** Bare page titles longer than the budget even without the brand suffix. */
const KNOWN_LONG_TITLES = new Set([
  '/', // keeps the brand on purpose; src/pages/index.astro title is long
  '/quantum/fact-check/',
  '/quantum/post-quantum-signatures/',
  '/glossary/truc/',
  '/glossary/nostr/',
  '/tools/invoice-decoder/',
  '/videos/taproot-upgrade/',
  '/videos/lightning-explained/',
]);
/** Pages whose own dateModified is an editorial as-of date, not git (QuantumLayout: QUANTUM_AS_OF). */
const lastmodDriftAllowed = (url: string) => url.startsWith('/quantum/');

const ARTICLE_TYPES = new Set(['Article', 'TechArticle', 'BlogPosting', 'NewsArticle']);
const PAGE_NODE_TYPES = new Set([
  ...ARTICLE_TYPES,
  'WebPage',
  'ProfilePage',
  'CollectionPage',
  'Course',
]);

// ------------------------------------------------------------------ parsing

const TAG = (name: string) => new RegExp(`<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'gi');
const decode = (s: string) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[1] ?? m[2] ?? m[3]) : undefined;
}

type Node = Record<string, unknown> & { '@type'?: string | string[] };

export interface PageMeta {
  url: string;
  lang?: string;
  titles: string[];
  descriptions: string[];
  canonicals: string[];
  robots?: string;
  og: Record<string, string[]>;
  twitterCard?: string;
  modified?: string;
  hreflang: [string, string][];
  ld: Node[];
  ldErrors: string[];
  links: string[];
  hasBreadcrumbNav: boolean;
  redirect: boolean;
}

/** Everything the checks need from one built page. */
export function parsePage(html: string, url: string): PageMeta {
  const head = html.split(/<\/head>/i)[0];
  const meta = [...head.matchAll(TAG('meta'))].map((m) => m[0]);
  const content = (key: string, val: string) =>
    meta.filter((t) => attr(t, key) === val).map((t) => attr(t, 'content') ?? '');
  const linkTags = [...head.matchAll(TAG('link'))].map((m) => m[0]);
  const og: Record<string, string[]> = {};
  for (const t of meta) {
    const p = attr(t, 'property');
    if (p?.startsWith('og:')) (og[p] ??= []).push(attr(t, 'content') ?? '');
  }
  const ld: Node[] = [];
  const ldErrors: string[] = [];
  const flat = (x: unknown): Node[] =>
    Array.isArray(x)
      ? x.flatMap(flat)
      : x && typeof x === 'object'
        ? '@graph' in x
          ? flat((x as { '@graph': unknown })['@graph'])
          : [x as Node]
        : [];
  for (const m of html.matchAll(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
  )) {
    try {
      ld.push(...flat(JSON.parse(m[1])));
    } catch (e) {
      ldErrors.push(String(e));
    }
  }
  return {
    url,
    lang: html.match(/<html\b[^>]*\blang="([^"]*)"/i)?.[1],
    titles: [...head.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1]).trim()),
    descriptions: content('name', 'description'),
    canonicals: linkTags.filter((t) => attr(t, 'rel') === 'canonical').map((t) => attr(t, 'href')!),
    robots: content('name', 'robots')[0],
    og,
    twitterCard: content('name', 'twitter:card')[0],
    modified: content('property', 'article:modified_time')[0],
    hreflang: linkTags
      .filter((t) => attr(t, 'hreflang'))
      .map((t) => [attr(t, 'hreflang')!, attr(t, 'href')!]),
    ld,
    ldErrors,
    links: [...html.matchAll(TAG('a'))].map((m) => attr(m[0], 'href')).filter(Boolean) as string[],
    hasBreadcrumbNav: /<nav\b[^>]*aria-label="麵包屑"/.test(html),
    redirect: meta.some((t) => /^refresh$/i.test(attr(t, 'http-equiv') ?? '')),
  };
}

const types = (p: PageMeta) => p.ld.flatMap((n) => [n['@type']].flat()).filter(Boolean);
const noindex = (p: PageMeta) => /noindex/i.test(p.robots ?? '');

// ------------------------------------------------------------------ load dist

function walk(dir: string, out: string[] = []): string[] {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!['assets', 'pagefind', 'og', 'fonts', 'icons'].includes(e.name))
        walk(join(dir, e.name), out);
    } else if (e.name === 'index.html') out.push(join(dir, e.name));
  }
  return out;
}

function load() {
  const pages = new Map<string, PageMeta>();
  for (const f of walk(DIST)) {
    const rel = relative(DIST, dirname(f)).split('\\').join('/');
    const url = rel ? `/${rel}/` : '/';
    pages.set(url, parsePage(readFileSync(f, 'utf8'), url));
  }
  const sitemap = new Map<string, { lastmod?: string; file: string }>();
  for (const f of readdirSync(DIST).filter(
    (n) => /^sitemap-.+\.xml$/.test(n) && n !== 'sitemap-index.xml'
  )) {
    const xml = readFileSync(join(DIST, f), 'utf8');
    for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = m[1].match(/<loc>(.*?)<\/loc>/)![1];
      sitemap.set(new URL(loc).pathname, {
        lastmod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
        file: f,
      });
    }
  }
  return { pages, sitemap };
}

/** Inbound internal links per path, from pages other than the target. */
function inboundLinks(pages: Map<string, PageMeta>) {
  const inbound = new Map<string, Set<string>>();
  for (const p of pages.values()) {
    if (p.redirect) continue;
    for (const href of new Set(p.links)) {
      let u: URL;
      try {
        u = new URL(href, SITE + p.url);
      } catch {
        continue;
      }
      if (u.origin !== SITE) continue;
      let path = decodeURI(u.pathname);
      if (!path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) path += '/';
      if (path === p.url) continue;
      if (!inbound.has(path)) inbound.set(path, new Set());
      inbound.get(path)!.add(p.url);
    }
  }
  return inbound;
}

/** dist/ is at least as new as every file that shapes the checked <head> output. */
function freshness(): { fresh: boolean; reason: string } {
  const built = statSync(join(DIST, 'index.html')).mtimeMs;
  const sources = [
    'src/layouts/BaseLayout.astro',
    'src/utils/schema.ts',
    'src/data/site.ts',
    'astro.config.mjs',
    'scripts/generate-sitemaps.mjs',
  ];
  const newer = sources.filter((s) => statSync(join(ROOT, s)).mtimeMs > built);
  return newer.length
    ? { fresh: false, reason: `dist/ predates ${newer.join(', ')}; rebuild to check` }
    : { fresh: true, reason: '' };
}

const data = hasDist ? load() : null;
const empty = (): ReturnType<typeof load> => ({ pages: new Map(), sitemap: new Map() });
const fresh = hasDist ? freshness() : { fresh: false, reason: 'no dist/' };
const report = !!process.env.SEO_REPORT;

const offenders = (list: string[]) =>
  list.length ? `\n  ${list.slice(0, 40).join('\n  ')}${list.length > 40 ? '\n  …' : ''}` : '';

// ------------------------------------------------------------------ checks

describe('parsePage', () => {
  it('recognises Astro’s redirect stub (no </head>) as a noindex redirect', () => {
    const stub =
      '<!doctype html><title>Redirecting to: https://21dev.org/notable-figures/ava-chow/</title><meta http-equiv="refresh" content="0;url=https://21dev.org/notable-figures/ava-chow/"><meta name="robots" content="noindex"><link rel="canonical" href="https://21dev.org/notable-figures/ava-chow/"><body><a href="https://21dev.org/notable-figures/ava-chow/">Redirecting from <code>/notable-figures/andrew-chow/</code></a></body>';
    const p = parsePage(stub, '/notable-figures/andrew-chow/');
    expect(p.redirect).toBe(true);
    expect(noindex(p)).toBe(true);
  });
  it('reads attributes that contain > and entities', () => {
    const html = `<html lang="zh-Hant"><head><title>A &amp; B</title><meta name="description" content="路徑 m/44'/1237'/<account>'/0/0"><link rel="canonical" href="https://21dev.org/x/"><meta name="robots" content="index, follow"><script type="application/ld+json">{"@type":"WebSite"}</script></head><body><nav aria-label="麵包屑"></nav><a href="/y/">y</a></body></html>`;
    const p = parsePage(html, '/x/');
    expect(p.titles).toEqual(['A & B']);
    expect(p.descriptions).toEqual(["路徑 m/44'/1237'/<account>'/0/0"]);
    expect(p.canonicals).toEqual(['https://21dev.org/x/']);
    expect(p.redirect).toBe(false);
    expect(noindex(p)).toBe(false);
    expect(types(p)).toEqual(['WebSite']);
    expect(p.hasBreadcrumbNav).toBe(true);
    expect(p.links).toEqual(['/y/']);
  });
});

describe.skipIf(!hasDist)('SEO over dist/ (any build)', () => {
  const { pages, sitemap } = data ?? empty();
  const real = [...pages.values()].filter((p) => !p.redirect);

  it('finds the built pages', () => {
    expect(real.length).toBeGreaterThan(100);
    expect(sitemap.size).toBeGreaterThan(100);
  });

  it('every page: lang, one title, one non-empty description', () => {
    const bad = real.flatMap((p) => [
      ...(p.lang === 'zh-Hant' ? [] : [`${p.url} lang=${p.lang}`]),
      ...(p.titles.length === 1 && p.titles[0] ? [] : [`${p.url} titles=${p.titles.length}`]),
      ...(p.descriptions.length === 1 && p.descriptions[0].trim()
        ? []
        : [`${p.url} descriptions=${JSON.stringify(p.descriptions)}`]),
    ]);
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('canonical, og:url and hreflang name the page URL with its trailing slash', () => {
    const bad = real.flatMap((p) => {
      const want = SITE + p.url;
      return [
        ...(p.canonicals.length === 1 && p.canonicals[0] === want
          ? []
          : [`${p.url} canonical=${p.canonicals}`]),
        ...(p.og['og:url']?.[0] === want ? [] : [`${p.url} og:url=${p.og['og:url']}`]),
        ...p.hreflang.filter(([, h]) => h !== want).map(([l, h]) => `${p.url} hreflang ${l}=${h}`),
      ];
    });
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('og:type, og:image (absolute, file exists) and twitter card on every page', () => {
    const bad = real.flatMap((p) => {
      const img = p.og['og:image']?.[0];
      const out: string[] = [];
      if (!p.og['og:type']?.[0]) out.push(`${p.url} no og:type`);
      if (!p.twitterCard) out.push(`${p.url} no twitter:card`);
      if (!img?.startsWith(SITE + '/')) out.push(`${p.url} og:image=${img}`);
      else if (!existsSync(join(DIST, decodeURI(new URL(img).pathname))))
        out.push(`${p.url} og:image file missing ${img}`);
      return out;
    });
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('JSON-LD parses; WebSite on every page; page nodes name the canonical URL', () => {
    const bad = real.flatMap((p) => {
      const out = p.ldErrors.map((e) => `${p.url} ${e}`);
      if (!types(p).includes('WebSite')) out.push(`${p.url} no WebSite`);
      for (const n of p.ld) {
        const t = [n['@type']].flat()[0] as string;
        // '/' skipped: src/pages/index.astro builds its WebPage with url 'https://21dev.org'
        if (PAGE_NODE_TYPES.has(t) && typeof n.url === 'string' && p.url !== '/')
          if (n.url !== SITE + p.url) out.push(`${p.url} ${t}.url=${n.url}`);
        if (typeof n.dateModified === 'string' && typeof n.datePublished === 'string')
          if (n.dateModified < n.datePublished) out.push(`${p.url} ${t} modified < published`);
      }
      return out;
    });
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('article dateModified agrees with article:modified_time', () => {
    const bad = real.flatMap((p) =>
      p.ld
        .filter((n) => ARTICLE_TYPES.has([n['@type']].flat()[0] as string))
        .filter(
          (n) =>
            typeof n.dateModified === 'string' &&
            p.modified &&
            n.dateModified.slice(0, 10) !== p.modified.slice(0, 10)
        )
        .map((n) => `${p.url} ld=${n.dateModified} meta=${p.modified}`)
    );
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('BreadcrumbList items carry absolute, slashed URLs', () => {
    const bad = real.flatMap((p) =>
      p.ld
        .filter((n) => n['@type'] === 'BreadcrumbList')
        .flatMap((n) => (n.itemListElement as { item?: string }[]) ?? [])
        .filter(
          (it) => it.item && !(it.item.startsWith(SITE + '/') && /\/([?#].*)?$/.test(it.item))
        )
        .map((it) => `${p.url} ${it.item}`)
    );
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('sitemap ⇔ indexable pages; every URL has a lastmod', () => {
    const bad: string[] = [];
    for (const [path, { lastmod }] of sitemap) {
      const p = pages.get(path);
      if (!p) bad.push(`${path} in sitemap, no page`);
      else if (p.redirect) bad.push(`${path} redirect in sitemap`);
      else if (noindex(p)) bad.push(`${path} noindex in sitemap`);
      // git date known (page states it) but the sitemap lost it; pages with no git
      // history yet (uncommitted) have neither and are only reported
      if (!lastmod && p?.modified) bad.push(`${path} no lastmod (page modified ${p.modified})`);
    }
    for (const p of real)
      if (!noindex(p) && !sitemap.has(p.url) && !NOT_IN_SITEMAP.has(p.url))
        bad.push(`${p.url} indexable, not in sitemap`);
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('sitemap lastmod matches the page’s modified time (known drift excepted)', () => {
    const bad = real
      .filter((p) => p.modified && sitemap.get(p.url)?.lastmod && !lastmodDriftAllowed(p.url))
      .filter((p) => sitemap.get(p.url)!.lastmod!.slice(0, 10) !== p.modified!.slice(0, 10))
      .map((p) => `${p.url} sitemap=${sitemap.get(p.url)!.lastmod} page=${p.modified}`);
    expect(bad, offenders(bad)).toEqual([]);
  });

  it('no duplicate titles or descriptions (known duplicates excepted)', () => {
    const group = (key: (p: PageMeta) => string | undefined) => {
      const m = new Map<string, string[]>();
      for (const p of real.filter((x) => !noindex(x))) {
        const k = key(p);
        if (k) m.set(k, [...(m.get(k) ?? []), p.url]);
      }
      return [...m].filter(([, v]) => v.length > 1);
    };
    const titles = group((p) => p.titles[0])
      .filter(([t]) => !KNOWN_DUP_TITLES.has(t))
      .map(([t, v]) => `${t}: ${v.join(', ')}`);
    const descs = group((p) => p.descriptions[0]).map(([d, v]) => `${d.slice(0, 40)}…: ${v}`);
    expect([...titles, ...descs], offenders([...titles, ...descs])).toEqual([]);
  });

  it('no orphan pages: every sitemap URL is linked from another page', () => {
    const inbound = inboundLinks(pages);
    const orphans = [...sitemap.keys()].filter((u) => u !== '/' && !inbound.get(u)?.size);
    expect(orphans, offenders(orphans)).toEqual([]);
  });

  it.runIf(report)('report: content-level lists', () => {
    const lines: string[] = [];
    const section = (name: string, list: string[]) =>
      lines.push(`\n## ${name} (${list.length})`, ...list.map((x) => `  ${x}`));
    section(
      'title over budget',
      real
        .filter((p) => titleWeight(p.titles[0] ?? '') > TITLE_BUDGET)
        .map((p) => `${titleWeight(p.titles[0])}\t${p.url}\t${p.titles[0]}`)
    );
    section(
      'short description (< 50 units)',
      real
        .filter((p) => !noindex(p) && titleWeight(p.descriptions[0] ?? '') < 50)
        .map((p) => `${p.url}\t${p.descriptions[0]}`)
    );
    section(
      'long description (> 320 units)',
      real.filter((p) => titleWeight(p.descriptions[0] ?? '') > 320).map((p) => p.url)
    );
    section(
      'breadcrumb nav without BreadcrumbList',
      real
        .filter((p) => p.hasBreadcrumbNav && !types(p).includes('BreadcrumbList'))
        .map((p) => p.url)
    );
    section(
      'BreadcrumbList without visible breadcrumb',
      real
        .filter((p) => !p.hasBreadcrumbNav && types(p).includes('BreadcrumbList'))
        .map((p) => p.url)
    );
    const inbound = inboundLinks(pages);
    section(
      'single inbound link',
      [...sitemap.keys()]
        .filter((u) => inbound.get(u)?.size === 1)
        .map((u) => `${u} <- ${[...inbound.get(u)!][0]}`)
    );
    section(
      'sitemap URL without lastmod',
      [...sitemap].filter(([, v]) => !v.lastmod).map(([u]) => u)
    );
    section(
      'lastmod drift',
      real
        .filter((p) => p.modified && sitemap.get(p.url)?.lastmod)
        .filter((p) => sitemap.get(p.url)!.lastmod!.slice(0, 10) !== p.modified!.slice(0, 10))
        .map((p) => `${p.url} sitemap=${sitemap.get(p.url)!.lastmod} page=${p.modified}`)
    );
    console.warn(lines.join('\n'));
  });
});

describe.skipIf(!hasDist)('SEO over dist/ (fresh build: <head> logic)', () => {
  const { pages, sitemap } = data ?? empty();
  const real = [...pages.values()].filter((p) => !p.redirect);
  const freshIt = it.skipIf(!fresh.fresh);
  if (!fresh.fresh) it.skip(`skipped: ${fresh.reason}`, () => {});

  freshIt('WebSite SearchAction targets /search/?q=', () => {
    const bad = real
      .map((p) => [p.url, p.ld.find((n) => n['@type'] === 'WebSite')] as const)
      .filter(([, ws]) => {
        const tpl = (ws?.potentialAction as { target?: { urlTemplate?: string } } | undefined)
          ?.target?.urlTemplate;
        return tpl !== `${SITE}/search/?q={search_term_string}`;
      })
      .map(([u]) => u);
    expect(bad, offenders(bad)).toEqual([]);
  });

  freshIt('home page has an Organization with a raster logo that exists', () => {
    const home = pages.get('/')!;
    const org = home.ld.find((n) => /Organization$/.test(String(n['@type'])));
    expect(org).toBeTruthy();
    const logo = (org!.logo as { url?: string } | undefined)?.url ?? '';
    expect(logo).toMatch(/^https:\/\/21dev\.org\/.+\.(png|jpe?g|webp)$/);
    expect(existsSync(join(DIST, new URL(logo).pathname))).toBe(true);
  });

  freshIt('pages with Article structured data are og:type article', () => {
    const bad = real
      .filter((p) => types(p).some((t) => ARTICLE_TYPES.has(t as string)))
      .filter((p) => p.og['og:type']?.[0] !== 'article')
      .map((p) => p.url);
    expect(bad, offenders(bad)).toEqual([]);
  });

  freshIt('titles fit the ~60-unit result width (known long titles excepted)', () => {
    const bad = real
      .filter((p) => !KNOWN_LONG_TITLES.has(p.url))
      .filter((p) => titleWeight(p.titles[0]) > TITLE_BUDGET)
      .map((p) => `${titleWeight(p.titles[0])} ${p.url} ${p.titles[0]}`);
    expect(bad, offenders(bad)).toEqual([]);
  });

  freshIt('every page states robots; noindex pages still follow links', () => {
    const bad = real
      .filter((p) => !p.robots || (noindex(p) && /nofollow/.test(p.robots)))
      .map((p) => `${p.url} robots=${p.robots}`);
    expect(bad, offenders(bad)).toEqual([]);
  });

  freshIt('astro.config redirects build noindex stubs that stay out of the sitemap', () => {
    const config = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
    const block = config.match(/redirects:\s*{([\s\S]*?)}/)?.[1] ?? '';
    const redirects = [...block.matchAll(/'([^']+)':\s*'([^']+)'/g)].map((m) => [m[1], m[2]]);
    expect(redirects.length).toBeGreaterThan(0);
    for (const [from, to] of redirects) {
      const p = pages.get(from);
      expect(p, `${from} not built`).toBeTruthy();
      expect(p!.redirect, `${from} is not a redirect stub`).toBe(true);
      expect(noindex(p!), `${from} lacks noindex`).toBe(true);
      expect(sitemap.has(from), `${from} in sitemap`).toBe(false);
      expect(pages.get(to)?.redirect, `${to} target missing`).toBe(false);
      expect(sitemap.has(to), `${to} not in sitemap`).toBe(true);
    }
  });
});
