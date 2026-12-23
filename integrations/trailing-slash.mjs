// Rewrites internal links in the built HTML to the trailing-slash form the
// site is served at (GitHub Pages answers /about with a 301 to /about/).
// Done on the output so every source — templates, data files, Markdown,
// template literals — is covered in one place; tests/links.test.ts checks it.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// href="/x/y" or href="/x/y#frag" or ?query; not files (has an extension),
// not protocol-relative (//), not already ending in a slash.
const HREF = /(\shref=)(["'])(\/(?!\/)[^"'#?\s]*?)([?#][^"']*)?\2/g;

export function addSlash(html) {
  return html.replace(HREF, (m, attr, q, path, rest = '') => {
    if (path.endsWith('/')) return m;
    const last = path.slice(path.lastIndexOf('/') + 1);
    if (last.includes('.')) return m; // /rss.xml, /og/x.png, /llms.txt
    if (path.startsWith('/cdn-cgi/')) return m;
    return `${attr}${q}${path}/${rest}${q}`;
  });
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []
  );

export default function trailingSlash() {
  return {
    name: 'trailing-slash-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        let files = 0;
        for (const f of walk(fileURLToPath(dir))) {
          const src = readFileSync(f, 'utf8');
          const out = addSlash(src);
          if (out !== src) {
            writeFileSync(f, out);
            files++;
          }
        }
        logger.info(`trailing slash added to internal links in ${files} files`);
      },
    },
  };
}
