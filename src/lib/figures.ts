import type { Figure } from '@/data/figures/types';
import { bipAuthorRows, type BipAuthorRow } from '@/data/bip-authors';

const modules = import.meta.glob('../data/figures/*.ts', { eager: true }) as Record<
  string,
  { figure?: Figure }
>;

/** All figure profiles that have been migrated to data files. */
export const figures: Figure[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('/types.ts'))
  .map(([, m]) => m.figure)
  .filter((f): f is Figure => !!f)
  .sort((a, b) => a.name.localeCompare(b.name));

export function getFigure(slug: string): Figure | undefined {
  return figures.find((f) => f.slug === slug);
}

/** BIPs whose Authors header lists one of the figure's names (exact match). */
export function bipsBy(f: Figure): BipAuthorRow[] {
  const names = new Set(f.bipAuthorNames ?? []);
  if (!names.size) return [];
  return bipAuthorRows.filter((r) => r.authors.some((a) => names.has(a)));
}

/** Current role: a dated entry that has not ended. None for deceased people or when no such role exists. */
export function currentRole(f: Figure) {
  if (f.deceased) return undefined;
  // only a dated, ongoing position counts (a role like 'whitepaper author' is not a current job)
  return f.roles.find((r) => r.since && !r.until && !r.ended);
}

/** Sort key: a date given only to the year or month sorts after exact dates within that period. */
export function dateKey(d: string) {
  const [y, m = '99', day = '99'] = d.split('-');
  return `${y}-${m}-${day}`;
}
