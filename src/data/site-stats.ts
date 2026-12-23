/**
 * Single source for every "N 篇" figure shown on the site, so the
 * homepage, /tech/, /about and posts never disagree.
 */
// Counted from the file system at build time. A module glob here would make
// every page a dependency of the pages that import this file, and Vite would
// then attach all of their scripts and styles (229 requests on the homepage).
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(process.cwd(), 'src/pages');
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  );
const all = walk(root)
  .filter((f) => f.endsWith('.astro'))
  .map((f) => '/src/pages/' + relative(root, f).split('\\').join('/'))
  .filter((p) => !p.includes('[') && !p.endsWith('/404.astro'));

const isArticle = (p: string) => !p.endsWith('/index.astro');

export const pageCount = all.length;
export const pageCountLabel = `${Math.floor(pageCount / 10) * 10}+`;

export const countIn = (prefix: string) =>
  all.filter((p) => p.includes(`/src/pages/${prefix}`) && isArticle(p)).length;

export const techCount = countIn('tech/');
export const learnCount = countIn('learn/');
export const quantumCount = all.filter((p) => p.includes('/src/pages/quantum/')).length;
