import rss from '@astrojs/rss';
import { siteConfig } from '@/data/site';
import type { APIContext } from 'astro';
import { recentEntries, sectionOf } from '@/lib/recent-updates';
import { countLabel } from '@/lib/update-groups';
import { revisionLabel } from '@/lib/updated';
import { updateNotes } from '@/data/update-notes';

/**
 * 最近更新: pages ordered by their last substantive change (git-dates already
 * skips formatting-only commits), so readers see revisions, not just new pages.
 * A commit that changed many pages is one item, linking its entry on /updates/.
 */
const LIMIT = 50;
const TITLES = 12;
const fmt = (d: Date) => d.toISOString().slice(0, 10);

export async function GET(context: APIContext) {
  const items = (await recentEntries(LIMIT)).map((e) => {
    if (e.kind === 'page')
      return { ...e.item, description: `更新於 ${fmt(e.pubDate)}。${e.item.description}` };
    const sections = e.items.map((i) => sectionOf(i.link));
    const names = e.items
      .slice(0, TITLES)
      .map((i) => i.title)
      .join('、');
    return {
      title: `${revisionLabel(e.type)}：${countLabel(sections)}`,
      // absolute, or the rss package appends a slash after the fragment
      link: `${siteConfig.url}/updates/#u-${e.sha.slice(0, 7)}`,
      pubDate: e.pubDate,
      categories: [...new Set(sections)],
      description: `更新於 ${fmt(e.pubDate)}。${updateNotes[e.sha] ?? ''}頁面：${names}${
        e.items.length > TITLES ? ` 等 ${e.items.length} 頁` : ''
      }。`,
    };
  });

  return rss({
    title: `${siteConfig.title}：最近更新`,
    description:
      '21dev.org 最近有實質修改的頁面（不含排版與格式調整），依修改日期排序；同一次修改涉及多頁時合併成一則。',
    site: context.site?.toString() || siteConfig.url,
    items,
    customData: `<language>zh-Hant</language>`,
  });
}
