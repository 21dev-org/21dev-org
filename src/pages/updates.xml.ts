import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '@/data/site';
import type { APIContext } from 'astro';
import { gitDates } from '../../integrations/git-dates.mjs';
import { docItems } from '@/lib/feed-items';

/**
 * 最近更新: pages ordered by their last substantive change (git-dates already
 * skips formatting-only commits), so readers see revisions, not just new pages.
 */
const LIMIT = 50;
const dates: Map<string, string> = gitDates(['src/pages', 'src/content/articles']);
const fmt = (d: Date) => d.toISOString().slice(0, 10);

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const posts = articles.map((a) => {
    const git = dates.get(`src/content/articles/${a.id}`);
    const updated = a.data.updatedDate ?? (git ? new Date(git) : a.data.date);
    return {
      title: a.data.title,
      pubDate: updated,
      description: a.data.description,
      link: `/blog/${a.slug}/`,
      categories: a.data.tags,
    };
  });

  const items = [...posts, ...docItems(dates)]
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime())
    .slice(0, LIMIT)
    .map((i) => ({ ...i, description: `更新於 ${fmt(i.pubDate)}。${i.description}` }));

  return rss({
    title: `${siteConfig.title}：最近更新`,
    description: '21dev.org 最近有實質修改的頁面（不含排版與格式調整），依修改日期排序。',
    site: context.site?.toString() || siteConfig.url,
    items,
    customData: `<language>zh-Hant</language>`,
  });
}
