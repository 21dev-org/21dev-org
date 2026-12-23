import { gitDates, gitFirstDates, sourcesFor } from '../../integrations/git-dates.mjs';

let last: Map<string, string> | undefined;
let first: Map<string, string> | undefined;

/** Last and first content commit dates, and source path, of the page at `pathname`. */
export function pageSource(pathname: string): { updated?: Date; published?: Date; file?: string } {
  last ??= gitDates();
  first ??= gitFirstDates();
  const files = (sourcesFor(pathname) as string[]).filter((f) => last!.has(f));
  if (!files.length) return {};
  const file = files.sort((a, b) => last!.get(b)!.localeCompare(last!.get(a)!))[0];
  const f = first.get(file);
  return { updated: new Date(last.get(file)!), published: f ? new Date(f) : undefined, file };
}
