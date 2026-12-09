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

/** Current role: the latest entry without `until`. */
export function currentRole(f: Figure) {
  return f.roles.find((r) => !r.until) ?? f.roles[0];
}
