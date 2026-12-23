import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { bips } from '@/data/bips';

/** Every learn/tech doc and BIP page, dated from `dates` (path → ISO date). */
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  );

const attr = (src: string, key: string) =>
  src.match(new RegExp(`\\n  ${key}="([^"]+)"`))?.[1]?.replace(/&amp;/g, '&');

export function docItems(dates: Map<string, string>) {
  const root = join(process.cwd(), 'src/pages');
  const items = [];
  for (const section of ['learn', 'tech']) {
    for (const file of walk(join(root, section))) {
      if (!file.endsWith('.astro') || file.endsWith('index.astro')) continue;
      const rel = 'src/pages/' + relative(root, file).split('\\').join('/');
      const src = readFileSync(file, 'utf8');
      const title = attr(src, 'title');
      const date = dates.get(rel);
      if (!title || !date) continue;
      items.push({
        title,
        description: attr(src, 'description') ?? '',
        link: '/' + rel.replace(/^src\/pages\//, '').replace(/\.astro$/, '/'),
        pubDate: new Date(date),
        categories: [section === 'learn' ? '學習' : rel.split('/')[3]],
      });
    }
  }
  for (const b of bips) {
    const slug = `bip-${String(b.number).padStart(4, '0')}`;
    const date = dates.get(`src/pages/bips/${slug}.astro`);
    if (!date) continue;
    items.push({
      title: `BIP-${b.number}：${b.titleZh}`,
      description: b.summary,
      link: `/bips/${slug}/`,
      pubDate: new Date(date),
      categories: ['BIP'],
    });
  }
  return items;
}
