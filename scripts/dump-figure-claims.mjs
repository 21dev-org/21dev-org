// Print each profile's claims with the quote that supports it, for jev_verify.
// Usage: node --experimental-strip-types scripts/dump-figure-claims.mjs [slug ...]
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const dir = 'src/data/figures';
const want = process.argv.slice(2);
for (const f of readdirSync(dir).filter(
  (f) => f.endsWith('.ts') && f !== 'types.ts' && (!want.length || want.includes(f.slice(0, -3)))
)) {
  const { figure: g } = await import(pathToFileURL(path.resolve(dir, f)).href);
  for (const r of g.roles)
    console.log(
      `${g.slug} | ROLE ${[r.label, r.org].filter(Boolean).join(', ')}${r.since ? ' since ' + r.since : ''}${r.until ? ' until ' + r.until : ''}${r.current ? ' (current)' : ''} || ${r.source.quote}`
    );
  for (const t of g.timeline) console.log(`${g.slug} | ${t.date} ${t.event} || ${t.source.quote}`);
}
