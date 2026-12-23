import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import trailingSlash from './integrations/trailing-slash.mjs';
import { gitDates, sourcesFor } from './integrations/git-dates.mjs';

const dates = gitDates();

export default defineConfig({
  site: 'https://21dev.org',
  // Former slugs kept as redirects so old links and search results still land
  redirects: {
    '/notable-figures/andrew-chow/': '/notable-figures/ava-chow/',
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      filter: (page) => !['/search/', '/events/'].includes(new URL(page).pathname),
      i18n: {
        defaultLocale: 'zh-Hant',
        locales: {
          'zh-Hant': 'zh-Hant',
        },
      },
      serialize(item) {
        // Set priority based on page type
        if (item.url === 'https://21dev.org/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/blog/')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/learn/')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/bips/')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/tech/')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/glossary/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/notable-figures/')) {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/books/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.5;
          item.changefreq = 'monthly';
        }
        // lastmod = last commit that touched the page's source; omitted when unknown
        const found = sourcesFor(new URL(item.url).pathname)
          .map((f) => dates.get(f))
          .filter(Boolean)
          .sort();
        if (found.length) item.lastmod = found[found.length - 1];
        else delete item.lastmod;
        return item;
      },
    }),
    trailingSlash(),
  ],
  output: 'static',
  build: {
    assets: 'assets',
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  },
});
