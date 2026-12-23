import { getCollection } from 'astro:content';
import { gitDates } from '../../integrations/git-dates.mjs';
import { docItems } from '@/lib/feed-items';

export interface RecentItem {
  title: string;
  description: string;
  link: string;
  pubDate: Date;
  categories: string[];
}

let cache: RecentItem[] | undefined;

/**
 * Pages ordered by their last substantive change (git-dates skips
 * formatting-only commits): learn/tech docs, BIP explainers and blog posts.
 * One source for /updates/, /updates.xml and the home page block.
 */
export async function recentUpdates(limit = 50): Promise<RecentItem[]> {
  if (!cache) {
    const dates: Map<string, string> = gitDates(['src/pages', 'src/content/articles']);
    const articles = await getCollection('articles');
    const posts = articles.map((a) => {
      const git = dates.get(`src/content/articles/${a.id}`);
      return {
        title: a.data.title,
        description: a.data.description,
        link: `/blog/${a.slug}/`,
        pubDate: a.data.updatedDate ?? (git ? new Date(git) : a.data.date),
        categories: ['部落格'],
      };
    });
    cache = [...posts, ...docItems(dates)].sort(
      (a, b) => b.pubDate.getTime() - a.pubDate.getTime()
    );
  }
  return cache.slice(0, limit);
}

/** Section label for a page path. */
export function sectionOf(link: string): string {
  if (link.startsWith('/learn/')) return '學習';
  if (link.startsWith('/bips/')) return 'BIP';
  if (link.startsWith('/blog/')) return '部落格';
  if (link.startsWith('/tech/bitcoin-core/')) return 'Bitcoin Core';
  if (link.startsWith('/tech/lightning/')) return '閃電網路';
  if (link.startsWith('/tech/nostr/')) return 'Nostr';
  if (link.startsWith('/quantum/')) return '量子安全';
  return '技術';
}
