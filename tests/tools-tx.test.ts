import { describe, it, expect } from 'vitest';
import { sampleTxs } from '../src/lib/tools/samples';
import {
  classifyScript,
  decodeTx,
  describeLocktime,
  describeSequence,
  describeWitness,
} from '../src/lib/tools/tx';
import bip143 from './fixtures/bip143-examples.json';

// size / weight as reported by mempool.space /api/tx/<txid> (2026-12-23)
const expected: Record<string, { size: number; weight: number; wtxidDiffers: boolean }> = {
  legacy: { size: 275, weight: 1100, wtxidDiffers: false },
  segwit: { size: 236, weight: 617, wtxidDiffers: true },
  taproot: { size: 220, weight: 676, wtxidDiffers: true },
};

describe('sample transactions', () => {
  for (const s of sampleTxs) {
    it(`${s.id}: txid recomputed from the hex matches ${s.txid.slice(0, 12)}…`, () => {
      const tx = decodeTx(s.hex);
      expect(tx.txid).toBe(s.txid);
      expect(tx.size).toBe(expected[s.id].size);
      expect(tx.weight).toBe(expected[s.id].weight);
      expect(tx.vsize).toBe(Math.ceil(expected[s.id].weight / 4));
      expect(tx.wtxid !== tx.txid).toBe(expected[s.id].wtxidDiffers);
    });
  }

  it('legacy sample: 10 BTC P2PK output, nSequence final', () => {
    const tx = decodeTx(sampleTxs[0].hex);
    expect(tx.segwit).toBe(false);
    expect(tx.outputs[0].value).toBe(1_000_000_000n);
    expect(classifyScript(tx.outputs[0].scriptPubKey)).toBe('p2pk');
    expect(describeSequence(tx.inputs[0].sequence, tx.version)[0]).toContain('最終值');
  });

  it('segwit sample: P2WPKH witness, creates a P2TR output', () => {
    const tx = decodeTx(sampleTxs[1].hex);
    expect(tx.inputs[0].witness).toHaveLength(2);
    expect(describeWitness(tx.inputs[0].witness)).toContain('P2WPKH');
    expect(tx.outputs.map((o) => classifyScript(o.scriptPubKey))).toEqual(['op_return', 'p2tr']);
    expect(tx.locktime).toBe(709631);
  });

  it('taproot sample spends the segwit sample output 1 with a 64-byte key-path signature', () => {
    const tx = decodeTx(sampleTxs[2].hex);
    expect(tx.inputs[0].prevTxid).toBe(sampleTxs[1].txid);
    expect(tx.inputs[0].vout).toBe(1);
    expect(tx.inputs[0].witness).toHaveLength(1);
    expect(tx.inputs[0].witness[0].length).toBe(128);
    expect(describeWitness(tx.inputs[0].witness)).toContain('key-path');
    expect(describeSequence(tx.inputs[0].sequence, tx.version)[0]).toContain('BIP 125');
    expect(describeLocktime(tx.locktime, tx.inputs)).toContain('709,632');
  });
});

describe('BIP 143 unsigned example parses as legacy serialization', () => {
  it('parses', () => {
    const tx = decodeTx((bip143 as { sighash: { tx: string }[] }).sighash[0].tx);
    expect(tx.inputs).toHaveLength(2);
    expect(tx.outputs).toHaveLength(2);
    expect(tx.locktime).toBe(17);
  });
});

describe('malformed input', () => {
  it('rejects truncation and trailing bytes', () => {
    const h = sampleTxs[2].hex;
    expect(() => decodeTx(h.slice(0, -2))).toThrow();
    expect(() => decodeTx(h + '00')).toThrow(/多出/);
    expect(() => decodeTx('zz')).toThrow();
    expect(() => decodeTx('abc')).toThrow(/奇數/);
  });
  it('relative lock-time decoding (BIP 68)', () => {
    expect(describeSequence(144, 2).join('')).toContain('144 個區塊');
    expect(describeSequence(0x00400000 | 10, 2).join('')).toContain('10 × 512 秒');
    expect(describeSequence(144, 1).join('')).not.toContain('BIP 68');
  });
});
