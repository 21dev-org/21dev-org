import { gitDates, sourcesFor } from '../../integrations/git-dates.mjs';

let cache: Map<string, string> | undefined;

/** Last commit date and source path of the page at `pathname`, if known. */
export function pageSource(pathname: string): { updated?: Date; file?: string } {
  cache ??= gitDates();
  const files = (sourcesFor(pathname) as string[]).filter((f) => cache!.has(f));
  if (!files.length) return {};
  const file = files.sort((a, b) => cache!.get(b)!.localeCompare(cache!.get(a)!))[0];
  return { updated: new Date(cache.get(file)!), file };
}
