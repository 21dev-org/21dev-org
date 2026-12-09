/**
 * PSBT (BIP 174 / BIP 370) parser for the Bp3 figures, bitcoin/bips @0eb2775.
 *
 * Checks implemented (and only these):
 *  - magic 70 73 62 74 ff, maps of <keylen><key><valuelen><value> ended by 0x00 (174:56–64)
 *  - compact sizes minimally encoded for keytype (174:69); values exactly valuelen bytes (174:73)
 *  - no duplicate key in a map (174:363)
 *  - key data shape for the types BIP 174 / 370 define (174:354–357 and the tables)
 *  - v0: PSBT_GLOBAL_UNSIGNED_TX present, non-witness serialization, empty scriptSigs (174:88, 386–390)
 *  - v2: inclusion / exclusion columns of 370:48–206; locktime ranges (370:158, 168)
 *  - v2 lock time determination (370:208–221)
 * Signer checks (174:427–436) are not run: the "Fails Signer checks" vectors parse as valid PSBTs.
 */
import { sha256dSync, bytesToHex } from '@/lib/sha256';

type Scope = 'g' | 'i' | 'o';
/** name, English name, defining BIP — from bip-0174/type-registry.mediawiki */
export const REGISTRY: Record<Scope, Record<number, [string, string, number]>> = {
  g: {
    0x00: ['PSBT_GLOBAL_UNSIGNED_TX', 'Unsigned Transaction', 174],
    0x01: ['PSBT_GLOBAL_XPUB', 'Extended Public Key', 174],
    0x02: ['PSBT_GLOBAL_TX_VERSION', 'Transaction Version', 370],
    0x03: ['PSBT_GLOBAL_FALLBACK_LOCKTIME', 'Fallback Locktime', 370],
    0x04: ['PSBT_GLOBAL_INPUT_COUNT', 'Input Count', 370],
    0x05: ['PSBT_GLOBAL_OUTPUT_COUNT', 'Output Count', 370],
    0x06: ['PSBT_GLOBAL_TX_MODIFIABLE', 'Transaction Modifiable Flags', 370],
    0x07: ['PSBT_GLOBAL_SP_ECDH_SHARE', 'Silent Payment Global ECDH Share', 375],
    0x08: ['PSBT_GLOBAL_SP_DLEQ', 'Silent Payment Global DLEQ Proof', 375],
    0x09: ['PSBT_GLOBAL_GENERIC_SIGNED_MESSAGE', 'Generic Signed Message', 322],
    0xfb: ['PSBT_GLOBAL_VERSION', 'PSBT Version Number', 174],
    0xfc: ['PSBT_GLOBAL_PROPRIETARY', 'Proprietary Use Type', 174],
  },
  i: {
    0x00: ['PSBT_IN_NON_WITNESS_UTXO', 'Non-Witness UTXO', 174],
    0x01: ['PSBT_IN_WITNESS_UTXO', 'Witness UTXO', 174],
    0x02: ['PSBT_IN_PARTIAL_SIG', 'Partial Signature', 174],
    0x03: ['PSBT_IN_SIGHASH_TYPE', 'Sighash Type', 174],
    0x04: ['PSBT_IN_REDEEM_SCRIPT', 'Redeem Script', 174],
    0x05: ['PSBT_IN_WITNESS_SCRIPT', 'Witness Script', 174],
    0x06: ['PSBT_IN_BIP32_DERIVATION', 'BIP 32 Derivation Path', 174],
    0x07: ['PSBT_IN_FINAL_SCRIPTSIG', 'Finalized scriptSig', 174],
    0x08: ['PSBT_IN_FINAL_SCRIPTWITNESS', 'Finalized scriptWitness', 174],
    0x09: ['PSBT_IN_POR_COMMITMENT', 'Proof-of-reserves commitment', 127],
    0x0a: ['PSBT_IN_RIPEMD160', 'RIPEMD160 preimage', 174],
    0x0b: ['PSBT_IN_SHA256', 'SHA256 preimage', 174],
    0x0c: ['PSBT_IN_HASH160', 'HASH160 preimage', 174],
    0x0d: ['PSBT_IN_HASH256', 'HASH256 preimage', 174],
    0x0e: ['PSBT_IN_PREVIOUS_TXID', 'Previous TXID', 370],
    0x0f: ['PSBT_IN_OUTPUT_INDEX', 'Spent Output Index', 370],
    0x10: ['PSBT_IN_SEQUENCE', 'Sequence Number', 370],
    0x11: ['PSBT_IN_REQUIRED_TIME_LOCKTIME', 'Required Time-based Locktime', 370],
    0x12: ['PSBT_IN_REQUIRED_HEIGHT_LOCKTIME', 'Required Height-based Locktime', 370],
    0x13: ['PSBT_IN_TAP_KEY_SIG', 'Taproot Key Spend Signature', 371],
    0x14: ['PSBT_IN_TAP_SCRIPT_SIG', 'Taproot Script Spend Signature', 371],
    0x15: ['PSBT_IN_TAP_LEAF_SCRIPT', 'Taproot Leaf Script', 371],
    0x16: ['PSBT_IN_TAP_BIP32_DERIVATION', 'Taproot Key BIP 32 Derivation Path', 371],
    0x17: ['PSBT_IN_TAP_INTERNAL_KEY', 'Taproot Internal Key', 371],
    0x18: ['PSBT_IN_TAP_MERKLE_ROOT', 'Taproot Merkle Root', 371],
    0x19: ['PSBT_IN_P2C_TWEAK', 'P2C Key Tweak', 372],
    0x1a: ['PSBT_IN_MUSIG2_PARTICIPANT_PUBKEYS', 'MuSig2 Participant Public Keys', 373],
    0x1b: ['PSBT_IN_MUSIG2_PUB_NONCE', 'MuSig2 Public Nonce', 373],
    0x1c: ['PSBT_IN_MUSIG2_PARTIAL_SIG', 'MuSig2 Participant Partial Signature', 373],
    0x1d: ['PSBT_IN_SP_ECDH_SHARE', 'Silent Payment Input ECDH Share', 375],
    0x1e: ['PSBT_IN_SP_DLEQ', 'Silent Payment Input DLEQ Proof', 375],
    0x1f: [
      'PSBT_IN_SP_SPEND_BIP32_DERIVATION',
      'Silent Payment Spend Key BIP 32 Derivation Path',
      376,
    ],
    0x20: ['PSBT_IN_SP_TWEAK', 'Silent Payment Tweak', 376],
    0xfc: ['PSBT_IN_PROPRIETARY', 'Proprietary Use Type', 174],
  },
  o: {
    0x00: ['PSBT_OUT_REDEEM_SCRIPT', 'Redeem Script', 174],
    0x01: ['PSBT_OUT_WITNESS_SCRIPT', 'Witness Script', 174],
    0x02: ['PSBT_OUT_BIP32_DERIVATION', 'BIP 32 Derivation Path', 174],
    0x03: ['PSBT_OUT_AMOUNT', 'Output Amount', 370],
    0x04: ['PSBT_OUT_SCRIPT', 'Output Script', 370],
    0x05: ['PSBT_OUT_TAP_INTERNAL_KEY', 'Taproot Internal Key', 371],
    0x06: ['PSBT_OUT_TAP_TREE', 'Taproot Tree', 371],
    0x07: ['PSBT_OUT_TAP_BIP32_DERIVATION', 'Taproot Key BIP 32 Derivation Path', 371],
    0x08: ['PSBT_OUT_MUSIG2_PARTICIPANT_PUBKEYS', 'MuSig2 Participant Public Keys', 373],
    0x09: ['PSBT_OUT_SP_V0_INFO', 'Silent Payment Data', 375],
    0x0a: ['PSBT_OUT_SP_V0_LABEL', 'Silent Payment Label', 375],
    0x35: ['PSBT_OUT_DNSSEC_PROOF', 'BIP 353 DNSSEC proof', 353],
    0xfc: ['PSBT_OUT_PROPRIETARY', 'Proprietary Use Type', 174],
  },
};

/** Key-data shape for the types defined in BIP 174 / 370 (others are not checked). */
type KeyShape = 'none' | 'pubkey' | 'xpub' | 20 | 32 | 'prop';
const SHAPE: Record<Scope, Record<number, KeyShape>> = {
  g: {
    0x00: 'none',
    0x01: 'xpub',
    0x02: 'none',
    0x03: 'none',
    0x04: 'none',
    0x05: 'none',
    0x06: 'none',
    0xfb: 'none',
    0xfc: 'prop',
  },
  i: {
    0x00: 'none',
    0x01: 'none',
    0x02: 'pubkey',
    0x03: 'none',
    0x04: 'none',
    0x05: 'none',
    0x06: 'pubkey',
    0x07: 'none',
    0x08: 'none',
    0x0a: 20,
    0x0b: 32,
    0x0c: 20,
    0x0d: 32,
    0x0e: 'none',
    0x0f: 'none',
    0x10: 'none',
    0x11: 'none',
    0x12: 'none',
    0xfc: 'prop',
  },
  o: { 0x00: 'none', 0x01: 'none', 0x02: 'pubkey', 0x03: 'none', 0x04: 'none', 0xfc: 'prop' },
};
/** Value-data length for fixed-width BIP 174 / 370 fields. */
const VLEN: Record<Scope, Record<number, number>> = {
  g: { 0x02: 4, 0x03: 4, 0x06: 1, 0xfb: 4 },
  i: { 0x03: 4, 0x0e: 32, 0x0f: 4, 0x10: 4, 0x11: 4, 0x12: 4 },
  o: { 0x03: 8 },
};

export interface Pair {
  scope: Scope;
  map: number; // 0 for global, else index
  type: number;
  keydata: Uint8Array;
  value: Uint8Array;
  start: number; // byte offset of keylen
  end: number;
  name: string; // PSBT_… or 'unknown'
  bip: number | null;
}

export interface Tx {
  version: number;
  vin: { txid: string; vout: number; scriptSig: Uint8Array; sequence: number }[];
  vout: { value: bigint; script: Uint8Array }[];
  locktime: number;
  segwit: boolean;
}

export interface Psbt {
  version: number;
  global: Pair[];
  inputs: Pair[][];
  outputs: Pair[][];
  tx?: Tx; // v0
  locktime?: { value: number | null; how: string }; // v2
  bytes: Uint8Array;
}
export type PsbtResult =
  | { ok: true; p: Psbt }
  | { ok: false; error: string; rule: string; at?: number; partial?: Partial<Psbt> };

class Rd {
  i = 0;
  constructor(public b: Uint8Array) {}
  left() {
    return this.b.length - this.i;
  }
  u8() {
    if (this.i >= this.b.length) throw new RangeError('eof');
    return this.b[this.i++];
  }
  take(n: number) {
    if (n > this.left()) throw new RangeError('eof');
    const o = this.b.slice(this.i, this.i + n);
    this.i += n;
    return o;
  }
  u32() {
    const t = this.take(4);
    return (t[0] | (t[1] << 8) | (t[2] << 16) | (t[3] << 24)) >>> 0;
  }
  u64() {
    const t = this.take(8);
    let v = 0n;
    for (let k = 7; k >= 0; k--) v = (v << 8n) | BigInt(t[k]);
    return v;
  }
  /** compact size; `minimal` reports non-minimal encodings */
  cs(): { v: number; minimal: boolean } {
    const f = this.u8();
    if (f < 0xfd) return { v: f, minimal: true };
    if (f === 0xfd) {
      const t = this.take(2);
      const v = t[0] | (t[1] << 8);
      return { v, minimal: v >= 0xfd };
    }
    if (f === 0xfe) {
      const v = this.u32();
      return { v, minimal: v > 0xffff };
    }
    const v = this.u64();
    return { v: Number(v), minimal: v > 0xffffffffn };
  }
}

const le32 = (b: Uint8Array) => (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;

/** Network-serialized transaction. Witness serialization is reported, not rejected, here. */
export function parseTx(b: Uint8Array): { ok: true; tx: Tx } | { ok: false; error: string } {
  const r = new Rd(b);
  try {
    const version = r.u32();
    let segwit = false;
    if (r.left() >= 2 && b[r.i] === 0x00 && b[r.i + 1] === 0x01) {
      segwit = true;
      r.i += 2;
    }
    const nin = r.cs().v;
    const vin: Tx['vin'] = [];
    for (let k = 0; k < nin; k++) {
      const h = r.take(32);
      const vout = r.u32();
      const scriptSig = r.take(r.cs().v);
      const sequence = r.u32();
      vin.push({ txid: bytesToHex(h.slice().reverse()), vout, scriptSig, sequence });
    }
    const nout = r.cs().v;
    const vout: Tx['vout'] = [];
    for (let k = 0; k < nout; k++) {
      const value = r.u64();
      vout.push({ value, script: r.take(r.cs().v) });
    }
    if (segwit) for (let k = 0; k < nin; k++) for (let n = r.cs().v; n > 0; n--) r.take(r.cs().v);
    const locktime = r.u32();
    if (r.left() !== 0) return { ok: false, error: `交易結尾多出 ${r.left()} bytes。` };
    return { ok: true, tx: { version, vin, vout, locktime, segwit } };
  } catch {
    return { ok: false, error: '交易資料提前結束，無法解析。' };
  }
}

export const txid = (raw: Uint8Array) => bytesToHex(sha256dSync(raw).reverse());

export function decodeInput(
  raw: string
): { ok: true; bytes: Uint8Array; enc: 'hex' | 'base64' } | { ok: false; error: string } {
  const s = raw.trim();
  if (s === '') return { ok: false, error: '請貼上 PSBT（十六進位或 Base64）。' };
  if (/^[0-9a-f]+$/i.test(s)) {
    if (s.length % 2) return { ok: false, error: '十六進位字元數必須是偶數。' };
    return {
      ok: true,
      enc: 'hex',
      bytes: Uint8Array.from(s.match(/../g)!.map((x) => parseInt(x, 16))),
    };
  }
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(s) || s.length % 4)
    return { ok: false, error: '不是十六進位，也不是有效的 Base64（RFC 4648）。' };
  const bin = atob(s);
  return { ok: true, enc: 'base64', bytes: Uint8Array.from(bin, (c) => c.charCodeAt(0)) };
}

const fail = (error: string, rule: string, at?: number, partial?: Partial<Psbt>): PsbtResult => ({
  ok: false,
  error,
  rule,
  at,
  partial,
});

function nameOf(scope: Scope, t: number): [string, number | null] {
  const r = REGISTRY[scope][t];
  return r ? [r[0], r[2]] : ['unknown', null];
}

export function parsePsbt(bytes: Uint8Array): PsbtResult {
  const MAGIC = [0x70, 0x73, 0x62, 0x74, 0xff];
  if (bytes.length < 5 || MAGIC.some((m, k) => bytes[k] !== m))
    return fail('開頭不是 magic bytes 70 73 62 74 ff（ASCII「psbt」加 0xff）。', '174:57');
  const r = new Rd(bytes);
  r.i = 5;
  const partial: Partial<Psbt> = { global: [], inputs: [], outputs: [], bytes };

  const readMap = (scope: Scope, map: number): Pair[] | PsbtResult => {
    const out: Pair[] = [];
    const seen = new Set<string>();
    for (;;) {
      const start = r.i;
      let kl;
      try {
        kl = r.cs();
      } catch {
        return fail(
          `${scope === 'g' ? '全域' : scope === 'i' ? `第 ${map} 個輸入` : `第 ${map} 個輸出`} map 還沒遇到 0x00 結束符號，資料就沒了。`,
          '174:58–61',
          start,
          partial
        );
      }
      if (kl.v === 0) return out;
      try {
        const key = r.take(kl.v);
        const kr = new Rd(key);
        const kt = kr.cs();
        if (!kt.minimal)
          return fail('keytype 的 compact size 沒有用最短編碼。', '174:69', start, partial);
        const keydata = key.slice(kr.i);
        const vl = r.cs();
        const value = r.take(vl.v);
        const [name, bip] = nameOf(scope, kt.v);
        const pair: Pair = { scope, map, type: kt.v, keydata, value, start, end: r.i, name, bip };
        const id = bytesToHex(key);
        if (seen.has(id))
          return fail(
            `同一個 map 裡出現重複的 key（${name === 'unknown' ? 'type 0x' + kt.v.toString(16) : name}）。`,
            '174:363',
            start,
            partial
          );
        seen.add(id);
        const shape = SHAPE[scope][kt.v];
        const bad = (why: string) => fail(`${name}：${why}`, '174:354–357', start, partial);
        if (shape === 'none' && keydata.length)
          return bad(`這個 type 沒有 key data，key 卻多了 ${keydata.length} bytes。`);
        if (shape === 'pubkey') {
          const okLen =
            (keydata.length === 33 && (keydata[0] === 2 || keydata[0] === 3)) ||
            (keydata.length === 65 && keydata[0] === 4);
          if (!okLen)
            return bad(
              `key data 應是公鑰（33 bytes 壓縮或 65 bytes 未壓縮），這裡是 ${keydata.length} bytes、前綴 0x${(keydata[0] ?? 0).toString(16).padStart(2, '0')}。`
            );
        }
        if (shape === 'xpub' && keydata.length !== 78)
          return bad(`key data 應是 78 bytes 的 BIP 32 擴展公鑰，這裡是 ${keydata.length} bytes。`);
        if (typeof shape === 'number' && keydata.length !== shape)
          return bad(`key data 應是 ${shape} bytes 的雜湊，這裡是 ${keydata.length} bytes。`);
        const vlen = VLEN[scope][kt.v];
        if (vlen !== undefined && value.length !== vlen)
          return bad(`value 應是 ${vlen} bytes，這裡是 ${value.length} bytes。`);
        if (scope === 'i' && kt.v === 0x00) {
          const t = parseTx(value);
          if (!t.ok) return bad(`value 不是可解析的交易：${t.error}`);
        }
        if (scope === 'i' && kt.v === 0x01) {
          const t = new Rd(value);
          try {
            t.u64();
            t.take(t.cs().v);
            if (t.left()) throw new RangeError();
          } catch {
            return bad('value 不是「8 bytes 金額 + compact size + scriptPubKey」。');
          }
        }
        out.push(pair);
      } catch {
        return fail(
          'key 或 value 的長度超出剩下的資料：宣告的長度與實際不符。',
          '174:73',
          start,
          partial
        );
      }
    }
  };

  const g = readMap('g', 0);
  if (!Array.isArray(g)) return g;
  partial.global = g;
  const find = (ps: Pair[], t: number) => ps.find((p) => p.type === t);
  const ver = find(g, 0xfb);
  const version = ver ? le32(ver.value) : 0;
  partial.version = version;
  if (version !== 0 && version !== 2)
    return fail(
      `PSBT 版本 ${version}：不認得的版本，解析器應立即停止。`,
      '174:551',
      ver?.start,
      partial
    );

  let nIn: number, nOut: number, tx: Tx | undefined;
  if (version === 0) {
    const u = find(g, 0x00);
    if (!u)
      return fail('版本 0 的 PSBT 必須有 PSBT_GLOBAL_UNSIGNED_TX。', '174:390', undefined, partial);
    for (const t of [0x02, 0x03, 0x04, 0x05, 0x06])
      if (find(g, t))
        return fail(
          `版本 0 不得含有 ${REGISTRY.g[t][0]}。`,
          '370:48–108',
          find(g, t)!.start,
          partial
        );
    const t = parseTx(u.value);
    if (!t.ok) return fail(`PSBT_GLOBAL_UNSIGNED_TX：${t.error}`, '174:88', u.start, partial);
    if (t.tx.segwit)
      return fail(
        '未簽名交易用了見證序列化格式；必須是舊格式（不含見證）。',
        '174:88',
        u.start,
        partial
      );
    if (t.tx.vin.some((v) => v.scriptSig.length))
      return fail('未簽名交易裡有輸入的 scriptSig 不是空的。', '174:88', u.start, partial);
    tx = t.tx;
    nIn = tx.vin.length;
    nOut = tx.vout.length;
    partial.tx = tx;
  } else {
    if (find(g, 0x00))
      return fail(
        'PSBTv2 必須排除 PSBT_GLOBAL_UNSIGNED_TX。',
        '370:40',
        find(g, 0x00)!.start,
        partial
      );
    for (const t of [0x02, 0x04, 0x05])
      if (!find(g, t))
        return fail(`PSBTv2 缺少必要的 ${REGISTRY.g[t][0]}。`, '370:48–97', undefined, partial);
    const cnt = (p: Pair) => {
      const rr = new Rd(p.value);
      const v = rr.cs().v;
      return rr.left() ? -1 : v;
    };
    nIn = cnt(find(g, 0x04)!);
    nOut = cnt(find(g, 0x05)!);
    if (nIn < 0 || nOut < 0)
      return fail('輸入／輸出數量的 compact size 後面多了資料。', '370:83–93', undefined, partial);
  }

  const ins: Pair[][] = [];
  for (let k = 0; k < nIn; k++) {
    const m = readMap('i', k);
    if (!Array.isArray(m)) return m;
    ins.push(m);
    partial.inputs = ins;
  }
  const outs: Pair[][] = [];
  for (let k = 0; k < nOut; k++) {
    if (r.left() === 0)
      return fail(`交易有 ${nOut} 個輸出，PSBT 卻只有 ${k} 個輸出 map。`, '174:56', r.i, partial);
    const m = readMap('o', k);
    if (!Array.isArray(m)) return m;
    outs.push(m);
    partial.outputs = outs;
  }
  if (r.left()) return fail(`所有 map 讀完後還剩 ${r.left()} bytes。`, '174:56', r.i, partial);

  if (version === 0) {
    for (const [k, m] of ins.entries())
      for (const t of [0x0e, 0x0f, 0x10, 0x11, 0x12])
        if (find(m, t))
          return fail(
            `版本 0 的第 ${k} 個輸入不得含有 ${REGISTRY.i[t][0]}。`,
            '370:110–172',
            find(m, t)!.start,
            partial
          );
    for (const [k, m] of outs.entries())
      for (const t of [0x03, 0x04])
        if (find(m, t))
          return fail(
            `版本 0 的第 ${k} 個輸出不得含有 ${REGISTRY.o[t][0]}。`,
            '370:174–206',
            find(m, t)!.start,
            partial
          );
  } else {
    for (const [k, m] of ins.entries()) {
      for (const t of [0x0e, 0x0f])
        if (!find(m, t))
          return fail(
            `第 ${k} 個輸入缺少必要的 ${REGISTRY.i[t][0]}。`,
            '370:122–141',
            undefined,
            partial
          );
      const tl = find(m, 0x11);
      if (tl && le32(tl.value) < 500000000)
        return fail(
          `第 ${k} 個輸入的 PSBT_IN_REQUIRED_TIME_LOCKTIME = ${le32(tl.value)}，必須 ≥ 500000000。`,
          '370:158',
          tl.start,
          partial
        );
      const hl = find(m, 0x12);
      if (hl && (le32(hl.value) === 0 || le32(hl.value) >= 500000000))
        return fail(
          `第 ${k} 個輸入的 PSBT_IN_REQUIRED_HEIGHT_LOCKTIME = ${le32(hl.value)}，必須大於 0 且小於 500000000。`,
          '370:168',
          hl.start,
          partial
        );
    }
    for (const [k, m] of outs.entries())
      for (const t of [0x03, 0x04])
        if (!find(m, t))
          return fail(
            `第 ${k} 個輸出缺少必要的 ${REGISTRY.o[t][0]}。`,
            '370:186–205',
            undefined,
            partial
          );
  }

  const p: Psbt = { version, global: g, inputs: ins, outputs: outs, tx, bytes };
  if (version === 2) p.locktime = lockTime(p);
  return { ok: true, p };
}

/** 370:208–221 */
export function lockTime(p: Psbt): { value: number | null; how: string } {
  const find = (ps: Pair[], t: number) => ps.find((x) => x.type === t);
  const specs = p.inputs.map((m) => ({
    t: find(m, 0x11) ? le32(find(m, 0x11)!.value) : null,
    h: find(m, 0x12) ? le32(find(m, 0x12)!.value) : null,
  }));
  const any = specs.filter((s) => s.t !== null || s.h !== null);
  if (!any.length) {
    const fb = find(p.global, 0x03);
    return fb
      ? { value: le32(fb.value), how: '沒有輸入指定鎖定時間，使用 PSBT_GLOBAL_FALLBACK_LOCKTIME。' }
      : { value: 0, how: '沒有輸入指定鎖定時間，也沒有 fallback，視為 0。' };
  }
  const heightOk = any.every((s) => s.h !== null);
  const timeOk = any.every((s) => s.t !== null);
  if (heightOk) {
    const v = Math.max(...any.map((s) => s.h!));
    return {
      value: v,
      how: timeOk
        ? '兩種都可行（有輸入兩種都指定），依規定選高度：取所有高度需求的最大值。'
        : '所有指定了鎖定時間的輸入都接受高度：取最大值。',
    };
  }
  if (timeOk)
    return {
      value: Math.max(...any.map((s) => s.t!)),
      how: '所有指定了鎖定時間的輸入都接受時間戳：取最大值。',
    };
  return { value: null, how: '有輸入只接受高度、有輸入只接受時間戳：沒有共同的類型，算不出來。' };
}
