// Last commit date per source file, for the sitemap's <lastmod>. A build-time
// date on every URL tells crawlers that every page changed today, so they learn
// to ignore it. CI must check out full history (fetch-depth: 0).
//
// One `git log --name-only` pass per path set, cached for the build; the last
// date, first date and revision list are all read from that one pass. Commits
// whose subject starts with `style` and SHAs in .git-dates-ignore are skipped:
// they touched many pages without changing what they say.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const DEFAULT_PATHS = ['src/pages', 'src/content', 'src/data/figures'];
// Record separator: cannot appear in a path or a one-line subject.
const RS = '\x1e';

function ignored() {
  try {
    return new Set(
      readFileSync('.git-dates-ignore', 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => /^[0-9a-f]{40}$/.test(l))
    );
  } catch {
    return new Set();
  }
}

/**
 * Conventional-commit type of a subject (`fix(learn): …` → `fix`), or '' when
 * the subject has no `type:` / `type(scope):` prefix. Only this word leaves the
 * parser; the English subject itself never reaches a page.
 */
export function commitType(subject) {
  const m = /^([a-z][a-z0-9-]*)(\([^)]*\))?!?:/i.exec(subject.trim());
  return m ? m[1].toLowerCase() : '';
}

/**
 * Parse `git log --format=<RS>%cI %H %s --name-only` output into per-file
 * substantive revisions, newest first: `{ date, sha, type }`. `style` commits
 * and SHAs in `skip` are dropped.
 */
export function parseLog(out, skip = new Set()) {
  const revs = new Map();
  let cur = null;
  for (const line of out.split('\n')) {
    if (line.startsWith(RS)) {
      const [date, sha, ...rest] = line.slice(1).split(' ');
      const subject = rest.join(' ');
      cur =
        skip.has(sha) || /^style\b/.test(subject) ? null : { date, sha, type: commitType(subject) };
    } else if (line && cur) {
      const list = revs.get(line);
      if (!list) revs.set(line, [cur]);
      else if (list[list.length - 1].sha !== cur.sha) list.push(cur);
    }
  }
  return revs;
}

let shallow;
/** True in a shallow clone, where the grafted oldest commit appears to add every file. */
export function isShallow() {
  if (shallow === undefined) {
    try {
      shallow =
        execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
          encoding: 'utf8',
        }).trim() === 'true';
    } catch {
      shallow = false;
    }
  }
  return shallow;
}

const logs = new Map();
function history(paths) {
  const key = paths.join('\n');
  let revs = logs.get(key);
  if (!revs) {
    let out = '';
    try {
      out = execFileSync('git', ['log', `--format=${RS}%cI %H %s`, '--name-only', '--', ...paths], {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
      });
    } catch {
      // no git (e.g. a tarball build): pages simply show no dates
    }
    revs = parseLog(out, ignored());
    logs.set(key, revs);
  }
  return revs;
}

/** Last content-changing commit date per source file. */
export function gitDates(paths = DEFAULT_PATHS) {
  return new Map([...history(paths)].map(([f, list]) => [f, list[0].date]));
}

/** First commit date per source file. */
export function gitFirstDates(paths = DEFAULT_PATHS) {
  return new Map([...history(paths)].map(([f, list]) => [f, list[list.length - 1].date]));
}

/**
 * Substantive revisions per source file, newest first ({ date, sha, type }).
 * Empty in a shallow clone: there the oldest fetched commit would show up as a
 * revision of every page, so pages fall back to showing only the date.
 */
export function gitRevisions(paths = DEFAULT_PATHS) {
  return isShallow() ? new Map() : history(paths);
}

/** Candidate source files for a site URL path like /tech/lightning/htlc/. */
export function sourcesFor(pathname) {
  const p = pathname.replace(/^\/|\/$/g, '');
  if (!p) return ['src/pages/index.astro'];
  const out = [`src/pages/${p}.astro`, `src/pages/${p}/index.astro`, `src/pages/${p}.md`];
  const [section, slug] = p.split('/');
  if (slug) {
    const dir = {
      glossary: 'glossary',
      faq: 'faq',
      blog: 'articles',
      events: 'events',
      videos: 'videos',
    }[section];
    if (dir) out.push(`src/content/${dir}/${slug}.md`, `src/content/${dir}/${slug}.mdx`);
    if (section === 'notable-figures') out.push(`src/data/figures/${slug}.ts`);
  }
  return out;
}
