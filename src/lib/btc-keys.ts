/**
 * Minimal, dependency-free Bitcoin key → address pipeline for teaching.
 * secp256k1 point math (BigInt, Jacobian coordinates), SHA-256 via
 * WebCrypto, RIPEMD-160, Base58Check, bech32 / bech32m, BIP-340 tagged
 * hashes and the BIP-341 key-path tweak (BIP-86 style, no script tree).
 *
 * NOT constant-time, NOT audited. Learning only — never fund these keys.
 */

export const P = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
export const N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
export const GX = 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n;
export const GY = 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n;

export type Pt = { x: bigint; y: bigint } | null;

const md = (a: bigint, m: bigint = P) => {
  const r = a % m;
  return r >= 0n ? r : r + m;
};

export function modInv(a: bigint, m: bigint = P): bigint {
  let [r0, r1] = [md(a, m), m];
  let [s0, s1] = [1n, 0n];
  while (r1 !== 0n) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  if (r0 !== 1n) throw new Error('not invertible');
  return md(s0, m);
}

/* ---------- Jacobian point arithmetic (a = 0) ---------- */
type J = [bigint, bigint, bigint]; // Z = 0 → infinity

function jDouble([X, Y, Z]: J): J {
  if (Y === 0n || Z === 0n) return [0n, 1n, 0n];
  const YY = md(Y * Y);
  const S = md(4n * X * YY);
  const M = md(3n * X * X);
  const X3 = md(M * M - 2n * S);
  const Y3 = md(M * (S - X3) - 8n * YY * YY);
  const Z3 = md(2n * Y * Z);
  return [X3, Y3, Z3];
}

function jAdd(p: J, q: J): J {
  if (p[2] === 0n) return q;
  if (q[2] === 0n) return p;
  const [X1, Y1, Z1] = p;
  const [X2, Y2, Z2] = q;
  const Z1Z1 = md(Z1 * Z1);
  const Z2Z2 = md(Z2 * Z2);
  const U1 = md(X1 * Z2Z2);
  const U2 = md(X2 * Z1Z1);
  const S1 = md(Y1 * Z2 * Z2Z2);
  const S2 = md(Y2 * Z1 * Z1Z1);
  if (U1 === U2) return S1 === S2 ? jDouble(p) : [0n, 1n, 0n];
  const H = md(U2 - U1);
  const R = md(S2 - S1);
  const HH = md(H * H);
  const HHH = md(H * HH);
  const V = md(U1 * HH);
  const X3 = md(R * R - HHH - 2n * V);
  const Y3 = md(R * (V - X3) - S1 * HHH);
  const Z3 = md(H * Z1 * Z2);
  return [X3, Y3, Z3];
}

const toJ = (p: Pt): J => (p ? [p.x, p.y, 1n] : [0n, 1n, 0n]);
function fromJ([X, Y, Z]: J): Pt {
  if (Z === 0n) return null;
  const zi = modInv(Z);
  const zi2 = md(zi * zi);
  return { x: md(X * zi2), y: md(Y * zi2 * zi) };
}

export const G: Pt = { x: GX, y: GY };

export function pointMul(k: bigint, p: Pt = G): Pt {
  let R: J = [0n, 1n, 0n];
  let A = toJ(p);
  let e = md(k, N);
  while (e > 0n) {
    if (e & 1n) R = jAdd(R, A);
    A = jDouble(A);
    e >>= 1n;
  }
  return fromJ(R);
}

export const pointAdd = (a: Pt, b: Pt): Pt => fromJ(jAdd(toJ(a), toJ(b)));

/* ---------- byte helpers ---------- */
export const hex = (b: Uint8Array) =>
  Array.from(b, (v) => v.toString(16).padStart(2, '0')).join('');
export function fromHex(h: string): Uint8Array {
  const s = h.replace(/^0x/i, '').replace(/\s+/g, '');
  if (s.length % 2 || /[^0-9a-f]/i.test(s)) throw new Error('bad hex');
  const out = new Uint8Array(s.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
  return out;
}
export const big32 = (n: bigint) => fromHex(n.toString(16).padStart(64, '0'));
export const toBig = (b: Uint8Array) => BigInt('0x' + (hex(b) || '0'));
export function concat(...arrs: Uint8Array[]) {
  const out = new Uint8Array(arrs.reduce((s, a) => s + a.length, 0));
  let o = 0;
  for (const a of arrs) {
    out.set(a, o);
    o += a.length;
  }
  return out;
}

export function compressPub(p: Pt): Uint8Array {
  if (!p) throw new Error('infinity');
  return concat(new Uint8Array([p.y & 1n ? 3 : 2]), big32(p.x));
}
export function uncompressPub(p: Pt): Uint8Array {
  if (!p) throw new Error('infinity');
  return concat(new Uint8Array([4]), big32(p.x), big32(p.y));
}

/* ---------- hashes ---------- */
export async function sha256(b: Uint8Array): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', b as BufferSource));
}

export async function taggedHash(tag: string, msg: Uint8Array) {
  const th = await sha256(new TextEncoder().encode(tag));
  return sha256(concat(th, th, msg));
}

// RIPEMD-160 (straightforward port of the reference description)
const RL = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2,
  14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3,
  7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
];
const RR = [
  5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4,
  9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2,
  13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
];
const SL = [
  11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9,
  11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9,
  8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
];
const SR = [
  8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7,
  6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6,
  14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
];
const KL = [0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e];
const KR = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000];
const rotl = (x: number, n: number) => (x << n) | (x >>> (32 - n));
function f(j: number, x: number, y: number, z: number) {
  if (j < 16) return x ^ y ^ z;
  if (j < 32) return (x & y) | (~x & z);
  if (j < 48) return (x | ~y) ^ z;
  if (j < 64) return (x & z) | (y & ~z);
  return x ^ (y | ~z);
}

export function ripemd160(msg: Uint8Array): Uint8Array {
  const ml = msg.length;
  const padLen = ((ml + 9 + 63) >> 6) << 6;
  const buf = new Uint8Array(padLen);
  buf.set(msg);
  buf[ml] = 0x80;
  const dv = new DataView(buf.buffer);
  const bits = ml * 8;
  dv.setUint32(padLen - 8, bits >>> 0, true);
  dv.setUint32(padLen - 4, Math.floor(bits / 0x100000000), true);
  let h0 = 0x67452301,
    h1 = 0xefcdab89,
    h2 = 0x98badcfe,
    h3 = 0x10325476,
    h4 = 0xc3d2e1f0;
  const X = new Array<number>(16);
  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) X[i] = dv.getUint32(off + i * 4, true);
    let al = h0,
      bl = h1,
      cl = h2,
      dl = h3,
      el = h4;
    let ar = h0,
      br = h1,
      cr = h2,
      dr = h3,
      er = h4;
    for (let j = 0; j < 80; j++) {
      const r = j >> 4;
      let t = (rotl((al + f(j, bl, cl, dl) + X[RL[j]] + KL[r]) | 0, SL[j]) + el) | 0;
      al = el;
      el = dl;
      dl = rotl(cl, 10);
      cl = bl;
      bl = t;
      t = (rotl((ar + f(79 - j, br, cr, dr) + X[RR[j]] + KR[r]) | 0, SR[j]) + er) | 0;
      ar = er;
      er = dr;
      dr = rotl(cr, 10);
      cr = br;
      br = t;
    }
    const t = (h1 + cl + dr) | 0;
    h1 = (h2 + dl + er) | 0;
    h2 = (h3 + el + ar) | 0;
    h3 = (h4 + al + br) | 0;
    h4 = (h0 + bl + cr) | 0;
    h0 = t;
  }
  const out = new Uint8Array(20);
  const odv = new DataView(out.buffer);
  [h0, h1, h2, h3, h4].forEach((h, i) => odv.setUint32(i * 4, h >>> 0, true));
  return out;
}

export async function hash160(b: Uint8Array) {
  return ripemd160(await sha256(b));
}

/* ---------- Base58Check ---------- */
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export function base58(b: Uint8Array): string {
  let n = toBig(b);
  let s = '';
  while (n > 0n) {
    s = B58[Number(n % 58n)] + s;
    n /= 58n;
  }
  for (const v of b) {
    if (v !== 0) break;
    s = '1' + s;
  }
  return s;
}
export async function base58check(payload: Uint8Array) {
  const c = (await sha256(await sha256(payload))).slice(0, 4);
  return base58(concat(payload, c));
}

/* ---------- bech32 / bech32m (BIP-173 / BIP-350) ---------- */
const CS = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function polymod(values: number[]) {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const b = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) if ((b >>> i) & 1) chk ^= GEN[i];
  }
  return chk >>> 0;
}
const hrpExpand = (hrp: string) => [
  ...Array.from(hrp, (c) => c.charCodeAt(0) >> 5),
  0,
  ...Array.from(hrp, (c) => c.charCodeAt(0) & 31),
];
function convertBits(data: Uint8Array, from: number, to: number) {
  let acc = 0;
  let bits = 0;
  const out: number[] = [];
  const maxv = (1 << to) - 1;
  for (const v of data) {
    acc = (acc << from) | v;
    bits += from;
    while (bits >= to) {
      bits -= to;
      out.push((acc >> bits) & maxv);
    }
  }
  if (bits > 0) out.push((acc << (to - bits)) & maxv);
  return out;
}
export function segwitAddress(hrp: string, version: number, program: Uint8Array) {
  const data = [version, ...convertBits(program, 8, 5)];
  const constVal = version === 0 ? 1 : 0x2bc830a3;
  const pm = polymod([...hrpExpand(hrp), ...data, 0, 0, 0, 0, 0, 0]) ^ constVal;
  const chk = Array.from({ length: 6 }, (_, i) => (pm >>> (5 * (5 - i))) & 31);
  return hrp + '1' + [...data, ...chk].map((d) => CS[d]).join('');
}

/* ---------- Taproot (BIP-341 key-path only, no script tree) ---------- */
/** lift_x: even-Y point with this x coordinate */
export function liftX(x: bigint): Pt {
  // BIP-340 lift_x: fail if x ≥ p
  if (x < 0n || x >= P) throw new Error('x not in field');
  const c = md(x * x * x + 7n);
  let y = 1n;
  let b = c;
  let e = (P + 1n) / 4n;
  while (e > 0n) {
    if (e & 1n) y = md(y * b);
    b = md(b * b);
    e >>= 1n;
  }
  if (md(y * y) !== c) throw new Error('x not on curve');
  return { x, y: y & 1n ? P - y : y };
}

export async function taprootOutputKey(pub: Pt) {
  if (!pub) throw new Error('infinity');
  const internal = liftX(pub.x);
  const tweak = toBig(await taggedHash('TapTweak', big32(pub.x)));
  if (tweak >= N) throw new Error('tweak out of range');
  const Q = pointAdd(internal, pointMul(tweak, G));
  return { internal, tweak, Q };
}

/* ---------- full pipeline ---------- */
export type Pipeline = {
  priv: bigint;
  pub: { x: bigint; y: bigint };
  compressed: Uint8Array;
  uncompressed: Uint8Array;
  sha: Uint8Array;
  h160: Uint8Array;
  p2pkh: string;
  p2wpkh: string;
  tweak: bigint;
  outputKey: Uint8Array;
  p2tr: string;
};

export function parsePriv(h: string): bigint {
  const s = h.trim().replace(/^0x/i, '');
  if (!/^[0-9a-f]{1,64}$/i.test(s)) throw new Error('私鑰必須是 1–64 位十六進位');
  const k = BigInt('0x' + s);
  if (k <= 0n || k >= N) throw new Error('私鑰必須介於 1 與 n−1 之間');
  return k;
}

export function randomPriv(): bigint {
  const b = new Uint8Array(32);
  for (;;) {
    crypto.getRandomValues(b);
    const k = toBig(b);
    if (k > 0n && k < N) return k;
  }
}

export async function derive(priv: bigint): Promise<Pipeline> {
  const pub = pointMul(priv)!;
  const compressed = compressPub(pub);
  const uncompressed = uncompressPub(pub);
  const sha = await sha256(compressed);
  const h160 = ripemd160(sha);
  const p2pkh = await base58check(concat(new Uint8Array([0x00]), h160));
  const p2wpkh = segwitAddress('bc', 0, h160);
  const { tweak, Q } = await taprootOutputKey(pub);
  const outputKey = big32(Q!.x);
  const p2tr = segwitAddress('bc', 1, outputKey);
  return { priv, pub, compressed, uncompressed, sha, h160, p2pkh, p2wpkh, tweak, outputKey, p2tr };
}

/* =====================================================================
 * Toy signatures on y² = x³ + 7 over F₉₇, G = (1, 69), group order n = 79.
 * Same group as src/lib/ec.ts (duplicated here so this file stays
 * importable from plain node). Teaching only: the "hash" in Schnorr is a
 * toy mixing function, and BIP-340's even-Y / x-only rules are omitted.
 * ===================================================================== */
export const TOY = { p: 97, n: 79, G: { x: 1, y: 69 } } as const;
export type TPt = { x: number; y: number } | null;

export const tmod = (a: number, m: number) => ((a % m) + m) % m;
export function tinv(a: number, m: number): number {
  let [r0, r1] = [tmod(a, m), m];
  let [s0, s1] = [1, 0];
  while (r1 !== 0) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  if (r0 !== 1) throw new Error('not invertible');
  return tmod(s0, m);
}
export function tadd(A: TPt, B: TPt): TPt {
  const p = TOY.p;
  if (!A) return B;
  if (!B) return A;
  if (A.x === B.x && tmod(A.y + B.y, p) === 0) return null;
  const m =
    A.x === B.x && A.y === B.y
      ? tmod(3 * A.x * A.x * tinv(2 * A.y, p), p)
      : tmod((B.y - A.y) * tinv(B.x - A.x, p), p);
  const x = tmod(m * m - A.x - B.x, p);
  return { x, y: tmod(m * (A.x - x) - A.y, p) };
}
export function tmul(k: number, A: TPt = TOY.G): TPt {
  let e = tmod(k, TOY.n);
  let R: TPt = null;
  let B = A;
  while (e > 0) {
    if (e & 1) R = tadd(R, B);
    B = tadd(B, B);
    e >>= 1;
  }
  return R;
}
export const teq = (A: TPt, B: TPt) => (!A || !B ? A === B : A.x === B.x && A.y === B.y);

export type EcdsaSig = { R: TPt; r: number; kinv: number; s: number };
/** Returns null for the degenerate cases r = 0 or s = 0 (real signers retry with a new k). */
export function ecdsaSign(d: number, z: number, k: number): EcdsaSig | null {
  const n = TOY.n;
  const R = tmul(k);
  if (!R) return null;
  const r = tmod(R.x, n);
  if (r === 0) return null;
  const kinv = tinv(k, n);
  const s = tmod(kinv * (z + r * d), n);
  if (s === 0) return null;
  return { R, r, kinv, s };
}
export function ecdsaVerify(Q: TPt, z: number, r: number, s: number) {
  const n = TOY.n;
  if (r <= 0 || r >= n || s <= 0 || s >= n)
    return { ok: false, w: 0, u1: 0, u2: 0, X: null as TPt };
  const w = tinv(s, n);
  const u1 = tmod(z * w, n);
  const u2 = tmod(r * w, n);
  const X = tadd(tmul(u1), tmul(u2, Q));
  return { ok: !!X && tmod(X.x, n) === r, w, u1, u2, X };
}

/** Toy challenge "hash" e = H(R ‖ P ‖ m) — NOT cryptographic. */
export const toyChallenge = (R: TPt, P: TPt, z: number) =>
  tmod((R?.x ?? 0) * 31 + (R?.y ?? 0) * 7 + (P?.x ?? 0) * 17 + z * 13 + 5, TOY.n);

export function schnorrSign(d: number, z: number, k: number) {
  const R = tmul(k);
  const P = tmul(d);
  const e = toyChallenge(R, P, z);
  const s = tmod(k + e * d, TOY.n);
  return { R, P, e, s };
}
export function schnorrVerify(P: TPt, z: number, R: TPt, s: number) {
  const e = toyChallenge(R, P, z);
  const lhs = tmul(s);
  const rhs = tadd(R, tmul(e, P));
  return { ok: !!R && teq(lhs, rhs), e, lhs, rhs };
}

/** ECDSA nonce reuse: two sigs (same k ⇒ same r) on z1 ≠ z2 leak k, then d. */
export function recoverFromNonceReuse(r: number, z1: number, s1: number, z2: number, s2: number) {
  const n = TOY.n;
  const k = tmod((z1 - z2) * tinv(s1 - s2, n), n);
  const d = tmod((s1 * k - z1) * tinv(r, n), n);
  return { k, d };
}
