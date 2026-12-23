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

// Long identifiers in table cells (max_accepted_htlcs, option_support_large_channel)
// may break after an underscore instead of mid-word or not at all: insert <wbr>
// after "_" inside <code> in <td>. Text only — attributes are untouched.
const TD = /<td\b[^>]*>[\s\S]*?<\/td>/g;
const CODE = /(<code\b[^>]*>)([^<]*)(<\/code>)/g;
export function tableBreaks(html) {
  return html.replace(TD, (cell) =>
    cell.replace(CODE, (m, open, text, close) =>
      text.length > 12 ? open + text.replace(/_(?=[A-Za-z0-9])/g, '_<wbr>') + close : m
    )
  );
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
          const out = tableBreaks(addSlash(src));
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
