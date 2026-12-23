// Last commit date per source file, for the sitemap's <lastmod>. A build-time
// date on every URL tells crawlers that every page changed today, so they learn
// to ignore it. CI must check out full history (fetch-depth: 0).
import { execFileSync } from 'node:child_process';

export function gitDates(paths = ['src/pages', 'src/content', 'src/data/figures']) {
  const dates = new Map();
  let out = '';
  try {
    out = execFileSync('git', ['log', '--format=@%cI', '--name-only', '--', ...paths], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return dates;
  }
  let date = '';
  for (const line of out.split('\n')) {
    if (line.startsWith('@')) date = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, date);
  }
  return dates;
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
