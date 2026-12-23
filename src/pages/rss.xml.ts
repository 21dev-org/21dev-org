import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '@/data/site';
import type { APIContext } from 'astro';
import { gitFirstDates } from '../../integrations/git-dates.mjs';
import { docItems } from '@/lib/feed-items';

/** Newest docs, BIPs and posts by first-publish date, so edits never resurface old items. */
const LIMIT = 60;

const dates: Map<string, string> = gitFirstDates(['src/pages', 'src/content/articles']);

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

  const items = [...posts, ...docItems(dates)]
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
