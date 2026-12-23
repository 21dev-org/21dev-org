import { describe, expect, it } from 'vitest';
// @ts-expect-error plain .mjs integration without types
import { addSlash } from '../integrations/trailing-slash.mjs';
// @ts-expect-error plain .mjs integration without types
import { sourcesFor } from '../integrations/git-dates.mjs';

describe('addSlash', () => {
  it('adds the slash to internal page links', () => {
    expect(addSlash('<a href="/about">')).toBe('<a href="/about/">');
    expect(addSlash('<a class="x" href="/bips/bip-0032#vectors">')).toBe(
      '<a class="x" href="/bips/bip-0032/#vectors">'
    );
    expect(addSlash("<a href='/search?q=utxo'>")).toBe("<a href='/search/?q=utxo'>");
  });
  it('leaves files, external, root and already-slashed links alone', () => {
    for (const h of [
      '<a href="/">',
      '<a href="/about/">',
      '<a href="/rss.xml">',
      '<link href="/og/tech/lightning.png">',
      '<a href="//cdn.example.com/x">',
      '<a href="https://21dev.org/about">',
      '<a href="#top">',
      '<a href="/cdn-cgi/l/email-protection">',
    ])
      expect(addSlash(h)).toBe(h);
  });
  it('does not touch text that merely looks like a link', () => {
    const s = '<code>data-href="/about"</code>';
    expect(addSlash(s)).toBe(s);
  });
});

describe('sourcesFor', () => {
  it('maps URLs to their source files', () => {
    expect(sourcesFor('/')).toEqual(['src/pages/index.astro']);
    expect(sourcesFor('/tech/lightning/htlc/')).toContain('src/pages/tech/lightning/htlc.astro');
    expect(sourcesFor('/glossary/utxo/')).toContain('src/content/glossary/utxo.md');
    expect(sourcesFor('/notable-figures/hal-finney/')).toContain('src/data/figures/hal-finney.ts');
  });
});
