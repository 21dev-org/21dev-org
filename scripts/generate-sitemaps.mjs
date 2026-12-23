/**
 * 生成分類 Sitemap
 * 將單一 sitemap 拆分為多個類別 sitemap，提升搜尋引擎爬取效率
 *
 * 執行: node scripts/generate-sitemaps.mjs
 * 需在 npm run build 後執行
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, '../dist');
const SITE_URL = 'https://21dev.org';

// Sitemap 類別配置
const sitemapCategories = {
  'sitemap-learn': {
    name: '學習資源',
    pattern: '/learn/',
    priority: 0.9,
    changefreq: 'weekly',
  },
  'sitemap-quantum': {
    name: '量子安全專題',
    pattern: '/quantum/',
    priority: 0.9,
    changefreq: 'weekly',
  },
  'sitemap-bips': {
    name: 'BIP 文檔',
    pattern: '/bips/',
    priority: 0.8,
    changefreq: 'monthly',
  },
  'sitemap-tech': {
    name: '技術文檔',
    pattern: '/tech/',
    priority: 0.8,
    changefreq: 'weekly',
  },
  'sitemap-glossary': {
    name: '術語詞典',
    pattern: '/glossary/',
    priority: 0.7,
    changefreq: 'monthly',
  },
  'sitemap-notable-figures': {
    name: '重要人物',
    pattern: '/notable-figures/',
    priority: 0.6,
    changefreq: 'monthly',
  },
  'sitemap-books': {
    name: '書籍資源',
    pattern: '/books/',
    priority: 0.7,
    changefreq: 'monthly',
  },
  'sitemap-blog': {
    name: '文章',
    pattern: '/blog/',
    priority: 0.9,
    changefreq: 'weekly',
  },
  'sitemap-pages': {
    name: '其他頁面',
    pattern: null, // 匹配其他所有頁面
    priority: 0.5,
    changefreq: 'monthly',
  },
};

// 讀取原始 sitemap
function readOriginalSitemap() {
  const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('Error: sitemap-0.xml not found. Run npm run build first.');
    process.exit(1);
  }
  return fs.readFileSync(sitemapPath, 'utf-8');
}

// 解析 sitemap XML 中的 URL
function parseUrls(xml) {
  const urlRegex = /<url>([\s\S]*?)<\/url>/g;
  const locRegex = /<loc>(.*?)<\/loc>/;
  const lastmodRegex = /<lastmod>(.*?)<\/lastmod>/;
  const changefreqRegex = /<changefreq>(.*?)<\/changefreq>/;
  const priorityRegex = /<priority>(.*?)<\/priority>/;

  const urls = [];
  let match;

  while ((match = urlRegex.exec(xml)) !== null) {
    const urlBlock = match[1];
    const loc = urlBlock.match(locRegex)?.[1] || '';
    const lastmod = urlBlock.match(lastmodRegex)?.[1] || '';
    const changefreq = urlBlock.match(changefreqRegex)?.[1] || 'monthly';
    const priority = urlBlock.match(priorityRegex)?.[1] || '0.5';

    urls.push({ loc, lastmod, changefreq, priority });
  }

  return urls;
}

/**
 * Why a built page must stay out of the sitemap, or null if it belongs there:
 * redirect stubs (meta refresh, e.g. the astro.config `redirects`) and pages
 * that carry robots noindex. A sitemap URL is a claim "index this".
 */
export function sitemapExclusion(html) {
  const head = html.split(/<\/head>/i)[0];
  if (/<meta[^>]+http-equiv=["']?refresh/i.test(head)) return 'redirect';
  const robots = [...head.matchAll(/<meta\b[^>]*\bname=["']robots["'][^>]*>/gi)].map((m) => m[0]);
  if (robots.some((t) => /content=["'][^"']*noindex/i.test(t))) return 'noindex';
  return null;
}

/** dist/ file that serves a sitemap <loc> (directory format: …/index.html). */
export function distFileFor(loc, distDir = DIST_DIR) {
  const pathname = decodeURIComponent(new URL(loc).pathname);
  return path.join(distDir, pathname, pathname.endsWith('/') ? 'index.html' : '');
}

/** Drop URLs whose page is missing, a redirect or noindex; returns { kept, dropped }. */
export function filterIndexable(urls, distDir = DIST_DIR) {
  const kept = [];
  const dropped = [];
  for (const url of urls) {
    const file = distFileFor(url.loc, distDir);
    const reason = fs.existsSync(file)
      ? sitemapExclusion(fs.readFileSync(file, 'utf-8'))
      : 'missing';
    if (reason) dropped.push({ loc: url.loc, reason });
    else kept.push(url);
  }
  return { kept, dropped };
}

// 生成 sitemap XML
function generateSitemapXml(urls) {
  const urlEntries = urls
    .map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
${url.lastmod ? `    <lastmod>${url.lastmod}</lastmod>\n` : ''}    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

// 生成 sitemap index XML
// lastmod of a child sitemap = newest lastmod among its URLs (omitted when none)
function generateSitemapIndexXml(sitemaps, urlsByName = {}) {
  const sitemapEntries = sitemaps
    .map((name) => {
      const newest = (urlsByName[name] ?? [])
        .map((u) => u.lastmod)
        .filter(Boolean)
        .sort()
        .pop();
      return `  <sitemap>
    <loc>${SITE_URL}/${name}.xml</loc>
${newest ? `    <lastmod>${newest}</lastmod>\n` : ''}  </sitemap>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</sitemapindex>`;
}

// 主函數
function main() {
  console.log('Reading original sitemap...');
  const originalXml = readOriginalSitemap();
  const { kept: allUrls, dropped } = filterIndexable(parseUrls(originalXml));
  console.log(`Found ${allUrls.length + dropped.length} URLs`);
  for (const d of dropped) console.log(`  dropped (${d.reason}): ${d.loc}`);
  const noLastmod = allUrls.filter((u) => !u.lastmod);
  if (noLastmod.length) console.warn(`  ${noLastmod.length} URLs have no <lastmod> (no git date)`);

  // 分類 URL
  const categorizedUrls = {};
  const usedUrls = new Set();

  // 先處理有 pattern 的類別
  Object.entries(sitemapCategories).forEach(([key, config]) => {
    if (config.pattern) {
      categorizedUrls[key] = allUrls.filter((url) => {
        if (url.loc.includes(config.pattern) && !usedUrls.has(url.loc)) {
          usedUrls.add(url.loc);
          return true;
        }
        return false;
      });
    }
  });

  // 處理「其他頁面」類別
  categorizedUrls['sitemap-pages'] = allUrls.filter((url) => !usedUrls.has(url.loc));

  // 生成各類別 sitemap
  const generatedSitemaps = [];

  Object.entries(categorizedUrls).forEach(([key, urls]) => {
    if (urls.length > 0) {
      const xml = generateSitemapXml(urls);
      const filePath = path.join(DIST_DIR, `${key}.xml`);
      fs.writeFileSync(filePath, xml, 'utf-8');
      console.log(`Generated ${key}.xml (${urls.length} URLs)`);
      generatedSitemaps.push(key);
    }
  });

  // 生成 sitemap index
  const indexXml = generateSitemapIndexXml(generatedSitemaps, categorizedUrls);
  const indexPath = path.join(DIST_DIR, 'sitemap-index.xml');
  fs.writeFileSync(indexPath, indexXml, 'utf-8');
  console.log(`\nGenerated sitemap-index.xml with ${generatedSitemaps.length} sitemaps`);

  // The integration's single sitemap-0.xml is now split into the files above;
  // left in place it would be an orphan duplicate of every URL.
  fs.unlinkSync(path.join(DIST_DIR, 'sitemap-0.xml'));

  // 統計
  console.log('\n=== Sitemap 統計 ===');
  generatedSitemaps.forEach((name) => {
    const config = sitemapCategories[name];
    const count = categorizedUrls[name].length;
    console.log(`${config.name}: ${count} 頁面`);
  });
  console.log(`總計: ${allUrls.length} 頁面`);
}

// Run only as a script, so tests can import the helpers without touching dist/
if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href)
  main();
