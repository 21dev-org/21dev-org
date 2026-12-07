/**
 * Single source for every "N 篇" figure shown on the site, so the
 * homepage, /tech/, /about and posts never disagree.
 */
const all = Object.keys(import.meta.glob('/src/pages/**/*.astro')).filter(
  (p) => !p.includes('[') && !p.endsWith('/404.astro')
);

const isArticle = (p: string) => !p.endsWith('/index.astro');

export const pageCount = all.length;
export const pageCountLabel = `${Math.floor(pageCount / 10) * 10}+`;

export const countIn = (prefix: string) =>
  all.filter((p) => p.includes(`/src/pages/${prefix}`) && isArticle(p)).length;

export const techCount = countIn('tech/');
export const learnCount = countIn('learn/');
export const quantumCount = all.filter((p) => p.includes('/src/pages/quantum/')).length;
