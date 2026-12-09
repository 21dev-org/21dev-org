/**
 * MuSig2 key aggregation per bip-0327.mediawiki (bitcoin/bips @0eb2775):
 *  - cpoint, line 245; lift_x, lines 237–244
 *  - KeySort, lines 288–292
 *  - KeyAgg / HashKeys / GetSecondKey / KeyAggCoeffInternal, lines 298–337
 *  - ApplyTweak, lines 343–358
 *  - GetXonlyPubkey / GetPlainPubkey, lines 274–282
 */
import { G, N, P, pointAdd, pointMul, big32, toBig, type Pt } from '@/lib/btc-keys';
import { bytesToHex } from '@/lib/sha256';
import { cat } from './Bp4Tx';
import { tagged } from './Bp4Taproot';

type Point = Exclude<Pt, null>;
const md = (a: bigint, m: bigint) => ((a % m) + m) % m;

function powmod(b: bigint, e: bigint, m: bigint) {
  let r = 1n;
  b = md(b, m);
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}

/** lift_x as written in BIP 327 lines 239–244; null = fail. */
function liftX(x: bigint): Point | null {
  if (x > P - 1n) return null;
  const c = md(x * x * x + 7n, P);
  const y0 = powmod(c, (P + 1n) / 4n, P);
  if (c !== md(y0 * y0, P)) return null;
  return { x, y: y0 % 2n === 0n ? y0 : P - y0 };
}

/** cpoint (line 245): 33 bytes, first byte 2 or 3. Returns a reason on failure. */
export function cpoint(pk: Uint8Array): { ok: true; P: Point } | { ok: false; why: string } {
  if (pk.length !== 33) return { ok: false, why: `長度是 ${pk.length} bytes，不是 33` };
  if (pk[0] !== 2 && pk[0] !== 3)
    return {
      ok: false,
      why: `第一個 byte 是 0x${pk[0].toString(16).padStart(2, '0')}，不是 02 或 03`,
    };
  const x = toBig(pk.slice(1));
  if (x > P - 1n) return { ok: false, why: 'x 座標大於 p − 1' };
  const Pt = liftX(x);
  if (!Pt) return { ok: false, why: 'x 座標不在曲線上（lift_x 失敗）' };
  return { ok: true, P: pk[0] === 2 ? Pt : { x: Pt.x, y: P - Pt.y } };
}

export const cbytes = (Q: Point) => cat(new Uint8Array([Q.y % 2n === 0n ? 2 : 3]), big32(Q.x));

function cmp(a: Uint8Array, b: Uint8Array) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] - b[i];
  return a.length - b.length;
}
export const keySort = (pks: Uint8Array[]) => [...pks].sort(cmp);
const eq = (a: Uint8Array, b: Uint8Array) => cmp(a, b) === 0;

export interface KeyAggStep {
  pk: Uint8Array;
  coeff: bigint;
  isSecond: boolean;
}
export interface KeyAggOut {
  L: Uint8Array;
  pk2: Uint8Array;
  steps: KeyAggStep[];
  Q: Point;
  gacc: bigint;
  tacc: bigint;
}
export type KeyAggErr = { ok: false; signer?: number; error: string };

/** KeyAgg (lines 298–310). Signer indices in errors are 0-based, as in the vectors. */
export function keyAgg(pks: Uint8Array[]): ({ ok: true } & KeyAggOut) | KeyAggErr {
  if (pks.length === 0) return { ok: false, error: '至少需要一把公鑰（0 < u）。' };
  const L = tagged('KeyAgg list', cat(...pks));
  const pk2 = pks.find((p) => !eq(p, pks[0])) ?? new Uint8Array(33);
  const steps: KeyAggStep[] = [];
  let Q: Pt = null;
  for (let i = 0; i < pks.length; i++) {
    const c = cpoint(pks[i]);
    if (!c.ok) return { ok: false, signer: i, error: `簽署者 ${i} 的公鑰無效：${c.why}。` };
    const isSecond = eq(pks[i], pk2);
    const coeff = isSecond ? 1n : toBig(tagged('KeyAgg coefficient', cat(L, pks[i]))) % N;
    steps.push({ pk: pks[i], coeff, isSecond });
    Q = pointAdd(Q, pointMul(coeff, c.P));
  }
  if (!Q) return { ok: false, error: '聚合結果 Q 是無窮遠點。' };
  return { ok: true, L, pk2, steps, Q, gacc: 1n, tacc: 0n };
}

/** ApplyTweak (lines 343–358). */
export function applyTweak(
  ctx: { Q: Point; gacc: bigint; tacc: bigint },
  tweak: Uint8Array,
  xonly: boolean
): { ok: true; Q: Point; gacc: bigint; tacc: bigint; g: bigint } | { ok: false; error: string } {
  const g = xonly && ctx.Q.y % 2n !== 0n ? N - 1n : 1n;
  const t = toBig(tweak);
  if (t >= N) return { ok: false, error: 'tweak 必須小於 n。' };
  const gQ = g === 1n ? ctx.Q : { x: ctx.Q.x, y: P - ctx.Q.y };
  const Q = pointAdd(gQ, pointMul(t, G));
  if (!Q) return { ok: false, error: 'tweak 後的結果是無窮遠點。' };
  return { ok: true, Q, g, gacc: md(g * ctx.gacc, N), tacc: md(t + g * ctx.tacc, N) };
}

export const xbytesHex = (Q: Point) => bytesToHex(big32(Q.x));
