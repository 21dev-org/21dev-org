/**
 * BIP 32 / 39 / 44 / 84 engine for the Bp3 figures (bitcoin/bips @0eb2775).
 *
 *  - HMAC-SHA512 and PBKDF2-HMAC-SHA512 come from WebCrypto (crypto.subtle).
 *  - Point math, RIPEMD-160, SHA-256, Base58 and bech32 come from @/lib (read only).
 *  - Nothing here generates randomness: every key is derived from an input
 *    the page supplies (a BIP test vector by default).
 *
 * Line references are to bip-0032.mediawiki unless noted.
 */
import {
  N,
  P,
  G,
  pointMul,
  pointAdd,
  compressPub,
  ripemd160,
  base58,
  big32,
  toBig,
  concat,
  segwitAddress,
  type Pt,
} from '@/lib/btc-keys';
import { sha256Sync, sha256dSync, utf8, bytesToHex } from '@/lib/sha256';
import type { Parsed } from '@/lib/validate';

export const HARD = 0x80000000;

export const hash160 = (b: Uint8Array) => ripemd160(sha256Sync(b));

/* ---------- Base58Check (encode via @/lib, decode here) ---------- */
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const b58check = (payload: Uint8Array) =>
  base58(concat(payload, sha256dSync(payload).slice(0, 4)));

export function b58decode(s: string): Uint8Array | null {
  let n = 0n;
  for (const c of s) {
    const v = B58.indexOf(c);
    if (v < 0) return null;
    n = n * 58n + BigInt(v);
  }
  let hexs = n === 0n ? '' : n.toString(16);
  if (hexs.length % 2) hexs = '0' + hexs;
  const body = new Uint8Array(hexs.length / 2);
  for (let i = 0; i < body.length; i++) body[i] = parseInt(hexs.slice(i * 2, i * 2 + 2), 16);
  let zeros = 0;
  while (zeros < s.length && s[zeros] === '1') zeros++;
  return concat(new Uint8Array(zeros), body);
}

/* ---------- WebCrypto primitives ---------- */
const buf = (b: Uint8Array) => b as unknown as BufferSource;

export async function hmacSha512(key: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey(
    'raw',
    buf(key),
    { name: 'HMAC', hash: 'SHA-512' },
    false,
    ['sign']
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, buf(data)));
}

/** BIP 39 lines 94–97: PBKDF2(HMAC-SHA512, password = mnemonic, salt = "mnemonic" + passphrase, 2048, 64 bytes), both NFKD. */
export async function mnemonicToSeed(mnemonic: string, passphrase = ''): Promise<Uint8Array> {
  const pw = utf8(mnemonic.normalize('NFKD'));
  const salt = utf8(('mnemonic' + passphrase).normalize('NFKD'));
  const k = await crypto.subtle.importKey('raw', buf(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-512', salt: buf(salt), iterations: 2048 },
    k,
    512
  );
  return new Uint8Array(bits);
}

/* ---------- extended keys ---------- */
export interface XKey {
  depth: number;
  parentFp: Uint8Array; // 4 bytes
  index: number; // uint32
  chain: Uint8Array; // 32 bytes
  priv?: bigint;
  pub: NonNullable<Pt>;
}

export const serP = (p: NonNullable<Pt>) => compressPub(p);
export const fingerprint = (k: XKey) => hash160(serP(k.pub)).slice(0, 4);
const ser32 = (i: number) =>
  new Uint8Array([(i >>> 24) & 255, (i >>> 16) & 255, (i >>> 8) & 255, i & 255]);

export type Derived = { ok: true; key: XKey; il: Uint8Array } | { ok: false; error: string };

/** Lines 148–152: I = HMAC-SHA512("Bitcoin seed", S); IL is the key, IR the chain code. */
export async function masterFromSeed(seed: Uint8Array): Promise<Derived> {
  const I = await hmacSha512(utf8('Bitcoin seed'), seed);
  const il = I.slice(0, 32);
  const k = toBig(il);
  if (k === 0n || k >= N) return { ok: false, error: 'parse256(IL) 為 0 或 ≥ n，主金鑰無效。' };
  return {
    ok: true,
    il,
    key: {
      depth: 0,
      parentFp: new Uint8Array(4),
      index: 0,
      chain: I.slice(32),
      priv: k,
      pub: pointMul(k, G)!,
    },
  };
}

/** Lines 74–81: CKDpriv. */
export async function ckdPriv(par: XKey, i: number): Promise<Derived> {
  if (par.priv === undefined) return { ok: false, error: '沒有父私鑰。' };
  const data =
    i >= HARD
      ? concat(new Uint8Array([0]), big32(par.priv), ser32(i))
      : concat(serP(par.pub), ser32(i));
  const I = await hmacSha512(par.chain, data);
  const il = I.slice(0, 32);
  const t = toBig(il);
  const k = (t + par.priv) % N;
  if (t >= N || k === 0n)
    return { ok: false, error: 'IL ≥ n 或子私鑰為 0：這個索引無效，改用下一個。' };
  return {
    ok: true,
    il,
    key: {
      depth: par.depth + 1,
      parentFp: fingerprint(par),
      index: i >>> 0,
      chain: I.slice(32),
      priv: k,
      pub: pointMul(k, G)!,
    },
  };
}

/** Lines 87–94: CKDpub — only for non-hardened i. */
export async function ckdPub(par: XKey, i: number): Promise<Derived> {
  if (i >= HARD) return { ok: false, error: '強化索引無法只用父公鑰推導（CKDpub 回傳失敗）。' };
  const I = await hmacSha512(par.chain, concat(serP(par.pub), ser32(i)));
  const il = I.slice(0, 32);
  const t = toBig(il);
  const K = t < N ? pointAdd(pointMul(t, G), par.pub) : null;
  if (!K) return { ok: false, error: 'IL ≥ n 或子公鑰為無窮遠點：這個索引無效。' };
  return {
    ok: true,
    il,
    key: {
      depth: par.depth + 1,
      parentFp: fingerprint(par),
      index: i >>> 0,
      chain: I.slice(32),
      pub: K,
    },
  };
}

export const neuter = (k: XKey): XKey => ({ ...k, priv: undefined });

/** Lines 130–138: 78-byte serialization + Base58Check. */
export function serializeX(k: XKey, version: number, asPriv: boolean): string {
  if (asPriv && k.priv === undefined) throw new Error('no private key');
  const keyData = asPriv ? concat(new Uint8Array([0]), big32(k.priv!)) : serP(k.pub);
  return b58check(
    concat(ser32(version), new Uint8Array([k.depth]), k.parentFp, ser32(k.index), k.chain, keyData)
  );
}

export const VERSIONS = {
  xpub: 0x0488b21e,
  xprv: 0x0488ade4,
  tpub: 0x043587cf,
  tprv: 0x04358394,
} as const;

export interface ParsedX {
  bytes: Uint8Array; // 82 bytes incl. checksum
  version: number;
  depth: number;
  parentFp: Uint8Array;
  index: number;
  chain: Uint8Array;
  keyData: Uint8Array;
  isPriv: boolean;
}
export type XCheck =
  | { ok: true; x: ParsedX; key: XKey }
  | { ok: false; error: string; stage: string; x?: ParsedX };

function liftEven(x: bigint): NonNullable<Pt> | null {
  if (x >= P) return null;
  const c = (((x * x) % P) * x + 7n) % P;
  let y = 1n;
  let b = c;
  let e = (P + 1n) / 4n;
  while (e > 0n) {
    if (e & 1n) y = (y * b) % P;
    b = (b * b) % P;
    e >>= 1n;
  }
  if ((y * y) % P !== c) return null;
  return { x, y };
}

/**
 * Import an extended key and apply the checks that test vector 5 exercises
 * (lines 289–308): checksum, version, depth-0 consistency, key-data prefix,
 * private key range (line 152), public key on curve (line 142).
 * Extra version bytes (e.g. BIP 84 zpub/zprv) can be allowed by the caller.
 */
export function parseXKey(raw: string, extra: { pub?: number[]; priv?: number[] } = {}): XCheck {
  const s = raw.trim();
  const d = b58decode(s);
  if (!d) return { ok: false, stage: 'base58', error: '含有 Base58 字母表以外的字元。' };
  if (d.length !== 82)
    return {
      ok: false,
      stage: 'length',
      error: `解碼後 ${d.length} bytes，應為 78 bytes 資料 + 4 bytes 校驗碼 = 82 bytes。`,
    };
  const payload = d.slice(0, 78);
  const ck = sha256dSync(payload).slice(0, 4);
  const v = ((d[0] << 24) | (d[1] << 16) | (d[2] << 8) | d[3]) >>> 0;
  const x: ParsedX = {
    bytes: d,
    version: v,
    depth: d[4],
    parentFp: d.slice(5, 9),
    index: ((d[9] << 24) | (d[10] << 16) | (d[11] << 8) | d[12]) >>> 0,
    chain: d.slice(13, 45),
    keyData: d.slice(45, 78),
    isPriv: false,
  };
  if (bytesToHex(ck) !== bytesToHex(d.slice(78)))
    return { ok: false, stage: 'checksum', error: '校驗碼不符（雙重 SHA-256 的前 4 bytes）。', x };
  const pubV: number[] = [VERSIONS.xpub, VERSIONS.tpub, ...(extra.pub ?? [])];
  const privV: number[] = [VERSIONS.xprv, VERSIONS.tprv, ...(extra.priv ?? [])];
  const isPub = pubV.includes(v);
  const isPriv = privV.includes(v);
  x.isPriv = isPriv;
  if (!isPub && !isPriv)
    return {
      ok: false,
      stage: 'version',
      error: `版本位元組 0x${v.toString(16).padStart(8, '0')} 不是已知的擴展金鑰版本。`,
      x,
    };
  const fpZero = x.parentFp.every((b) => b === 0);
  if (x.depth === 0 && !fpZero)
    return { ok: false, stage: 'depth', error: '深度為 0（主金鑰），父指紋卻不是 0x00000000。', x };
  if (x.depth === 0 && x.index !== 0)
    return { ok: false, stage: 'depth', error: '深度為 0（主金鑰），子索引卻不是 0。', x };
  const pre = x.keyData[0];
  const body = x.keyData.slice(1);
  if (isPub) {
    if (pre === 0x00)
      return {
        ok: false,
        stage: 'key',
        error: '版本是公鑰（pub），金鑰資料卻是私鑰格式（0x00 開頭）。',
        x,
      };
    if (pre !== 0x02 && pre !== 0x03)
      return {
        ok: false,
        stage: 'key',
        error: `公鑰前綴 0x${pre.toString(16).padStart(2, '0')} 無效：壓縮公鑰只能以 02 或 03 開頭。`,
        x,
      };
    const pt = liftEven(toBig(body));
    if (!pt) return { ok: false, stage: 'key', error: '公鑰的 X 座標不在 secp256k1 曲線上。', x };
    const odd = pre === 0x03;
    const pub = (pt.y & 1n) === (odd ? 1n : 0n) ? pt : { x: pt.x, y: P - pt.y };
    return {
      ok: true,
      x,
      key: { depth: x.depth, parentFp: x.parentFp, index: x.index, chain: x.chain, pub },
    };
  }
  if (pre !== 0x00)
    return {
      ok: false,
      stage: 'key',
      error:
        pre === 0x02 || pre === 0x03
          ? '版本是私鑰（prv），金鑰資料卻是公鑰格式（02／03 開頭）。'
          : `私鑰前綴 0x${pre.toString(16).padStart(2, '0')} 無效：私鑰資料必須是 0x00 ‖ ser256(k)。`,
      x,
    };
  const k = toBig(body);
  if (k === 0n || k >= N)
    return {
      ok: false,
      stage: 'key',
      error: `私鑰${k === 0n ? '為 0' : k === N ? '等於 n' : '≥ n'}，不在 1..n−1 範圍內。`,
      x,
    };
  return {
    ok: true,
    x,
    key: {
      depth: x.depth,
      parentFp: x.parentFp,
      index: x.index,
      chain: x.chain,
      priv: k,
      pub: pointMul(k, G)!,
    },
  };
}

/* ---------- paths ---------- */
/** "m/0'/1/2h" or "m/0H/1" → indices. Hardened marks: ' h H (BIP 32 writes i_H, BIP 44 writes i'). */
export function parsePath(raw: string): Parsed<number[]> {
  const s = raw.trim().replace(/\s+/g, '');
  if (s === '') return { ok: false, error: '請輸入路徑。' };
  const parts = s.split('/');
  if (parts[0] !== 'm') return { ok: false, error: '路徑必須以 m 開頭（例如 m/0H/1）。' };
  const out: number[] = [];
  for (const p of parts.slice(1)) {
    const m = /^(\d+)(['hH]?)$/.exec(p);
    if (!m) return { ok: false, error: `「${p}」不是有效的層級（數字，可加 ' 或 H 表示強化）。` };
    if (m[1].length > 1 && m[1][0] === '0') return { ok: false, error: `「${p}」有前導零。` };
    const n = Number(m[1]);
    if (n >= HARD)
      return { ok: false, error: `「${p}」超過 2³¹−1；強化索引請寫成 i' 而不是 i+2³¹。` };
    out.push(m[2] ? n + HARD : n);
  }
  if (out.length > 255) return { ok: false, error: '深度最多 255（深度欄位只有 1 byte）。' };
  return { ok: true, value: out };
}
export const fmtIndex = (i: number, mark = 'H') => (i >= HARD ? `${i - HARD}${mark}` : `${i}`);
export const fmtPath = (ix: number[], mark = 'H') =>
  ['m', ...ix.map((i) => fmtIndex(i, mark))].join('/');

/* ---------- leaf encodings ---------- */
export const wif = (k: bigint) =>
  b58check(concat(new Uint8Array([0x80]), big32(k), new Uint8Array([0x01])));
export const p2wpkh = (pub: NonNullable<Pt>, hrp = 'bc') =>
  segwitAddress(hrp, 0, hash160(serP(pub)));
export const p2pkh = (pub: NonNullable<Pt>) =>
  b58check(concat(new Uint8Array([0x00]), hash160(serP(pub))));

/* ---------- BIP 39 entropy ⇄ mnemonic ---------- */
export interface MnemonicBits {
  entropy: Uint8Array;
  ent: number; // bits
  cs: number; // checksum bits
  bits: string; // ENT + CS bits as '0'/'1'
  indices: number[];
  words: string[];
}

const toBits = (b: Uint8Array) => Array.from(b, (v) => v.toString(2).padStart(8, '0')).join('');

/** BIP 39 lines 40–66. */
export function entropyToMnemonic(entropy: Uint8Array, list: string[]): MnemonicBits {
  const ent = entropy.length * 8;
  const cs = ent / 32;
  const bits = toBits(entropy) + toBits(sha256Sync(entropy)).slice(0, cs);
  const indices: number[] = [];
  for (let i = 0; i < bits.length; i += 11) indices.push(parseInt(bits.slice(i, i + 11), 2));
  return { entropy, ent, cs, bits, indices, words: indices.map((i) => list[i]) };
}

export type MnemonicCheck =
  | { ok: true; m: MnemonicBits; checksumOk: boolean; expectedCs: string; gotCs: string }
  | { ok: false; error: string; unknown?: string[] };

/** Reverse direction, so a typed sentence can be checked (BIP 39 lines 108–111). */
export function checkMnemonic(phrase: string, list: string[]): MnemonicCheck {
  const words = phrase.normalize('NFKD').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return { ok: false, error: '請輸入助記詞。' };
  if (![12, 15, 18, 21, 24].includes(words.length))
    return {
      ok: false,
      error: `${words.length} 個字：BIP 39 的句子只有 12、15、18、21、24 個字（第 59–65 行的表）。`,
    };
  const unknown = words.filter((w) => !list.includes(w));
  if (unknown.length) return { ok: false, error: `不在英文字表裡：${unknown.join('、')}`, unknown };
  const indices = words.map((w) => list.indexOf(w));
  const bits = indices.map((i) => i.toString(2).padStart(11, '0')).join('');
  const cs = bits.length / 33;
  const ent = bits.length - cs;
  const entropy = new Uint8Array(ent / 8);
  for (let i = 0; i < entropy.length; i++) entropy[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  const expectedCs = toBits(sha256Sync(entropy)).slice(0, cs);
  const gotCs = bits.slice(ent);
  return {
    ok: true,
    m: { entropy, ent, cs, bits, indices, words },
    checksumOk: expectedCs === gotCs,
    expectedCs,
    gotCs,
  };
}
