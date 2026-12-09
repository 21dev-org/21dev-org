// Re-fetch every source URL in src/data/figures/*.ts and check that each quote
// appears on the page (tags stripped, entities decoded, quotes and whitespace normalised).
// Usage: node --experimental-strip-types scripts/verify-figure-quotes.mjs [slug ...]
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dir = 'src/data/figures';
const want = process.argv.slice(2);
const files = readdirSync(dir).filter(
  (f) => f.endsWith('.ts') && f !== 'types.ts' && (!want.length || want.includes(f.slice(0, -3)))
);

const ents = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
  copy: '©',
  reg: '®',
  trade: '™',
  middot: '·',
  laquo: '«',
  raquo: '»',
};
const norm = (t) =>
  t
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&([a-z]+);/gi, (m, n) => ents[n.toLowerCase()] ?? m)
    .replace(/[‘’ʼ′]/g, "'")
    .replace(/[“”″]/g, '"')
    .replace(/[–—]/g, '-')
    // whitespace is dropped entirely: inline tags split words unpredictably
    .replace(/\s+/g, '')
    .toLowerCase();

// some hosts (web.archive.org, Cloudflare) refuse node's fetch but serve curl
function viaCurl(url, prev) {
  try {
    const t = execFileSync('curl', ['-sSL', '--max-time', '60', '-A', 'Mozilla/5.0', '--', url], {
      maxBuffer: 64 * 1024 * 1024,
      encoding: 'utf8',
    });
    return t ? { ok: true, status: 200, text: norm(t) } : prev;
  } catch {
    return prev;
  }
}

// PDFs: download with curl, extract text with pdftotext (poppler)
function viaPdf(url) {
  try {
    const buf = execFileSync('curl', ['-sSL', '--max-time', '60', '--', url], {
      maxBuffer: 64 * 1024 * 1024,
    });
    const t = execFileSync('pdftotext', ['-', '-'], {
      input: buf,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
    return { ok: true, status: 200, text: norm(t) };
  } catch (e) {
    return { ok: false, status: String(e.message || e), text: '' };
  }
}

const cache = new Map();
async function page(url) {
  if (/\.pdf($|[?#])/i.test(url)) {
    if (!cache.has(url)) cache.set(url, Promise.resolve(viaPdf(url)));
    return cache.get(url);
  }
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (quote-check)' }, redirect: 'follow' })
        .then(async (r) => ({ ok: r.ok, status: r.status, text: norm(await r.text()) }))
        .catch((e) => ({ ok: false, status: String(e.message || e), text: '' }))
        .then((p) => (p.ok ? p : viaCurl(url, p)))
    );
  }
  return cache.get(url);
}

let bad = 0;
let total = 0;
for (const f of files) {
  const { figure } = await import(pathToFileURL(path.resolve(dir, f)).href);
  const items = [
    ...figure.roles.map((r, i) => [`role ${i}`, r.source]),
    ...figure.timeline.map((t, i) => [`timeline ${i} (${t.date})`, t.source]),
  ];
  for (const [where, s] of items) {
    total++;
    const p = await page(s.url);
    if (!p.ok) {
      bad++;
      console.log(`FETCH ${figure.slug} ${where}: ${p.status} ${s.url}`);
    } else if (!p.text.includes(norm(s.quote))) {
      bad++;
      console.log(`QUOTE ${figure.slug} ${where}: "${s.quote.slice(0, 70)}" not on ${s.url}`);
    }
  }
}
console.log(`${total - bad}/${total} quotes found on their pages; ${files.length} profiles`);
process.exit(bad ? 1 : 0);
