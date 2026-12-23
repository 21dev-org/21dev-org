import { describe, it, expect } from 'vitest';
import { inspectPsbt, readPsbtText, multisigOf } from '../src/lib/tools/psbt';
import { decodeTx } from '../src/lib/tools/tx';
import { parseTx } from '../src/components/doc/Bp3Psbt';
import { bytesToHex, hexToBytes, sha256dSync } from '../src/lib/sha256';
import f174 from './fixtures/bip174-vectors.json';
import f370 from './fixtures/bip370-vectors.json';

type V = { group: string; hex: string; case?: string; line: number | null; hexLine: number };
const v174 = f174.vectors as V[];
const v370 = f370.vectors as V[];
const b64 = (hex: string) => Buffer.from(hex, 'hex').toString('base64');
const tag = (v: V) => `${v.line ?? v.hexLine}${v.case ? ' ' + v.case.slice(0, 60) : ''}`;

describe('BIP 174 vectors', () => {
  const parses = v174.filter((v) => v.group !== 'invalid' && v.group !== 'role:extractor');
  for (const v of parses)
    it(`${v.group} ${tag(v)}: parses, hex and Base64 give the same view`, () => {
      const a = inspectPsbt(v.hex);
      const b = inspectPsbt(b64(v.hex));
      expect(a.ok).toBe(true);
      expect(b.ok).toBe(true);
      if (a.ok && b.ok) {
        expect(b.view.enc).toBe('base64');
        expect({ ...b.view, enc: 'hex' }).toEqual(a.view);
        expect(a.view.version).toBe(0);
      }
    });
  for (const v of v174.filter((x) => x.group === 'invalid'))
    it(`invalid ${tag(v)}: rejected`, () => {
      const r = inspectPsbt(v.hex);
      expect(r.ok).toBe(false);
    });
  it('the network-transaction vector is recognised as a raw transaction', () => {
    const r = inspectPsbt(v174[0].hex);
    expect(r.ok === false && r.hint).toBe('raw-tx');
    const ex = v174.find((v) => v.group === 'role:extractor')!;
    const e = inspectPsbt(ex.hex);
    expect(e.ok === false && e.hint).toBe('raw-tx');
  });
  it('Base64 matches the string printed in BIP 174 for the Creator example', () => {
    // bip-0174.mediawiki line 775 starts with this Base64 string
    expect(b64(v174.find((v) => v.group === 'role:creator')!.hex)).toMatch(
      /^cHNidP8BAJoCAAAAAljoeiG1ba8MI76OcHBFbDNvfLqlyHV5JPVFiHuyq911AAAAAAD/
    );
  });
  it('Base64 survives a URL that turned + into spaces, and inner line breaks', () => {
    const v = v174.find((x) => x.group === 'role:signer1')!;
    const s = b64(v.hex);
    expect(s).toContain('+');
    const mangled = s.replace(/\+/g, ' ').replace(/(.{60})/g, '$1\n');
    const r = readPsbtText(mangled);
    expect(r.ok && bytesToHex(r.bytes)).toBe(v.hex);
  });
});

describe('BIP 174 role walk-through (Creator → Extractor)', () => {
  const by = (g: string) => inspectPsbt(v174.find((v) => v.group === g)!.hex);
  it('Creator: no UTXOs yet, so no fee', () => {
    const r = by('role:creator');
    expect(r.ok && r.view.fee).toBe(null);
    expect(r.ok && r.view.feeNote).toMatch(/算不出手續費/);
    // outputs listed in the BIP: 1.49990000 + 1.00000000
    expect(r.ok && r.view.outTotal).toBe(249_990_000n);
  });
  it('Updater: both UTXOs present → fee', () => {
    const r = by('role:updater');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.view.inputs.map((i) => i.utxo?.source)).toEqual(['non-witness', 'witness']);
    expect(r.view.inputs.every((i) => !i.utxoMismatch)).toBe(true);
    expect(r.view.fee).toBe(r.view.inTotal! - r.view.outTotal);
    expect(r.view.fee).toBe(10_000n);
  });
  it('Signers and Combiner: signature counts grow, the 2-of-2 is recognised', () => {
    const s1 = by('role:signer1');
    const c = by('role:combiner');
    expect(s1.ok && s1.view.inputs.map((i) => [i.status, i.sigs])).toEqual([
      ['signed', 1],
      ['signed', 1],
    ]);
    expect(c.ok && c.view.inputs.map((i) => i.sigs)).toEqual([2, 2]);
    expect(c.ok && c.view.inputs.map((i) => i.multisig)).toEqual([
      { m: 2, n: 2 },
      { m: 2, n: 2 },
    ]);
  });
  it('Finalizer: the computed final size equals the Extractor transaction', () => {
    const f = by('role:finalizer');
    const ex = decodeTx(v174.find((v) => v.group === 'role:extractor')!.hex);
    expect(f.ok && f.view.inputs.every((i) => i.status === 'final')).toBe(true);
    expect(f.ok && f.view.final).toEqual({
      txid: ex.txid,
      size: ex.size,
      weight: ex.weight,
      vsize: ex.vsize,
    });
    // input 0 is P2PKH: its scriptSig is part of the txid, so the unsigned txid differs
    expect(f.ok && f.view.txid).not.toBe(ex.txid);
  });
});

describe('BIP 370 vectors', () => {
  for (const v of v370.filter((x) => x.group === 'invalid'))
    it(`invalid ${tag(v)}: rejected`, () => {
      expect(inspectPsbt(v.hex).ok).toBe(false);
    });
  for (const v of v370.filter((x) => x.group === 'valid'))
    it(`valid ${tag(v)}: parses as v2`, () => {
      const r = inspectPsbt(v.hex);
      expect(r.ok && r.view.version).toBe(2);
    });
  for (const v of v370.filter((x) => x.group.startsWith('locktime:')))
    it(`${v.group} ${tag(v)}: lock time`, () => {
      const r = inspectPsbt(v.hex);
      const want = v.group.slice(9);
      expect(r.ok && r.view.locktime).toBe(want === 'none' ? null : Number(want));
    });
  it('PSBT_IN_PREVIOUS_TXID is shown in display byte order (matches the NON_WITNESS_UTXO txid)', () => {
    const withPrev = v370
      .filter((x) => x.group === 'valid')
      .map((x) => inspectPsbt(x.hex))
      .filter((r) => r.ok && r.view.inputs[0].utxo?.source === 'non-witness');
    expect(withPrev.length).toBeGreaterThan(5);
    for (const r of withPrev) expect(r.ok && r.view.inputs[0].utxoMismatch).toBeFalsy();
  });
  it('a v2 txid rebuilt from the fields equals the same transaction serialized by hand', () => {
    // 370:306 carries a v0 unsigned tx with the same input, sequence, version and locktime as
    // 370:412; only output #1's script differs. Patch that script in the real bytes and hash.
    const v0hex = v370.find((x) => x.line === 306)!.hex;
    const b = hexToBytes(v0hex);
    const len = b[7]; // 70736274ff 01 00 <len>
    const patched = bytesToHex(b.slice(8, 8 + len)).replace(
      'a07dac8ab6ca942d379ed795f835ba71c9cc6885',
      '4dd193ac964a56ac1b9e1cca8454fe2f474f8513'
    );
    const unsigned = hexToBytes(patched);
    expect(parseTx(unsigned).ok).toBe(true);
    const v0txid = bytesToHex(sha256dSync(unsigned).reverse());
    const r = inspectPsbt(v370.find((x) => x.line === 412)!.hex);
    expect(r.ok && r.view.txid).toBe(v0txid);
  });
});

describe('field decoding', () => {
  it('names every known field and decodes BIP 32 origins', () => {
    const r = inspectPsbt(v174.find((v) => v.group === 'role:updater')!.hex);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const names = r.view.inputs.flatMap((i) => i.fields.map((f) => f.name));
    expect(names).toContain('PSBT_IN_NON_WITNESS_UTXO');
    expect(names).toContain('PSBT_IN_WITNESS_UTXO');
    expect(names).toContain('PSBT_IN_BIP32_DERIVATION');
    const d = r.view.inputs[0].fields.find((f) => f.name === 'PSBT_IN_BIP32_DERIVATION')!;
    expect(d.decoded[1]).toMatch(/^指紋 d90c6a4f，路徑 m\/0h\/0h\/\dh$/);
  });
  it('global xpub is shown as Base58', () => {
    const r = inspectPsbt(v174.find((v) => v.case === 'PSBT with `PSBT_GLOBAL_XPUB`.')!.hex);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const x = r.view.global.find((f) => f.name === 'PSBT_GLOBAL_XPUB')!;
    expect(x.decoded[0]).toMatch(/^擴展公鑰 [xt]pub[1-9A-HJ-NP-Za-km-z]{100,}$/);
  });
  it('multisigOf reads OP_m … OP_n OP_CHECKMULTISIG only', () => {
    const k = '21' + '02' + '11'.repeat(32);
    expect(multisigOf(`52${k}${k}52ae`)).toEqual({ m: 2, n: 2 });
    expect(multisigOf(`52${k}${k}53ae`)).toBeUndefined();
  });
});
