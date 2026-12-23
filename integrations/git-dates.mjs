// Last commit date per source file, for the sitemap's <lastmod>. A build-time
// date on every URL tells crawlers that every page changed today, so they learn
// to ignore it. CI must check out full history (fetch-depth: 0).
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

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

function walk(paths, keepFirst) {
  const dates = new Map();
  const skip = ignored();
  let out = '';
  try {
    out = execFileSync('git', ['log', '--format=@%cI %H %s', '--name-only', '--', ...paths], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return dates;
  }
  let date = '';
  for (const line of out.split('\n')) {
    if (line.startsWith('@')) {
      const [d, sha, ...subject] = line.slice(1).split(' ');
      const mechanical = skip.has(sha) || /^style\b/.test(subject.join(' '));
      date = mechanical ? '' : d;
    } else if (line && date && (keepFirst || !dates.has(line))) dates.set(line, date);
  }
  return dates;
}

/** Last content-changing commit date per source file (newest first log, first hit wins). */
export function gitDates(paths = ['src/pages', 'src/content', 'src/data/figures']) {
  return walk(paths, false);
}

/** First commit date per source file (log is newest first, so the last hit wins). */
export function gitFirstDates(paths = ['src/pages', 'src/content', 'src/data/figures']) {
  return walk(paths, true);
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
