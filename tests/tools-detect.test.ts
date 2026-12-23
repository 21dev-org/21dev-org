import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import bip32 from './fixtures/bip32-vectors.json';
import { detect, parseAmount } from '../src/lib/tools/detect';
import { sampleTxs } from '../src/lib/tools/samples';

const kind = (s: string) => detect(s)?.kind;
const best = (s: string) => detect(s)?.tools[0]?.tool;

describe('detect: what it is', () => {
  it('addresses', () => {
    expect(best('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4')).toBe('address-parser');
    expect(kind('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa')).toBe('address');
    expect(kind('bc1pfeessrawgf')).toBe('address');
    expect(kind('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5')).toBe('address-bad');
    expect(detect('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5')!.reason).toContain('檢查碼錯誤');
    expect(kind('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb')).toBe('address-bad');
  });
  it('BIP 21 URI keeps the address and amount', () => {
    const d = detect('bitcoin:bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4?amount=0.01')!;
    expect(d.kind).toBe('bip21');
    expect(d.tools.map((t) => t.tool)).toEqual(['address-parser', 'unit-converter']);
  });
  it('raw transactions (all three samples)', () => {
    for (const s of sampleTxs) expect(best(s.hex)).toBe('tx-decoder');
  });
  it('txid / 32-byte hash, including one that starts with 6a', () => {
    expect(kind(sampleTxs[0].txid)).toBe('hash32');
    expect(kind('6a' + '11'.repeat(31))).toBe('hash32');
    expect(
      detect('000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f')!.title
    ).toContain('區塊雜湊');
  });
  it('scriptPubKeys', () => {
    expect(best('0014751e76e8199196d454941c45d1b3a323f1433bd6')).toBe('script-decoder');
    expect(detect('51024e73')!.title).toContain('P2A');
    expect(best('6a0b68656c6c6f20776f726c64')).toBe('script-decoder');
  });
  it('public keys', () => {
    expect(kind('0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798')).toBe(
      'pubkey'
    );
  });
  it('amounts and heights', () => {
    expect(best('0.5')).toBe('unit-converter');
    expect(best('1000 sats')).toBe('unit-converter');
    expect(best('1,000 聰')).toBe('unit-converter');
    expect(best('840000')).toBe('block-reward');
    expect(best('2100000000000000')).toBe('unit-converter');
  });
  it('a BOLT 11 invoice goes to the invoice decoder; npub links the doc', () => {
    const inv =
      'lnbc2500u1pvjluezsp5zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygspp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdq5xysxxatsyp3k7enxv4jsxqzpu9qrsgquk0rl77nj30yxdy8j9vdx85fkpmdla2087ne0xh8nhedh8w27kyke0lp53ut353s06fv3qfegext0eh0ymjpf39tuven09sam30g4vgpfna3rh';
    const d = detect(inv)!;
    expect(d.kind).toBe('bolt11');
    expect(d.tools[0].tool).toBe('invoice-decoder');
    expect(d.tools[0].href.startsWith('/tools/invoice-decoder/#q=lnbc2500u')).toBe(true);
    expect(d.docs[0].href).toBe('/tech/lightning/invoice-encoding/');
    const n = detect('npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg')!;
    expect(n.kind).toBe('nip19');
    expect(n.docs[0].href).toBe('/tech/nostr/nip-19/');
  });
  it('plain text goes to the hash calculator', () => {
    expect(best('hello world')).toBe('hash-calculator');
  });
});

describe('detect: private material is never linked', () => {
  const secrets = [
    '5HueCGU8rMjxEXxiPuD5BDku4MkFqeZyd4dZ1jvhTVqvbTLvyTJ',
    (bip32 as any).vectors[0].chains[0].prv,
    'nsec1vl029mgpspedva04g90vltkh6fvh240zqtv9k0t9af8935ke9laqsnlfe5',
    'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about',
  ];
  for (const s of secrets)
    it(`${s.slice(0, 12)}… → warning, no tool links`, () => {
      const d = detect(s)!;
      expect(d.warning).toBeTruthy();
      expect(d.tools).toEqual([]);
      for (const l of d.docs) expect(l.href).not.toContain(s);
    });
});

describe('detect: extended public keys (BIP 32 vectors)', () => {
  it('xpub → encoding converter via #q= (kept out of server logs)', () => {
    for (const c of (bip32 as any).vectors[0].chains) {
      const d = detect(c.pub)!;
      expect(d.kind).toBe('xpub');
      expect(d.tools[0].href.startsWith('/tools/encoding-converter/#')).toBe(true);
    }
  });
});

describe('links resolve to real pages', () => {
  const page = (href: string) => {
    const p = href.split(/[?#]/)[0].replace(/\/$/, '');
    return (
      existsSync(resolve('src/pages' + p + '.astro')) ||
      existsSync(resolve('src/pages' + p + '/index.astro'))
    );
  };
  it('every doc / tool href in detect.ts and address.ts exists and ends with a slash', () => {
    const src =
      readFileSync('src/lib/tools/detect.ts', 'utf8') +
      readFileSync('src/lib/tools/address.ts', 'utf8');
    const hrefs = [...src.matchAll(/href: '([^']+)'/g)].map((m) => m[1]);
    expect(hrefs.length).toBeGreaterThan(10);
    for (const h of hrefs) {
      expect(h.endsWith('/'), h).toBe(true);
      expect(page(h), h).toBe(true);
    }
  });
  it('tool hrefs carry ?q= and point at existing tools', () => {
    for (const s of ['bc1pfeessrawgf', sampleTxs[2].hex, '0.5', 'hello']) {
      for (const t of detect(s)!.tools) {
        expect(page(t.href), t.href).toBe(true);
        expect(t.href).toMatch(/^\/tools\/[a-z-]+\/[?#]q=/);
      }
    }
  });
});

describe('parseAmount', () => {
  it('units and separators', () => {
    expect(parseAmount('0.5')).toEqual({ value: '0.5', unit: null });
    expect(parseAmount('0.5 BTC')).toEqual({ value: '0.5', unit: 'btc' });
    expect(parseAmount('50000 sats')).toEqual({ value: '50000', unit: 'sats' });
    expect(parseAmount('21,000,000')).toEqual({ value: '21000000', unit: null });
    expect(parseAmount('1,00')).toBeNull();
    expect(parseAmount('abc')).toBeNull();
  });
});

describe('detect: PSBT and descriptors', () => {
  const psbts = JSON.parse(readFileSync(resolve(__dirname, 'fixtures/bip174-vectors.json'), 'utf8'))
    .vectors as { hex: string }[];
  const valid = psbts.map((v) => v.hex).filter((h) => h.startsWith('70736274ff'));

  it('PSBT in hex and Base64', () => {
    expect(valid.length).toBeGreaterThan(5);
    for (const hex of valid) {
      expect(best(hex)).toBe('psbt-inspector');
      expect(best(Buffer.from(hex, 'hex').toString('base64'))).toBe('psbt-inspector');
    }
  });
  it('public descriptors link to the checker', () => {
    const d = 'wpkh(02f9308a019258c31049344f85f89d5229b531c845836f99b08601f113bce036f9)';
    expect(best(d)).toBe('descriptor-checker');
    expect(best('raw(deadbeef)#89f8spxm')).toBe('descriptor-checker');
  });
  it('descriptors with a private key get a warning and no link', () => {
    const xprv =
      'xprvA1RpRA33e1JQ7ifknakTFpgNXPmW2YvmhqLQYMmrj4xJXXWYpDPS3xz7iAxn8L39njGVyuoseXzU6rcxFLJ8HFsTjSyQbLYnMpCqE2VbFWc';
    const wif = 'L4rK1yDtCWekvXuE6oXD9jCYfFNV2cWRpVuPLBcCU2z8TrisoyY1';
    for (const s of [`wpkh(${xprv}/0/*)`, `pkh(${wif})`, `wsh(multi(1,${wif}))`]) {
      const r = detect(s)!;
      expect(r.kind).toBe('descriptor');
      expect(r.tools).toEqual([]);
      expect(r.warning).toContain('私密資料');
    }
  });
});

it('a private key with a typo still gets the secrecy warning and no link', () => {
  for (const key of [
    'L4rK1yDtCWekvXuE6oXD9jCYfFNV2cWRpVuPLBcCU2z8TrisoyY2',
    'L4rK1yDtCWekvXuE6oXD9jCYfFNV2cWRpVuPLBcCU2z8Tris0yY1',
  ]) {
    const d = detect(key)!;
    expect(d.kind).toBe('private-bad');
    expect(d.tools).toEqual([]);
    expect(d.warning).toContain('私密資料');
  }
});
