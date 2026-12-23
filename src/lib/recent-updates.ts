import { getCollection } from 'astro:content';
import { gitDates, gitRevisions } from '../../integrations/git-dates.mjs';
import { docItems } from '@/lib/feed-items';
import { groupUpdates, varied, type CommitRef, type UpdateEntry } from '@/lib/update-groups';

const PATHS = ['src/pages', 'src/content/articles'];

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
    const dates: Map<string, string> = gitDates(PATHS);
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

let commits: Map<number, CommitRef> | undefined;

/** The commit an item's date was read from; undefined for hand-dated posts and shallow clones. */
function commitOf(item: RecentItem): CommitRef | undefined {
  if (!commits) {
    commits = new Map();
    const revs = gitRevisions(PATHS) as Map<string, (CommitRef & { date: string })[]>;
    for (const [last] of revs.values())
      commits.set(Date.parse(last.date), { sha: last.sha, type: last.type });
  }
  return commits.get(item.pubDate.getTime());
}

/** /updates/ and /updates.xml: one entry per page, or per commit when it changed many pages. */
export async function recentEntries(limit = 50): Promise<UpdateEntry<RecentItem>[]> {
  return groupUpdates(await recentUpdates(Infinity), commitOf).slice(0, limit);
}

/** Home page cards: the newest pages, no more than two from the same commit. */
export async function variedUpdates(limit = 6): Promise<RecentItem[]> {
  return varied(await recentUpdates(Infinity), commitOf, limit);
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
