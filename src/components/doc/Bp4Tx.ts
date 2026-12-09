/**
 * Transaction parsing, sizes and the BIP 143 signature hash, written against
 * bitcoin/bips @0eb2775:
 *
 *  - parseTx: the BIP 144 serialization (bip-0144.mediawiki 26–82): marker 0x00,
 *    flag (BIP 141 line 55: currently MUST be 0x01), one script witness per txin;
 *    an all-empty witness must use the old format (144:80).
 *  - sizes: BIP 141 lines 140–146 (weight = base × 3 + total; vsize = ceil(weight / 4)).
 *  - txid / wtxid: BIP 141 lines 43–49 (double SHA256, shown byte-reversed as RPCs do).
 *  - sighash143: bip-0143.mediawiki lines 28–38 and the reference code at 75–127.
 *
 * Every parse failure returns a message; nothing is silently repaired.
 */
import { sha256Sync, bytesToHex } from '@/lib/sha256';

export const sha256d = (b: Uint8Array) => sha256Sync(sha256Sync(b));
export const rev = (b: Uint8Array) => bytesToHex(Uint8Array.from(b).reverse());

export function cat(...a: Uint8Array[]) {
  const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let i = 0;
  for (const x of a) {
    o.set(x, i);
    i += x.length;
  }
  return o;
}

/** Strict hex → bytes (no stripping, no odd length). */
export function strictHex(
  raw: string,
  label: string
): { ok: true; value: Uint8Array } | { ok: false; error: string } {
  const s = raw.trim();
  if (s === '') return { ok: false, error: `請輸入${label}。` };
  if (/\s/.test(s)) return { ok: false, error: `${label}中間不能有空白。` };
  if (!/^[0-9a-f]*$/i.test(s)) return { ok: false, error: `${label}只能包含 0–9、a–f。` };
  if (s.length % 2)
    return { ok: false, error: `${label}的字元數必須是偶數（目前 ${s.length} 個）。` };
  const out = new Uint8Array(s.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
  return { ok: true, value: out };
}

export function compactSize(n: number): Uint8Array {
  if (n < 0xfd) return new Uint8Array([n]);
  if (n <= 0xffff) return new Uint8Array([0xfd, n & 0xff, n >> 8]);
  return new Uint8Array([0xfe, n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >>> 24) & 0xff]);
}
export const u32le = (n: number) =>
  new Uint8Array([n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff]);
export function u64le(v: bigint) {
  const o = new Uint8Array(8);
  for (let i = 0; i < 8; i++) o[i] = Number((v >> BigInt(8 * i)) & 0xffn);
  return o;
}

export interface TxIn {
  prevout: Uint8Array; // 36 bytes: txid (internal order) + vout LE
  scriptSig: Uint8Array;
  seq: number;
}
export interface TxOut {
  raw: Uint8Array; // value (8) + compactSize + scriptPubKey
  value: bigint;
  spk: Uint8Array;
}
export interface Span {
  name: string;
  start: number;
  end: number;
  wit: boolean; // marker, flag and witness bytes
}
export interface Tx {
  version: number; // raw uint32
  segwit: boolean;
  flag: number;
  ins: TxIn[];
  outs: TxOut[];
  witness: Uint8Array[][];
  locktime: number;
  bytes: Uint8Array;
  spans: Span[];
}

type R<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseTx(b: Uint8Array): R<Tx> {
  let p = 0;
  const spans: Span[] = [];
  const need = (n: number, what: string) => {
    if (p + n > b.length)
      throw new Error(
        `在第 ${p} byte 讀 ${what} 時資料不夠（還需要 ${n} bytes，只剩 ${b.length - p}）。`
      );
  };
  const rd = (n: number, what: string) => {
    need(n, what);
    const s = b.slice(p, p + n);
    p += n;
    return s;
  };
  const u32 = (what: string) => {
    const s = rd(4, what);
    return (s[0] | (s[1] << 8) | (s[2] << 16) | (s[3] << 24)) >>> 0;
  };
  const varint = (what: string) => {
    need(1, what);
    const f = b[p++];
    if (f < 0xfd) return f;
    const n = f === 0xfd ? 2 : f === 0xfe ? 4 : 8;
    const s = rd(n, what);
    let v = 0;
    for (let i = n - 1; i >= 0; i--) v = v * 256 + s[i];
    if ((f === 0xfd && v < 0xfd) || (f === 0xfe && v <= 0xffff) || (f === 0xff && v <= 0xffffffff))
      throw new Error(`${what}的 CompactSize 不是最短編碼。`);
    if (v > b.length) throw new Error(`${what}是 ${v}，比整筆資料還長。`);
    return v;
  };
  const mark = (name: string, start: number, wit = false) =>
    spans.push({ name, start, end: p, wit });
  try {
    let s = p;
    const version = u32('version');
    mark('version', s);
    let segwit = false;
    let flag = 0;
    if (b[p] === 0x00) {
      s = p;
      p++;
      mark('marker', s, true);
      need(1, 'flag');
      flag = b[p];
      s = p;
      p++;
      mark('flag', s, true);
      if (flag === 0)
        return { ok: false, error: 'marker 之後的 flag 是 0x00；BIP 144 規定 flag 必須不為零。' };
      if (flag !== 1)
        return {
          ok: false,
          error: `flag 是 0x${flag.toString(16).padStart(2, '0')}；BIP 141 規定目前必須是 0x01。`,
        };
      segwit = true;
    }
    s = p;
    const nin = varint('txin_count');
    mark('txin_count', s);
    if (nin === 0) return { ok: false, error: '沒有任何輸入（txin_count = 0）。' };
    const ins: TxIn[] = [];
    for (let i = 0; i < nin; i++) {
      s = p;
      const prevout = rd(36, `輸入 ${i} 的 outpoint`);
      const ls = varint(`輸入 ${i} 的 scriptSig 長度`);
      const scriptSig = rd(ls, `輸入 ${i} 的 scriptSig`);
      const seq = u32(`輸入 ${i} 的 nSequence`);
      mark(`輸入 ${i}`, s);
      ins.push({ prevout, scriptSig, seq });
    }
    s = p;
    const nout = varint('txout_count');
    mark('txout_count', s);
    const outs: TxOut[] = [];
    for (let i = 0; i < nout; i++) {
      s = p;
      const v = rd(8, `輸出 ${i} 的金額`);
      let value = 0n;
      for (let k = 7; k >= 0; k--) value = (value << 8n) | BigInt(v[k]);
      const ls = varint(`輸出 ${i} 的 scriptPubKey 長度`);
      const spk = rd(ls, `輸出 ${i} 的 scriptPubKey`);
      mark(`輸出 ${i}`, s);
      outs.push({ raw: b.slice(s, p), value, spk });
    }
    const witness: Uint8Array[][] = [];
    if (segwit) {
      for (let i = 0; i < nin; i++) {
        s = p;
        const n = varint(`輸入 ${i} 的見證項目數`);
        const items: Uint8Array[] = [];
        for (let k = 0; k < n; k++) {
          const l = varint(`輸入 ${i} 見證第 ${k} 項的長度`);
          items.push(rd(l, `輸入 ${i} 見證第 ${k} 項`));
        }
        mark(`見證 ${i}`, s, true);
        witness.push(items);
      }
      if (witness.every((w) => w.length === 0))
        return {
          ok: false,
          error:
            '每個輸入的見證都是空的；BIP 144 規定見證為空時必須改用舊格式（沒有 marker 與 flag）。',
        };
    }
    s = p;
    const locktime = u32('nLockTime');
    mark('nLockTime', s);
    if (p !== b.length)
      return { ok: false, error: `交易在第 ${p} byte 就結束了，後面多出 ${b.length - p} bytes。` };
    return {
      ok: true,
      value: { version, segwit, flag, ins, outs, witness, locktime, bytes: b, spans },
    };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

/** The traditional serialization [nVersion][txins][txouts][nLockTime] (BIP 141 line 45). */
export function legacyBytes(tx: Tx): Uint8Array {
  return cat(...tx.spans.filter((s) => !s.wit).map((s) => tx.bytes.slice(s.start, s.end)));
}

export function sizes(tx: Tx) {
  const base = legacyBytes(tx).length;
  const total = tx.bytes.length;
  const weight = base * 3 + total;
  return { base, total, witness: total - base, weight, vsize: Math.ceil(weight / 4) };
}

export const txid = (tx: Tx) => rev(sha256d(legacyBytes(tx)));
export const wtxid = (tx: Tx) => rev(sha256d(tx.bytes));

/* ---------------- BIP 143 ---------------- */

const SIGHASH_NONE = 2;
const SIGHASH_SINGLE = 3;
const SIGHASH_ANYONECANPAY = 0x80;
const ZERO32: Uint8Array = new Uint8Array(32);

export interface Sighash143 {
  hashPrevouts: Uint8Array;
  hashSequence: Uint8Array;
  hashOutputs: Uint8Array;
  /** which branch produced each hash, for display */
  why: { prevouts: string; sequence: string; outputs: string };
  items: { name: string; bytes: Uint8Array }[];
  preimage: Uint8Array;
  sighash: Uint8Array;
}

export function sighash143(
  tx: Tx,
  nIn: number,
  script: Uint8Array,
  amount: bigint,
  nHashType: number
): Sighash143 {
  const acp = (nHashType & SIGHASH_ANYONECANPAY) !== 0;
  const base = nHashType & 0x1f;
  let hashPrevouts = ZERO32;
  let hashSequence = ZERO32;
  let hashOutputs = ZERO32;
  const why = { prevouts: '', sequence: '', outputs: '' };
  if (!acp) {
    hashPrevouts = sha256d(cat(...tx.ins.map((i) => i.prevout)));
    why.prevouts = `所有 ${tx.ins.length} 個 outpoint 的 dSHA256`;
  } else why.prevouts = '設了 ANYONECANPAY：32 個 0x00';
  if (!acp && base !== SIGHASH_SINGLE && base !== SIGHASH_NONE) {
    hashSequence = sha256d(cat(...tx.ins.map((i) => u32le(i.seq))));
    why.sequence = `所有 ${tx.ins.length} 個 nSequence 的 dSHA256`;
  } else why.sequence = '設了 ANYONECANPAY、SINGLE 或 NONE：32 個 0x00';
  if (base !== SIGHASH_SINGLE && base !== SIGHASH_NONE) {
    hashOutputs = sha256d(cat(...tx.outs.map((o) => o.raw)));
    why.outputs = `所有 ${tx.outs.length} 個輸出的 dSHA256`;
  } else if (base === SIGHASH_SINGLE && nIn < tx.outs.length) {
    hashOutputs = sha256d(tx.outs[nIn].raw);
    why.outputs = `SINGLE：只有輸出 ${nIn} 的 dSHA256`;
  } else
    why.outputs =
      base === SIGHASH_SINGLE
        ? `SINGLE，但輸入序號 ${nIn} 沒有同序號的輸出：32 個 0x00`
        : 'NONE：32 個 0x00';
  const inp = tx.ins[nIn];
  const items = [
    { name: 'nVersion', bytes: u32le(tx.version) },
    { name: 'hashPrevouts', bytes: hashPrevouts },
    { name: 'hashSequence', bytes: hashSequence },
    { name: 'outpoint', bytes: inp.prevout },
    { name: 'scriptCode', bytes: cat(compactSize(script.length), script) },
    { name: 'amount', bytes: u64le(amount) },
    { name: 'nSequence', bytes: u32le(inp.seq) },
    { name: 'hashOutputs', bytes: hashOutputs },
    { name: 'nLockTime', bytes: u32le(tx.locktime) },
    { name: 'nHashType', bytes: u32le(nHashType) },
  ];
  const preimage = cat(...items.map((i) => i.bytes));
  return {
    hashPrevouts,
    hashSequence,
    hashOutputs,
    why,
    items,
    preimage,
    sighash: sha256d(preimage),
  };
}
