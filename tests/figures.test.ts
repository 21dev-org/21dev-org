import { describe, it, expect } from 'vitest';
import { readdirSync, existsSync } from 'node:fs';
import type { Figure, Source } from '../src/data/figures/types';

const dir = 'src/data/figures';
const files = readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'types.ts');

const checkSource = (s: Source, where: string) => {
  expect(s.url, `${where}: url`).toMatch(/^https:\/\/[^\s]+$/);
  expect(s.quote.trim().length, `${where}: quote`).toBeGreaterThan(5);
  expect(s.fetched, `${where}: fetched`).toMatch(/^20\d\d-\d\d-\d\d$/);
};

describe('notable-figure data', () => {
  it('has at least one migrated profile or none yet', () => {
    expect(Array.isArray(files)).toBe(true);
  });

  for (const file of files) {
    it(`${file}: shape and sources`, async () => {
      const { figure } = (await import(`../${dir}/${file}`)) as { figure: Figure };
      const slug = file.replace(/\.ts$/, '');
      expect(figure.slug).toBe(slug);
      expect(existsSync(`src/pages/notable-figures/${slug}.astro`)).toBe(true);
      expect(figure.tagline.length).toBeGreaterThan(5);
      expect(figure.summary.length).toBeGreaterThan(20);
      expect(figure.roles.length).toBeGreaterThan(0);
      expect(figure.timeline.length).toBeGreaterThan(0);
      figure.roles.forEach((r, i) => {
        checkSource(r.source, `${slug} role ${i}`);
        // Every role says when: a start, an end, current, ended, or the date of its source.
        expect(
          Boolean(r.since || r.until || r.current || r.ended || r.asOf),
          `${slug} role ${i} (${r.label}) has no date or status`
        ).toBe(true);
        if (r.asOf) expect(r.asOf).toMatch(/^\d{4}(-\d\d){0,2}$/);
      });
      figure.timeline.forEach((t, i) => {
        expect(t.date, `${slug} timeline ${i} date`).toMatch(/^\d{4}(-\d\d){0,2}$/);
        checkSource(t.source, `${slug} timeline ${i}`);
      });
      for (const l of figure.links) expect(l.url).toMatch(/^https:\/\//);
      for (const w of figure.works ?? []) expect(w.url).toMatch(/^https:\/\//);
      // No guessed pronouns in our own prose (quotes are verbatim and exempt).
      const prose = [
        figure.tagline,
        figure.summary,
        ...figure.roles.flatMap((r) => [r.label, r.org ?? '']),
        ...figure.timeline.map((t) => t.event),
      ];
      for (const text of prose) expect(text, `${slug}: pronoun`).not.toMatch(/(^|[^其])[他她]/);
    });
  }
});
