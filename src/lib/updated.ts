import {
  gitDates,
  gitFirstDates,
  gitRevisions,
  sourcesFor,
} from '../../integrations/git-dates.mjs';

/** One substantive commit to a page's source file (subject deliberately left out). */
export interface Revision {
  /** committer date, ISO 8601 */
  date: string;
  /** full 40-hex SHA */
  sha: string;
  /** conventional-commit type, '' when the subject has none */
  type: string;
}

let last: Map<string, string> | undefined;
let first: Map<string, string> | undefined;
let revs: Map<string, Revision[]> | undefined;

/** Last and first content commit dates, revisions and source path of the page at `pathname`. */
export function pageSource(pathname: string): {
  updated?: Date;
  published?: Date;
  file?: string;
  revisions: Revision[];
} {
  last ??= gitDates();
  first ??= gitFirstDates();
  revs ??= gitRevisions() as Map<string, Revision[]>;
  const files = (sourcesFor(pathname) as string[]).filter((f) => last!.has(f));
  if (!files.length) return { revisions: [] };
  const file = files.sort((a, b) => last!.get(b)!.localeCompare(last!.get(a)!))[0];
  const f = first.get(file);
  return {
    updated: new Date(last.get(file)!),
    published: f ? new Date(f) : undefined,
    file,
    revisions: revs.get(file) ?? [],
  };
}

const LABELS: Record<string, string> = {
  fix: '更正',
  feat: '新增內容',
  content: '內容增修',
  trust: '來源與出處',
  tools: '工具',
  perf: '效能',
  seo: '搜尋與索引',
  search: '搜尋與索引',
};

/** Chinese label for a commit type: fix → 更正, feat → 新增內容, content → 內容增修, …, else 修改. */
export function revisionLabel(type: string): string {
  return Object.hasOwn(LABELS, type) ? LABELS[type] : '修改';
}

/** Calendar day as the 更新於 chip shows it (UTC, YYYY-MM-DD). */
export function revisionDay(date: string): string {
  return new Date(date).toISOString().slice(0, 10);
}
