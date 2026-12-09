/**
 * SipHash-2-4, BIP 158 Golomb-coded sets and BIP 157 filter headers, written
 * against bitcoin/bips @0eb2775:
 *
 *  - SipHash with c = 2, d = 4: bip-0158.mediawiki lines 87–90 (also BIP 152 line 103)
 *  - hash_to_range / hashed_set_construct: 158 lines 92–118
 *  - golomb_encode / golomb_decode: 158 lines 131–181
 *  - construct_gcs and the zero-padding to a byte boundary: 158 lines 183–215
 *  - gcs_match: 158 lines 217–251
 *  - basic filter contents, P = 19, M = 784931, key = first 16 bytes of the block hash,
 *    N as a CompactSize prefix, empty filter = one zero byte: 158 lines 260–311
 *  - filter hash and header: bip-0157.mediawiki lines 133–137
 *  - short transaction IDs: bip-0152.mediawiki lines 100–104
 *
 * 64-bit and 128-bit arithmetic is done with BigInt (JS bitwise ops are 32-bit).
 */
import { sha256Sync, bytesToHex } from '@/lib/sha256';

const M64 = (1n << 64n) - 1n;
const rotl = (x: bigint, b: bigint) => ((x << b) | (x >> (64n - b))) & M64;
const le64 = (b: Uint8Array, o: number) => {
  let v = 0n;
  for (let i = 7; i >= 0; i--) v = (v << 8n) | BigInt(b[o + i]);
  return v;
};

/** SipHash-2-4 with key (k0, k1); returns the 64-bit output. */
export function siphash24(k0: bigint, k1: bigint, m: Uint8Array): bigint {
  let v0 = 0x736f6d6570736575n ^ k0;
  let v1 = 0x646f72616e646f6dn ^ k1;
  let v2 = 0x6c7967656e657261n ^ k0;
  let v3 = 0x7465646279746573n ^ k1;
  const round = () => {
    v0 = (v0 + v1) & M64;
    v1 = rotl(v1, 13n) ^ v0;
    v0 = rotl(v0, 32n);
    v2 = (v2 + v3) & M64;
    v3 = rotl(v3, 16n) ^ v2;
    v0 = (v0 + v3) & M64;
    v3 = rotl(v3, 21n) ^ v0;
    v2 = (v2 + v1) & M64;
    v1 = rotl(v1, 17n) ^ v2;
    v2 = rotl(v2, 32n);
  };
  const full = m.length - (m.length % 8);
  for (let o = 0; o < full; o += 8) {
    const w = le64(m, o);
    v3 ^= w;
    round();
    round();
    v0 ^= w;
  }
  let last = BigInt(m.length & 0xff) << 56n;
  for (let i = 0; i < m.length % 8; i++) last |= BigInt(m[full + i]) << BigInt(8 * i);
  v3 ^= last;
  round();
  round();
  v0 ^= last;
  v2 ^= 0xffn;
  for (let i = 0; i < 4; i++) round();
  return v0 ^ v1 ^ v2 ^ v3;
}

export const keyFrom16 = (k: Uint8Array) => [le64(k, 0), le64(k, 8)] as const;

/* ---------------- block reading ---------------- */

export interface BlockTx {
  /** previous outpoints are not needed: BIP 158 takes prev scripts from the caller */
  inputs: number;
  outputs: Uint8Array[];
  coinbase: boolean;
  segwit: boolean;
  /** double-SHA256 of the serialization without witness, internal byte order */
  txid: Uint8Array;
  /** double-SHA256 of the full serialization (BIP 141), internal byte order */
  wtxid: Uint8Array;
}
export interface Block {
  header: Uint8Array;
  /** block hash, internal byte order */
  hash: Uint8Array;
  txs: BlockTx[];
}
type R<T> = { ok: true; value: T } | { ok: false; error: string };

export function readBlock(b: Uint8Array): R<Block> {
  let p = 0;
  const need = (n: number, what: string) => {
    if (p + n > b.length)
      throw new Error(`讀 ${what} 時資料不夠（第 ${p} byte 起還需要 ${n} bytes）。`);
  };
  const skip = (n: number, what: string) => {
    need(n, what);
    p += n;
  };
  const varint = (what: string) => {
    need(1, what);
    const f = b[p++];
    if (f < 0xfd) return f;
    const n = f === 0xfd ? 2 : f === 0xfe ? 4 : 8;
    need(n, what);
    let v = 0;
    for (let i = n - 1; i >= 0; i--) v = v * 256 + b[p + i];
    p += n;
    if (v > b.length) throw new Error(`${what}是 ${v}，比整個區塊還長。`);
    return v;
  };
  try {
    need(80, '區塊頭');
    const header = b.slice(0, 80);
    p = 80;
    const ntx = varint('交易數');
    const txs: BlockTx[] = [];
    for (let t = 0; t < ntx; t++) {
      const start = p;
      skip(4, `交易 ${t} 的 version`);
      let segwit = false;
      if (b[p] === 0 && b[p + 1] === 1) {
        segwit = true;
        p += 2;
      }
      const bodyStart = p;
      const nin = varint(`交易 ${t} 的輸入數`);
      let coinbase = false;
      for (let i = 0; i < nin; i++) {
        need(36, `交易 ${t} 輸入 ${i} 的 outpoint`);
        if (t === 0 && i === 0) coinbase = true;
        p += 36;
        skip(varint(`交易 ${t} 輸入 ${i} 的 scriptSig 長度`), 'scriptSig');
        skip(4, 'nSequence');
      }
      const nout = varint(`交易 ${t} 的輸出數`);
      const outputs: Uint8Array[] = [];
      for (let i = 0; i < nout; i++) {
        skip(8, '金額');
        const l = varint(`交易 ${t} 輸出 ${i} 的腳本長度`);
        need(l, 'scriptPubKey');
        outputs.push(b.slice(p, p + l));
        p += l;
      }
      const bodyEnd = p;
      if (segwit)
        for (let i = 0; i < nin; i++) {
          const n = varint('見證項目數');
          for (let k = 0; k < n; k++) skip(varint('見證項目長度'), '見證項目');
        }
      skip(4, 'nLockTime');
      const full = b.slice(start, p);
      const stripped = segwit
        ? Uint8Array.from([
            ...b.slice(start, start + 4),
            ...b.slice(bodyStart, bodyEnd),
            ...b.slice(p - 4, p),
          ])
        : full;
      txs.push({
        inputs: nin,
        outputs,
        coinbase,
        segwit,
        txid: sha256Sync(sha256Sync(stripped)),
        wtxid: sha256Sync(sha256Sync(full)),
      });
    }
    if (p !== b.length)
      return { ok: false, error: `區塊在第 ${p} byte 結束，後面多出 ${b.length - p} bytes。` };
    return { ok: true, value: { header, hash: sha256Sync(sha256Sync(header)), txs } };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

/* ---------------- GCS (158) ---------------- */

export const BASIC_P = 19;
export const BASIC_M = 784931n;

export interface Element {
  script: Uint8Array;
  from: 'output' | 'prevout';
  /** where it came from, for display */
  where: string;
}
export interface Skipped {
  where: string;
  why: 'op_return' | 'empty';
  script: Uint8Array;
}

/** The basic filter's raw items (158 lines 267–276). Duplicates are kept as distinct entries here. */
export function basicItems(block: Block, prevScripts: Uint8Array[]) {
  const items: Element[] = [];
  const skipped: Skipped[] = [];
  block.txs.forEach((tx, t) =>
    tx.outputs.forEach((s, i) => {
      const where = `交易 ${t} 輸出 ${i}`;
      if (s.length === 0) skipped.push({ where, why: 'empty', script: s });
      else if (s[0] === 0x6a) skipped.push({ where, why: 'op_return', script: s });
      else items.push({ script: s, from: 'output', where });
    })
  );
  prevScripts.forEach((s, i) => {
    const where = `被花費的輸出 ${i}`;
    if (s.length === 0) skipped.push({ where, why: 'empty', script: s });
    else items.push({ script: s, from: 'prevout', where });
  });
  return { items, skipped };
}

/** hash_to_range: (siphash(k, item) * F) >> 64 */
export const hashToRange = (item: Uint8Array, F: bigint, k0: bigint, k1: bigint) =>
  (siphash24(k0, k1, item) * F) >> 64n;

export function compactSize(n: number): Uint8Array {
  if (n < 0xfd) return new Uint8Array([n]);
  if (n <= 0xffff) return new Uint8Array([0xfd, n & 0xff, n >> 8]);
  return new Uint8Array([0xfe, n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >>> 24) & 0xff]);
}

export interface Built {
  n: number;
  F: bigint;
  sorted: bigint[];
  /** golomb-rice bit string, for display */
  bits: string;
  filter: Uint8Array;
}

/** construct_gcs over a list of unique items, then the N prefix (158 lines 200–215, 305–311). */
export function buildGcs(
  items: Uint8Array[],
  k0: bigint,
  k1: bigint,
  P = BASIC_P,
  M = BASIC_M
): Built {
  const n = items.length;
  const F = BigInt(n) * M;
  const sorted = items
    .map((it) => hashToRange(it, F, k0, k1))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  let bits = '';
  let last = 0n;
  for (const v of sorted) {
    const d = v - last;
    const q = Number(d >> BigInt(P));
    bits += '1'.repeat(q) + '0' + (d & ((1n << BigInt(P)) - 1n)).toString(2).padStart(P, '0');
    last = v;
  }
  const padded = bits + '0'.repeat((8 - (bits.length % 8)) % 8);
  const body = new Uint8Array(padded.length / 8);
  for (let i = 0; i < body.length; i++) body[i] = parseInt(padded.slice(i * 8, i * 8 + 8), 2);
  const pre = compactSize(n);
  const filter = new Uint8Array(pre.length + body.length);
  filter.set(pre);
  filter.set(body, pre.length);
  return { n, F, sorted, bits, filter };
}

/** Parse a serialized filter back into N and its decoded values (golomb_decode loop). */
export function decodeFilter(f: Uint8Array, P = BASIC_P): R<{ n: number; values: bigint[] }> {
  if (f.length === 0) return { ok: false, error: '過濾器是空的（至少要有 N 的 CompactSize）。' };
  let p = 0;
  const first = f[p++];
  let n = first;
  if (first >= 0xfd) {
    const w = first === 0xfd ? 2 : first === 0xfe ? 4 : 8;
    if (f.length < 1 + w) return { ok: false, error: 'N 的 CompactSize 不完整。' };
    n = 0;
    for (let i = w - 1; i >= 0; i--) n = n * 256 + f[1 + i];
    p = 1 + w;
  }
  let bit = p * 8;
  const total = f.length * 8;
  const read = () => {
    if (bit >= total) throw new Error('位元流提前結束。');
    const v = (f[bit >> 3] >> (7 - (bit & 7))) & 1;
    bit++;
    return v;
  };
  const values: bigint[] = [];
  try {
    let last = 0n;
    for (let i = 0; i < n; i++) {
      let q = 0n;
      while (read() === 1) q++;
      let r = 0n;
      for (let k = 0; k < P; k++) r = (r << 1n) | BigInt(read());
      last += (q << BigInt(P)) + r;
      values.push(last);
    }
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  return { ok: true, value: { n, values } };
}

/* ---------------- filter header (157) ---------------- */

const dsha = (b: Uint8Array) => sha256Sync(sha256Sync(b));
export const rev = (b: Uint8Array) => Uint8Array.from(b).reverse();
/** filter hash = double-SHA256(filter); header = double-SHA256(filter hash ‖ previous header). Internal byte order in, out. */
export function filterHeader(filter: Uint8Array, prevHeader: Uint8Array) {
  const fh = dsha(filter);
  const c = new Uint8Array(64);
  c.set(fh);
  c.set(prevHeader, 32);
  return { filterHash: fh, header: dsha(c) };
}

/* ---------------- BIP 152 short IDs ---------------- */

/** SHA256(header ‖ nonce LE) → k0, k1 → SipHash(txid) → low 6 bytes (152 lines 100–104). */
export function shortId(header: Uint8Array, nonce: bigint, txidInternal: Uint8Array) {
  const m = new Uint8Array(88);
  m.set(header);
  for (let i = 0; i < 8; i++) m[80 + i] = Number((nonce >> BigInt(8 * i)) & 0xffn);
  const h = sha256Sync(m);
  const k0 = le64(h, 0);
  const k1 = le64(h, 8);
  const sip = siphash24(k0, k1, txidInternal);
  const id = sip & 0xffffffffffffn;
  const idLE = new Uint8Array(6);
  for (let i = 0; i < 6; i++) idLE[i] = Number((id >> BigInt(8 * i)) & 0xffn);
  return { h, k0, k1, sip, id, idLE };
}

export const hex64 = (v: bigint) => v.toString(16).padStart(16, '0');
export { bytesToHex };
