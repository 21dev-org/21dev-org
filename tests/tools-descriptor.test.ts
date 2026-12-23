import { describe, it, expect } from 'vitest';
import {
  bracketError,
  checkChecksum,
  checkDescriptor,
  deriveOutputs,
  expandMultipath,
} from '../src/lib/tools/descriptor';
import fx380 from './fixtures/bip380-descriptor-vectors.json';
import fx386 from './fixtures/bip386-387-389-descriptor-vectors.json';

type V = { bip: number; line: number; kind: string; s: string; note: string; scripts?: unknown };
const v380 = fx380.vectors as V[];
const v386 = fx386.vectors as (V & { scripts?: string[]; expands?: string[] })[];

describe('BIP 380 checksum vectors', () => {
  const want: Record<string, string> = {
    'Valid checksum': 'ok',
    'No checksum': 'missing',
    'Missing checksum': 'malformed',
    'Too long checksum (9 chars)': 'malformed',
    'Too short checksum (7 chars)': 'malformed',
    'Error in payload': 'wrong',
    'Error in checksum': 'malformed',
    'Invalid characters in payload': 'bad-char',
  };
  for (const v of v380.filter((x) => x.kind === 'checksum')) {
    it(`380:${v.line} ${v.note}`, () => {
      expect(checkChecksum(v.s).state).toBe(want[v.note]);
    });
  }
  it('a wrong checksum reports the correct one', () => {
    const c = checkChecksum('raw(deedbeef)#89f8spxm');
    expect(c.state).toBe('wrong');
    if (c.state === 'wrong') expect(checkChecksum(`raw(deedbeef)#${c.expected}`).state).toBe('ok');
  });
  it('the checksum is checked even when the structure is unknown', () => {
    const r = checkDescriptor('raw(deadbeef)#89f8spxm');
    expect(r.checksum.state).toBe('ok');
    expect(r.status).toBe('valid');
  });
});

describe('BIP 380 key expression vectors (wrapped in pk())', () => {
  for (const v of v380.filter((x) => x.kind === 'key-valid'))
    it(`380:${v.line} valid: ${v.note}`, () => {
      const r = checkDescriptor(`pk(${v.s})`);
      expect(r.error?.message).toBeUndefined();
      expect(r.status).toBe('valid');
      expect(r.keys).toHaveLength(1);
    });
  for (const v of v380.filter((x) => x.kind === 'key-invalid'))
    it(`380:${v.line} invalid: ${v.note}`, () => {
      const r = checkDescriptor(`pk(${v.s})`);
      expect(r.status).toBe('invalid');
      expect(['key', 'rule']).toContain(r.error?.code);
    });
});

describe('BIP 381–385 descriptor vectors', () => {
  for (const v of v380.filter((x) => x.bip > 380 && x.kind === 'valid'))
    it(`${v.bip}:${v.line} valid → scripts match`, async () => {
      const r = checkDescriptor(v.s);
      expect(r.error?.message).toBeUndefined();
      expect(r.status).toBe('valid');
      const scripts = v.scripts as string[][];
      for (const [i, want] of scripts.entries()) {
        const d = await deriveOutputs(r, 0, i);
        expect(d.ok).toBe(true);
        if (d.ok) expect(d.outs.map((o) => o.spk)).toEqual(want);
      }
    });
  for (const v of v380.filter((x) => x.bip > 380 && x.kind === 'invalid'))
    it(`${v.bip}:${v.line} invalid: ${v.note}`, () => {
      expect(checkDescriptor(v.s).status).toBe('invalid');
    });
});

describe('BIP 386 tr() vectors', () => {
  const valid = v386.filter((x) => x.bip === 386 && x.kind === 'valid');
  for (const v of valid)
    it(`386:${v.line} valid${v.scripts?.length ? ' → scripts match' : ' (no script listed: accept only)'}`, async () => {
      const r = checkDescriptor(v.s);
      expect(r.error?.message).toBeUndefined();
      expect(r.status).toBe('valid');
      expect(r.top).toBe('tr');
      for (const [i, want] of (v.scripts ?? []).entries()) {
        const d = await deriveOutputs(r, 0, i);
        expect(d.ok && d.outs[0].spk).toBe(want);
      }
    });
  const code: Record<number, string> = {
    104: 'tr-key',
    105: 'tr-key',
    106: 'context',
    107: 'context',
  };
  for (const v of v386.filter((x) => x.bip === 386 && x.kind === 'invalid'))
    it(`386:${v.line} invalid: ${v.note}`, () => {
      const r = checkDescriptor(v.s);
      expect(r.status).toBe('invalid');
      expect(r.error?.code).toBe(code[v.line]);
    });
});

describe('BIP 387 multi_a() vectors', () => {
  for (const v of v386.filter((x) => x.bip === 387 && x.kind === 'valid'))
    it(`387:${v.line} valid → scripts match`, async () => {
      const r = checkDescriptor(v.s);
      expect(r.error?.message).toBeUndefined();
      expect(r.status).toBe('valid');
      expect(v.scripts?.length).toBeGreaterThan(0);
      for (const [i, want] of (v.scripts ?? []).entries()) {
        const d = await deriveOutputs(r, 0, i);
        expect(d.ok && d.outs[0].spk).toBe(want);
      }
    });
  const code: Record<number, string> = {
    84: 'context',
    85: 'context',
    86: 'context',
    87: 'threshold',
    88: 'threshold',
    89: 'tr-key',
    90: 'threshold',
  };
  for (const v of v386.filter((x) => x.bip === 387 && x.kind === 'invalid'))
    it(`387:${v.line} invalid: ${v.note}`, () => {
      const r = checkDescriptor(v.s);
      expect(r.status).toBe('invalid');
      expect(r.error?.code).toBe(code[v.line]);
    });
});

describe('BIP 389 multipath vectors', () => {
  for (const v of v386.filter((x) => x.bip === 389 && x.kind === 'valid'))
    it(`389:${v.line} valid → expands into the listed descriptors`, async () => {
      const r = checkDescriptor(v.s);
      expect(r.error?.message).toBeUndefined();
      expect(r.status).toBe('valid');
      expect(r.multipath).toBe(v.expands!.length);
      v.expands!.forEach((e, j) => expect(expandMultipath(r.payload, j)).toBe(e));
      // each expansion is itself valid, and branch j derives what the expansion derives
      for (const [j, e] of v.expands!.entries()) {
        const one = checkDescriptor(e);
        expect(one.status).toBe('valid');
        const a = await deriveOutputs(r, j, 0);
        const b = await deriveOutputs(one, 0, 0);
        expect(a).toEqual(b);
      }
    });
  const code: Record<number, string> = {
    85: 'multipath-multiple',
    86: 'multipath-origin',
    87: 'multipath-length',
    88: 'multipath-length',
    89: 'multipath-empty',
    90: 'multipath-start',
    91: 'multipath-end',
    92: 'multipath-index',
  };
  for (const v of v386.filter((x) => x.bip === 389 && x.kind === 'invalid'))
    it(`389:${v.line} invalid: ${v.note}`, () => {
      const r = checkDescriptor(v.s);
      expect(r.status).toBe('invalid');
      expect(r.error?.code).toBe(code[v.line]);
    });
});

describe('descriptor report', () => {
  it('lists origin, steps, multipath and range for a typical wallet descriptor', () => {
    const d =
      'wpkh([ffffffff/84h/0h/0h]xpub69H7F5d8KSRgmmdJg2KhpAK8SR3DjMwAdkxj3ZuxV27CprR9LgpeyGmXUbC6wb7ERfvrnKZjXoUmmDznezpbZb7ap6r1D3tgFxHmwMkQTPH/<0;1>/*)';
    const r = checkDescriptor(d);
    expect(r.status).toBe('valid');
    expect(r.type).toBe('P2WPKH');
    expect(r.ranged).toBe(true);
    expect(r.multipath).toBe(2);
    expect(r.keys[0].origin).toEqual({ fp: 'ffffffff', path: '84h/0h/0h' });
    expect(r.keys[0].steps).toBe('/<0;1>/*');
    expect(r.keys[0].multipath).toEqual(['0', '1']);
    expect(r.checksum.state).toBe('missing');
  });
  it('miniscript is "partial", never invalid, and its keys are still listed', () => {
    const r = checkDescriptor(
      'wsh(and_v(v:pk(03a34b99f22c790c4e36b2b3c2c35a36db06226e41c692fc82b8b56ac1c540c5bd),older(144)))'
    );
    expect(r.status).toBe('partial');
    expect(r.keys).toHaveLength(1);
    expect(r.derivable).toBe(false);
  });
  it('a bad key inside miniscript is still caught', () => {
    const r = checkDescriptor('wsh(and_v(v:pk(03a34b99),older(144)))');
    expect(r.status).toBe('invalid');
    expect(r.error?.code).toBe('key');
  });
  it('nested types get a plain label', () => {
    expect(
      checkDescriptor(
        'sh(wpkh(03a34b99f22c790c4e36b2b3c2c35a36db06226e41c692fc82b8b56ac1c540c5bd))'
      ).type
    ).toMatch(/^P2SH-P2WPKH/);
  });
  it('tpub keys give testnet addresses', async () => {
    const r = checkDescriptor(
      'wpkh(tpubD6NzVbkrYhZ4XgiXtGrdW5XDAPFCL9h7we1vwNCpn8tGbBcgfVYjXyhWo4E1xkh56hjod1RhGjxbaTLV3X4FyWuejifB9jusQ46QzG87VKp/0/*)'
    );
    expect(r.net).toBe('testnet');
    const d = await deriveOutputs(r, 0, 0);
    expect(d.ok && d.outs[0].address?.startsWith('tb1q')).toBe(true);
  });
});

describe('unpaired brackets', () => {
  const K = '03a34b99f22c790c4e36b2b3c2c35a36db06226e41c692fc82b8b56ac1c540c5bd';
  it('a missing ) names the ( that is left open', () => {
    const r = checkDescriptor(`wsh(pk(${K})`);
    expect(r.status).toBe('invalid');
    expect(r.error?.code).toBe('syntax');
    expect(r.error?.message).toBe('第 4 個字元的「(」沒有對應的「)」。');
  });
  it('counts every missing ) and points at the innermost open one', () => {
    expect(checkDescriptor(`wsh(multi(1,${K}`).error?.message).toBe(
      '第 10 個字元的「(」沒有對應的「)」（一共少了 2 個右括號）。'
    );
  });
  it('an extra ) is named where it stands', () => {
    expect(checkDescriptor(`wpkh(${K}))`).error?.message).toBe(
      `第 ${K.length + 7} 個字元的「)」前面沒有對應的「(」。`
    );
  });
  it('a } that arrives while a ( is open names both', () => {
    // tr( = 1–3, K = 4–69, ",{" = 70–71, pk( = 72–74, K = 75–140, } = 141
    expect(checkDescriptor(`tr(${K},{pk(${K}}))`).error?.message).toBe(
      '第 141 個字元的「}」出現時，第 74 個字元的「(」還沒有關上。'
    );
  });
  it('balanced input is left to the parser', () => {
    expect(bracketError(`tr(${K},{pk(${K}),{pk(${K}),pk(${K})}})`)).toBeNull();
    expect(checkDescriptor(`wpkh(${K})`).status).toBe('valid');
    // balanced but wrong is still the parser's call: {A} is not a tree (386:37–44)
    expect(checkDescriptor(`tr(${K},{pk(${K})})`).error?.code).toBe('syntax');
  });
});
