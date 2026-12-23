import rss from '@astrojs/rss';
import { siteConfig } from '@/data/site';
import type { APIContext } from 'astro';
import { recentUpdates } from '@/lib/recent-updates';

/**
 * 最近更新: pages ordered by their last substantive change (git-dates already
 * skips formatting-only commits), so readers see revisions, not just new pages.
 */
const LIMIT = 50;
const fmt = (d: Date) => d.toISOString().slice(0, 10);

export async function GET(context: APIContext) {
  const items = (await recentUpdates(LIMIT)).map((i) => ({
    ...i,
    description: `更新於 ${fmt(i.pubDate)}。${i.description}`,
  }));

  return rss({
    title: `${siteConfig.title}：最近更新`,
    description: '21dev.org 最近有實質修改的頁面（不含排版與格式調整），依修改日期排序。',
    site: context.site?.toString() || siteConfig.url,
    items,
    customData: `<language>zh-Hant</language>`,
  });
}
