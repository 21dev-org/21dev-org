import { describe, it, expect } from 'vitest';
import vectors from './fixtures/bech32-vectors.json';
import {
  BECH32_CHARSET,
  GF1024_EXP,
  GF1024_LOG,
  RECOPY_ADVICE,
  decodeAddress,
  type AddressResult,
} from '../src/lib/tools/address';

type V = { bip: number; line: number; kind: string; s: string; note: string };
const valid = (vectors as { vectors: V[] }).vectors
  .filter((x) => x.bip === 350 && x.kind === 'addr-valid')
  .map((x) => x.s);

/** Replace s[i] with a different bech32 character, keeping the case. */
function mutate(s: string, i: number, step = 1): string {
  const upper = s === s.toUpperCase();
  const c = s[i].toLowerCase();
  let n = BECH32_CHARSET[(BECH32_CHARSET.indexOf(c) + step) % 32];
  if (upper) n = n.toUpperCase();
  return s.slice(0, i) + n + s.slice(i + 1);
}

const dataStart = (s: string) => s.toLowerCase().match(/^(bc|tb|bcrt)1/)![0].length;

/** Every string anywhere inside the result. */
function strings(x: unknown): string[] {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(strings);
  if (x && typeof x === 'object') return Object.values(x).flatMap(strings);
  return [];
}

/** The API never hands back something that decodes as an address. */
function expectNoFix(r: AddressResult, original: string) {
  expect(r.ok).toBe(false);
  for (const str of strings(r)) {
    expect(str.toLowerCase()).not.toContain(original.toLowerCase());
    for (const word of str.split(/[\s「」（）、，。：；]+/).filter((w) => w.length >= 14))
      expect(decodeAddress(word).ok).toBe(false);
  }
}

describe('GF(1024) tables copied from sipa/bech32', () => {
  it('EXP has 1023 entries, LOG 1024, and they are inverse', () => {
    expect(GF1024_EXP).toHaveLength(1023);
    expect(GF1024_LOG).toHaveLength(1024);
    expect(GF1024_LOG[0]).toBe(-1);
    for (let i = 0; i < 1023; i++) expect(GF1024_LOG[GF1024_EXP[i]]).toBe(i);
  });
});

describe('one substituted character is located (BIP 350 valid vectors)', () => {
  for (const a of valid) {
    it(`every data position of ${a}`, () => {
      for (let i = dataStart(a); i < a.length; i++) {
        const bad = mutate(a, i);
        const r = decodeAddress(bad);
        expect(r.ok).toBe(false);
        if (r.ok) continue;
        expect(r.kind).toBe('checksum');
        expect(r.diagnosis?.cause).toBe('checksum');
        expect(r.diagnosis?.input).toBe(bad);
        expect(r.diagnosis?.positions).toContain(i);
        expect(r.error).toContain(`第 ${i + 1} 個字元`);
        expect(r.error).toContain(RECOPY_ADVICE);
        expectNoFix(r, a);
      }
    });
  }
});

describe('two substituted characters are located', () => {
  for (const a of valid) {
    const d = dataStart(a);
    const mid = Math.floor((d + a.length) / 2);
    const pairs: [number, number][] = [
      [d + 1, a.length - 1],
      [mid, a.length - 3],
      [d + 2, mid],
    ];
    for (const [i, j] of pairs) {
      it(`${a} at ${i + 1} and ${j + 1}`, () => {
        const bad = mutate(mutate(a, i, 3), j, 7);
        const r = decodeAddress(bad);
        expect(r.ok).toBe(false);
        if (r.ok) return;
        expect(r.kind).toBe('checksum');
        expect(r.diagnosis?.positions).toEqual(expect.arrayContaining([i, j]));
        expectNoFix(r, a);
      });
    }
  }
  it('the example from the task: two typos in the BIP 173 P2WPKH address', () => {
    const a = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
    const bad = mutate(mutate(a, 10, 5), 30, 9);
    const r = decodeAddress(bad);
    expect(!r.ok && r.diagnosis?.positions).toEqual([10, 30]);
  });
});

describe('the one-character example on the page', () => {
  it('bc1q…f3t5 highlights only the last character (第 42 個字元)', () => {
    const r = decodeAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.diagnosis?.positions).toEqual([41]);
    expect(r.error).toContain('第 42 個字元（「5」）');
    expectNoFix(r, 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');
  });
});

describe('invalid characters, case and length', () => {
  it('every character outside the charset is reported, 1/b/i/o included', () => {
    const a = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
    const bad = a.slice(0, 5) + 'b' + a.slice(6, 12) + 'i' + a.slice(13, 20) + 'o' + a.slice(21);
    const r = decodeAddress(bad);
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.kind).toBe('format');
    expect(r.diagnosis).toEqual({ input: bad, positions: [5, 12, 20], cause: 'invalid-char' });
    expect(r.error).toContain('不在 Bech32 字元集內');
    expectNoFix(r, a);
  });
  it('a stray 1 in the data part is an invalid character, not a new HRP', () => {
    const a = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
    const bad = a.slice(0, 15) + '1' + a.slice(16);
    const r = decodeAddress(bad);
    expect(!r.ok && r.diagnosis).toEqual({ input: bad, positions: [15], cause: 'invalid-char' });
  });
  it('whitespace inside the address is pointed at', () => {
    const r = decodeAddress('bc1qw508d6qejxtdg4y5r3 zarvary0c5xw7kv8f3t4');
    expect(!r.ok && r.diagnosis?.cause).toBe('invalid-char');
    expect(!r.ok && r.diagnosis?.positions).toEqual([22]);
  });
  it('mixed case points at the minority case', () => {
    const r = decodeAddress('bc1qw508d6qejxtdg4y5r3zarvaRy0c5xw7Kv8f3t4');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.diagnosis).toMatchObject({ cause: 'mixed-case', positions: [27, 35] });
    expect(r.error).toContain('大小寫混用');
  });
  it('too short and too long are length errors without positions', () => {
    const short = decodeAddress('bc1qw508d6qej');
    expect(!short.ok && short.diagnosis).toMatchObject({ cause: 'length', positions: [] });
    expect(!short.ok && short.error).toContain('長度無效');
    const long = decodeAddress('bc1p' + 'q'.repeat(71));
    expect(!long.ok && long.diagnosis).toMatchObject({ cause: 'length', positions: [] });
  });
  it('a deleted character cannot be located, and says so', () => {
    const a = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
    const r = decodeAddress(a.slice(0, 20) + a.slice(21));
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.kind).toBe('checksum');
    expect(r.diagnosis?.positions.length ?? 0).toBeLessThanOrEqual(2);
    expectNoFix(r, a);
  });
});

describe('Base58Check cannot locate errors', () => {
  it('says so, highlights nothing, and does not print the expected checksum', () => {
    const r = decodeAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.kind).toBe('checksum');
    expect(r.diagnosis).toEqual({
      input: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb',
      positions: [],
      cause: 'base58-checksum',
    });
    expect(r.error).toContain('無法指出是哪個位置打錯');
    expect(r.error).not.toMatch(/[0-9a-f]{8}/);
    expectNoFix(r, '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
  });
  it('a pasted txid is not treated as a mistyped address', () => {
    const r = decodeAddress('0'.repeat(64));
    expect(r.ok).toBe(false);
    expect(!r.ok && r.diagnosis).toBeUndefined();
  });
  it('lists every non-Base58 character', () => {
    const r = decodeAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7Div0Na'.replace('fi', 'fl'));
    expect(!r.ok && r.diagnosis).toMatchObject({ cause: 'invalid-char', positions: [13, 31] });
  });
});
