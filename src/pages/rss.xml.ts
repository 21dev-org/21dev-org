import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { siteConfig } from '@/data/site';
import { bips } from '@/data/bips';
import type { APIContext } from 'astro';
import { gitFirstDates } from '../../integrations/git-dates.mjs';

/** Newest docs, BIPs and posts by first-publish date, so edits never resurface old items. */
const LIMIT = 60;

const dates: Map<string, string> = gitFirstDates(['src/pages', 'src/content/articles']);

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  );

const attr = (src: string, key: string) =>
  src.match(new RegExp(`\\n  ${key}="([^"]+)"`))?.[1]?.replace(/&amp;/g, '&');

function docItems() {
  const root = join(process.cwd(), 'src/pages');
  const items = [];
  for (const section of ['learn', 'tech']) {
    for (const file of walk(join(root, section))) {
      if (!file.endsWith('.astro') || file.endsWith('index.astro')) continue;
      const rel = 'src/pages/' + relative(root, file).split('\\').join('/');
      const src = readFileSync(file, 'utf8');
      const title = attr(src, 'title');
      const date = dates.get(rel);
      if (!title || !date) continue;
      items.push({
        title,
        description: attr(src, 'description') ?? '',
        link: '/' + rel.replace(/^src\/pages\//, '').replace(/\.astro$/, '/'),
        pubDate: new Date(date),
        categories: [section === 'learn' ? '學習' : rel.split('/')[3]],
      });
    }
  }
  for (const b of bips) {
    const slug = `bip-${String(b.number).padStart(4, '0')}`;
    const date = dates.get(`src/pages/bips/${slug}.astro`);
    if (!date) continue;
    items.push({
      title: `BIP-${b.number}：${b.titleZh}`,
      description: b.summary,
      link: `/bips/${slug}/`,
      pubDate: new Date(date),
      categories: ['BIP'],
    });
  }
  return items;
}

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const posts = articles.map((article) => ({
    title: article.data.title,
    pubDate: article.data.date,
    description: article.data.description,
    link: `/blog/${article.slug}/`,
    categories: article.data.tags,
    author: article.data.author,
  }));

  const items = [...posts, ...docItems()]
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime())
    .slice(0, LIMIT);

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site?.toString() || siteConfig.url,
    items,
    customData: `<language>zh-Hant</language>`,
  });
}
