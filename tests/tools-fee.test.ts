import { describe, it, expect } from 'vitest';
import {
  estimate,
  feeFor,
  parseSpec,
  formatSpec,
  type FeeOptions,
  type InputSpec,
  type OutputSpec,
} from '../src/lib/tools/fee';
import { decodeTx } from '../src/lib/tools/tx';
import { sampleTxs } from '../src/lib/tools/samples';

const WORST: FeeOptions = { ecdsa: 72, schnorr: 64 };
const LOWR: FeeOptions = { ecdsa: 71, schnorr: 64 };

/* A dummy serializer, independent of fee.ts: builds real transaction bytes
   with filler signatures and keys, which the decoder then measures. */
const hx = (n: number, byte = 'ab') => byte.repeat(n);
const csz = (n: number) =>
  n < 0xfd
    ? n.toString(16).padStart(2, '0')
    : 'fd' + (n & 0xff).toString(16).padStart(2, '0') + (n >> 8).toString(16).padStart(2, '0');
const push = (h: string) => {
  const n = h.length / 2;
  if (n <= 75) return csz(n) + h;
  if (n <= 255) return '4c' + n.toString(16).padStart(2, '0') + h;
  return (
    '4d' + (n & 0xff).toString(16).padStart(2, '0') + (n >> 8).toString(16).padStart(2, '0') + h
  );
};
const item = (h: string) => csz(h.length / 2) + h;
const opN = (k: number) =>
  k <= 16 ? (0x50 + k).toString(16) : '01' + k.toString(16).padStart(2, '0');

function build(ins: InputSpec[], outs: OutputSpec[], o: FeeOptions): string {
  const vin: string[] = [];
  const wit: string[] = [];
  const sig = hx(o.ecdsa);
  const pub = '02' + hx(32);
  for (const s of ins)
    for (let c = 0; c < s.count; c++) {
      const outpoint = hx(32, '11') + '00000000';
      let ss = '';
      let w: string[] = [];
      if (s.type === 'p2pkh') ss = push(sig) + push(pub);
      if (s.type === 'p2sh-p2wpkh') ss = push('0014' + hx(20));
      if (s.type === 'p2sh-p2wpkh' || s.type === 'p2wpkh') w = [sig, pub];
      if (s.type === 'p2wsh-multi') {
        const script = opN(s.m!) + Array(s.n!).fill(push(pub)).join('') + opN(s.n!) + 'ae';
        w = ['', ...Array(s.m!).fill(sig), script];
      }
      if (s.type === 'p2tr') w = [hx(o.schnorr)];
      vin.push(outpoint + item(ss) + 'ffffffff');
      wit.push(csz(w.length) + w.map(item).join(''));
    }
  const vout: string[] = [];
  const spk: Record<string, string> = {
    p2pkh: '76a914' + hx(20) + '88ac',
    p2sh: 'a914' + hx(20) + '87',
    p2wpkh: '0014' + hx(20),
    p2wsh: '0020' + hx(32),
    p2tr: '5120' + hx(32),
  };
  for (const s of outs)
    for (let c = 0; c < s.count; c++) {
      const script =
        s.type === 'op_return' ? '6a' + (s.data ? push(hx(s.data, 'cd')) : '') : spk[s.type];
      vout.push('0000000000000000' + item(script));
    }
  const segwit = wit.some((w) => w !== '00');
  return (
    '02000000' +
    (segwit ? '0001' : '') +
    csz(vin.length) +
    vin.join('') +
    csz(vout.length) +
    vout.join('') +
    (segwit ? wit.join('') : '') +
    '00000000'
  );
}

describe('known sizes (derived from BIP 141 weight and the serialization)', () => {
  it('1-in-2-out P2WPKH: 562 WU = 140.5 vB → 141 vB (72-byte signature)', () => {
    const e = estimate([{ type: 'p2wpkh', count: 1 }], [{ type: 'p2wpkh', count: 2 }], WORST);
    expect(e.base).toBe(113);
    expect(e.witness).toBe(110);
    expect(e.weight).toBe(562);
    expect(e.vsize).toBe(141);
    // with a low-R 71-byte signature: 561 WU, still 141 vB
    expect(
      estimate([{ type: 'p2wpkh', count: 1 }], [{ type: 'p2wpkh', count: 2 }], LOWR).weight
    ).toBe(561);
  });
  it('1-in-1-out P2TR key path: 444 WU = 111 vB', () => {
    const e = estimate([{ type: 'p2tr', count: 1 }], [{ type: 'p2tr', count: 1 }], WORST);
    expect(e.weight).toBe(444);
    expect(e.vsize).toBe(111);
  });
  it('per-input weights: P2PKH 592, P2SH-P2WPKH 364, P2WPKH 272, P2TR 230, P2WSH 2-of-3 418', () => {
    const w = (s: InputSpec) => {
      const e = estimate([s], [], WORST);
      return e.weight - estimate([], [], WORST).weight - (e.segwit ? 2 : 0);
    };
    expect(w({ type: 'p2pkh', count: 1 })).toBe(592); // 148 vB
    expect(w({ type: 'p2sh-p2wpkh', count: 1 })).toBe(364); // 91 vB
    expect(w({ type: 'p2wpkh', count: 1 })).toBe(272); // 68 vB
    expect(w({ type: 'p2tr', count: 1 })).toBe(230); // 57.5 vB
    expect(w({ type: 'p2wsh-multi', count: 1, m: 2, n: 3 })).toBe(418); // 104.5 vB
  });
});

describe('formula equals the weight of a serialized transaction', () => {
  const inputs: InputSpec[] = [
    { type: 'p2pkh', count: 1 },
    { type: 'p2sh-p2wpkh', count: 1 },
    { type: 'p2wpkh', count: 1 },
    { type: 'p2wsh-multi', count: 1, m: 2, n: 3 },
    { type: 'p2wsh-multi', count: 1, m: 1, n: 1 },
    { type: 'p2wsh-multi', count: 1, m: 3, n: 8 }, // witnessScript 275 bytes: 3-byte length
    { type: 'p2wsh-multi', count: 1, m: 17, n: 20 }, // OP_17 / OP_20 need a push
    { type: 'p2tr', count: 1 },
  ];
  const outputs: OutputSpec[] = [
    { type: 'p2pkh', count: 1 },
    { type: 'p2sh', count: 1 },
    { type: 'p2wpkh', count: 1 },
    { type: 'p2wsh', count: 1 },
    { type: 'p2tr', count: 1 },
    { type: 'op_return', count: 1, data: 0 },
    { type: 'op_return', count: 1, data: 40 },
    { type: 'op_return', count: 1, data: 80 },
  ];
  for (const o of [WORST, LOWR, { ecdsa: 72, schnorr: 65 } as FeeOptions])
    for (const i of inputs)
      for (const out of outputs)
        it(`${formatSpec([i], [out])} (ECDSA ${o.ecdsa}, Schnorr ${o.schnorr})`, () => {
          const tx = decodeTx(build([i], [out], o));
          const e = estimate([i], [out], o);
          expect(e.weight).toBe(tx.weight);
          expect(e.size).toBe(tx.size);
          expect(e.vsize).toBe(tx.vsize);
        });
  it('mixed legacy and segwit inputs, many outputs', () => {
    const ins: InputSpec[] = [
      { type: 'p2pkh', count: 2 },
      { type: 'p2tr', count: 3 },
      { type: 'p2wpkh', count: 1 },
    ];
    const outs: OutputSpec[] = [{ type: 'p2wpkh', count: 260 }]; // output count needs 3 bytes
    const tx = decodeTx(build(ins, outs, WORST));
    expect(estimate(ins, outs, WORST).weight).toBe(tx.weight);
  });
  it('legacy only: no marker or flag', () => {
    const ins: InputSpec[] = [{ type: 'p2pkh', count: 2 }];
    const outs: OutputSpec[] = [{ type: 'p2pkh', count: 2 }];
    const tx = decodeTx(build(ins, outs, WORST));
    const e = estimate(ins, outs, WORST);
    expect(tx.segwit).toBe(false);
    expect(e.segwit).toBe(false);
    expect(e.weight).toBe(tx.weight);
  });
});

describe('real mainnet transactions (weights pinned in tests/tools-tx.test.ts)', () => {
  it('Taproot activation block: 1 P2WPKH in (71-byte sig) → OP_RETURN 22 bytes + P2TR = 617 WU', () => {
    const s = sampleTxs.find((x) => x.id === 'segwit')!;
    const e = estimate(
      [{ type: 'p2wpkh', count: 1 }],
      [
        { type: 'op_return', count: 1, data: 22 },
        { type: 'p2tr', count: 1 },
      ],
      LOWR
    );
    expect(e.weight).toBe(decodeTx(s.hex).weight);
    expect(e.weight).toBe(617);
  });
  it('first key-path spend: 1 P2TR in (64-byte sig) → OP_RETURN 47 bytes + P2TR = 676 WU', () => {
    const s = sampleTxs.find((x) => x.id === 'taproot')!;
    const e = estimate(
      [{ type: 'p2tr', count: 1 }],
      [
        { type: 'op_return', count: 1, data: 47 },
        { type: 'p2tr', count: 1 },
      ],
      WORST
    );
    expect(e.weight).toBe(decodeTx(s.hex).weight);
    expect(e.weight).toBe(676);
  });
});

describe('fee and ?q=', () => {
  it('fee rounds up and survives decimal rates', () => {
    expect(feeFor(141, 1)).toBe(141);
    expect(feeFor(141, 2.5)).toBe(353); // 352.5 → 353
    expect(feeFor(100, 2.3)).toBe(230); // not 229 from floating point
    expect(feeFor(111, 0.1)).toBe(12);
  });
  it('parses and formats the share syntax', () => {
    const p = parseSpec('2 p2wpkh, p2wsh-2of3 > p2tr, op_return-40 @ 5');
    expect(p).toEqual({
      ins: [
        { type: 'p2wpkh', count: 2 },
        { type: 'p2wsh-multi', count: 1, m: 2, n: 3 },
      ],
      outs: [
        { type: 'p2tr', count: 1 },
        { type: 'op_return', count: 1, data: 40 },
      ],
      rate: 5,
    });
    expect(parseSpec(formatSpec(p!.ins, p!.outs, p!.rate))).toEqual(p);
    expect(parseSpec('p2wpkh')).toBeNull();
    expect(parseSpec('p2wsh-4of3 > p2tr')).toBeNull();
    expect(parseSpec('p2xyz > p2tr')).toBeNull();
  });
});
