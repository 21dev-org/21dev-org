/**
 * Output script descriptor engine for the Bp5 figures, written against
 * bitcoin/bips @0eb2775:
 *
 *  - checksum: bip-0380.mediawiki lines 99–113 (character set), 140–196 (reference code)
 *  - key expressions: 380 lines 63–89
 *  - pk / pkh / sh: bip-0381 lines 34–68
 *  - wpkh / wsh: bip-0382 lines 33–55
 *  - multi / sortedmulti: bip-0383 lines 29–66
 *  - combo: bip-0384 lines 27–33
 *  - raw / addr: bip-0385 lines 30–42
 *
 * BIP 32 derivation, Base58 decoding and xpub/xprv import come from Bp3Hd.ts and
 * bech32 address decoding from Bp3Bech32.ts (both read only). Every rejected input
 * returns a message naming the rule; nothing is repaired.
 */
import { N, P, G, pointMul, compressPub, uncompressPub, toBig, type Pt } from '@/lib/btc-keys';
import { sha256Sync, sha256dSync, bytesToHex, hexToBytes } from '@/lib/sha256';
import type { Parsed } from '@/lib/validate';
import { hash160, b58decode, parseXKey, ckdPriv, ckdPub, HARD, type XKey } from './Bp3Hd';
import { decodeSegwit } from './Bp3Bech32';

/* ---------------- checksum (380:99–196) ---------------- */

export const INPUT_CHARSET =
  '0123456789()[],\'/*abcdefgh@:$%{}IJKLMNOPQRSTUVWXYZ&+-.;<=>?!^_|~ijklmnopqrstuvwxyzABCDEFGH`#"\\ ';
export const CHECKSUM_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const GENERATOR = [0xf5dee51989n, 0xa9fdca3312n, 0x1bab10e32dn, 0x3706b1677an, 0x644d626ffdn];

export function descsumPolymod(symbols: number[]): bigint {
  let chk = 1n;
  for (const value of symbols) {
    const top = chk >> 35n;
    chk = ((chk & 0x7ffffffffn) << 5n) ^ BigInt(value);
    for (let i = 0; i < 5; i++) if ((top >> BigInt(i)) & 1n) chk ^= GENERATOR[i];
  }
  return chk;
}

export interface Sym {
  /** the character, or '' for an inserted group symbol */
  c: string;
  v: number;
}
/** descsum_expand, with the inserted group symbols marked. null = a character outside the set. */
export function descsumExpand(
  s: string
): { syms: Sym[]; bad?: undefined } | { syms?: undefined; bad: { ch: string; at: number } } {
  const syms: Sym[] = [];
  let groups: number[] = [];
  let at = 0;
  for (const c of s) {
    const v = INPUT_CHARSET.indexOf(c);
    if (v < 0) return { bad: { ch: c, at } };
    syms.push({ c, v: v & 31 });
    groups.push(v >> 5);
    if (groups.length === 3) {
      syms.push({ c: '', v: groups[0] * 9 + groups[1] * 3 + groups[2] });
      groups = [];
    }
    at++;
  }
  if (groups.length === 1) syms.push({ c: '', v: groups[0] });
  else if (groups.length === 2) syms.push({ c: '', v: groups[0] * 3 + groups[1] });
  return { syms };
}

/** descsum_create without the '#': the 8-character checksum, or null for a bad character. */
export function descsumCreate(s: string): string | null {
  const e = descsumExpand(s);
  if (!e.syms) return null;
  const c = descsumPolymod([...e.syms.map((x) => x.v), 0, 0, 0, 0, 0, 0, 0, 0]) ^ 1n;
  let out = '';
  for (let i = 0; i < 8; i++) out += CHECKSUM_CHARSET[Number((c >> BigInt(5 * (7 - i))) & 31n)];
  return out;
}

/** descsum_check exactly as in 380:173–180. */
export function descsumCheck(s: string): boolean {
  const cs = Array.from(s);
  if (cs.length < 9 || cs[cs.length - 9] !== '#') return false;
  const tail = cs.slice(-8);
  if (!tail.every((x) => CHECKSUM_CHARSET.includes(x))) return false;
  const e = descsumExpand(cs.slice(0, -9).join(''));
  if (!e.syms) return false;
  return (
    descsumPolymod([...e.syms.map((x) => x.v), ...tail.map((x) => CHECKSUM_CHARSET.indexOf(x))]) ===
    1n
  );
}

/* ---------------- key expressions (380:63–89) ---------------- */

export interface KeyExpr {
  text: string;
  origin?: { fp: string; path: number[]; text: string };
  kind: 'hex' | 'wif' | 'xpub' | 'xprv';
  /** hex / wif: the fixed key */
  pub?: NonNullable<Pt>;
  compressed: boolean;
  priv?: bigint;
  xkey?: XKey;
  /** steps after the extended key */
  path: number[];
  wildcard: null | 'unhardened' | 'hardened';
}

const md = (a: bigint) => ((a % P) + P) % P;
function sqrtP(a: bigint): bigint | null {
  let y = 1n;
  let b = md(a);
  let e = (P + 1n) / 4n;
  while (e > 0n) {
    if (e & 1n) y = (y * b) % P;
    b = (b * b) % P;
    e >>= 1n;
  }
  return (y * y) % P === md(a) ? y : null;
}

/** One `/NUM` or `/NUMh` element: NUM decimal < 2^31, hardened marker h or ' (380:73, 81, 89). */
function parseStep(p: string, where: string): Parsed<number> {
  if (p === '') return { ok: false, error: `${where}有空的路徑元素（多了一個斜線）。` };
  const m = /^(\d+)([h']?)$/.exec(p);
  if (!m) {
    if (/^\d+H$/.test(p))
      return {
        ok: false,
        error: `${where}的「${p}」用了大寫 H；強化記號只能是 h 或 '（380 第 89 行，原文第 247 行列為無效）。`,
      };
    return {
      ok: false,
      error: `${where}的「${p}」不是 NUM 或 NUMh（只能是十進位數字，可加 h 或 '）。`,
    };
  }
  const n = Number(m[1]);
  if (m[1].length > 10 || n >= HARD)
    return { ok: false, error: `${where}的索引 ${m[1]} 超出範圍：必須小於 2³¹（2147483648）。` };
  return { ok: true, value: m[2] ? n + HARD : n };
}

function decodeWif(s: string): Parsed<{ priv: bigint; compressed: boolean }> | null {
  const d = b58decode(s);
  if (!d || (d.length !== 37 && d.length !== 38)) return null;
  const body = d.slice(0, -4);
  if (bytesToHex(sha256dSync(body).slice(0, 4)) !== bytesToHex(d.slice(-4)))
    return { ok: false, error: 'WIF 私鑰的校驗碼不符。' };
  if (body[0] !== 0x80 && body[0] !== 0xef)
    return { ok: false, error: `WIF 版本位元組 0x${body[0].toString(16)} 不是 0x80 或 0xef。` };
  if (body.length === 34 && body[33] !== 0x01)
    return { ok: false, error: 'WIF 私鑰的壓縮旗標必須是 0x01。' };
  const k = toBig(body.slice(1, 33));
  if (k === 0n || k >= N) return { ok: false, error: 'WIF 私鑰不在 1..n−1 範圍內。' };
  return { ok: true, value: { priv: k, compressed: body.length === 34 } };
}

export function parseKeyExpr(raw: string): Parsed<KeyExpr> {
  let s = raw;
  if (s === '') return { ok: false, error: '金鑰表達式是空的。' };
  let origin: KeyExpr['origin'];
  if (s.startsWith('[')) {
    const close = s.indexOf(']');
    if (close < 0) return { ok: false, error: '金鑰來源資訊少了右方括號 ]。' };
    const inner = s.slice(1, close);
    const parts = inner.split('/');
    if (!/^[0-9a-fA-F]{8}$/.test(parts[0]))
      return {
        ok: false,
        error: /^[0-9a-fA-F]*$/.test(parts[0])
          ? `指紋必須剛好 8 個十六進位字元，這裡是 ${parts[0].length} 個（380 第 72 行）。`
          : `指紋「${parts[0]}」不是十六進位（380 第 72 行）。`,
      };
    const path: number[] = [];
    for (const p of parts.slice(1)) {
      if (p === '*' || p === '*h' || p === "*'")
        return {
          ok: false,
          error: '來源資訊裡不能有子項目記號 /*（只能是 /NUM 或 /NUMh，380 第 73 行）。',
        };
      const r = parseStep(p, '來源路徑');
      if (!r.ok) return r;
      path.push(r.value);
    }
    origin = { fp: parts[0].toLowerCase(), path, text: s.slice(0, close + 1) };
    s = s.slice(close + 1);
    if (s.startsWith('['))
      return { ok: false, error: '只能有一段金鑰來源資訊，這裡有兩段 [..][..]。' };
    if (s === '') return { ok: false, error: '來源資訊後面沒有金鑰。' };
  } else if (s.includes(']')) {
    return { ok: false, error: '有右方括號 ] 卻沒有左方括號 [：來源資訊必須以 [ 開頭。' };
  }
  const base = { text: raw, origin, path: [] as number[], wildcard: null };

  if (/^[0-9a-fA-F]+$/.test(s) && (s.length === 66 || s.length === 130)) {
    const b = hexToBytes(s);
    if (s.length === 66) {
      if (b[0] !== 2 && b[0] !== 3)
        return { ok: false, error: '66 字元的壓縮公鑰必須以 02 或 03 開頭（380 第 77 行）。' };
      const x = toBig(b.slice(1));
      const y0 = x < P ? sqrtP(x * x * x + 7n) : null;
      if (y0 === null) return { ok: false, error: '這個 X 座標不在 secp256k1 曲線上。' };
      const y = (y0 & 1n) === BigInt(b[0] & 1) ? y0 : P - y0;
      return { ok: true, value: { ...base, kind: 'hex', pub: { x, y }, compressed: true } };
    }
    if (b[0] !== 4)
      return { ok: false, error: '130 字元的未壓縮公鑰必須以 04 開頭（380 第 78 行）。' };
    const x = toBig(b.slice(1, 33));
    const y = toBig(b.slice(33));
    if (x >= P || y >= P || md(y * y - x * x * x - 7n) !== 0n)
      return { ok: false, error: '這個 (X, Y) 不在 secp256k1 曲線上。' };
    return { ok: true, value: { ...base, kind: 'hex', pub: { x, y }, compressed: false } };
  }
  if (/^[0-9a-fA-F]+$/.test(s) && !/^[xt](pub|prv)/.test(s))
    return {
      ok: false,
      error: `十六進位公鑰必須是 66 字元（壓縮）或 130 字元（未壓縮），這裡是 ${s.length} 字元。`,
    };

  const slash = s.indexOf('/');
  const head = slash < 0 ? s : s.slice(0, slash);
  const rest = slash < 0 ? '' : s.slice(slash + 1);

  const w = decodeWif(head);
  if (w) {
    if (!w.ok) return w;
    if (slash >= 0)
      return {
        ok: false,
        error:
          'WIF 私鑰後面不能接推導步驟（/NUM 或 /*）：只有擴展金鑰可以推導（380 第 80–82 行）。',
      };
    const pub = pointMul(w.value.priv, G)!;
    return {
      ok: true,
      value: { ...base, kind: 'wif', priv: w.value.priv, pub, compressed: w.value.compressed },
    };
  }

  const xk = parseXKey(head);
  if (!xk.ok) {
    if (/^[xt](pub|prv)/.test(head)) return { ok: false, error: `擴展金鑰無效：${xk.error}` };
    return {
      ok: false,
      error: `「${head.length > 24 ? head.slice(0, 24) + '…' : head}」不是十六進位公鑰、WIF 私鑰或 xpub／xprv。`,
    };
  }
  const path: number[] = [];
  let wildcard: KeyExpr['wildcard'] = null;
  if (slash >= 0) {
    const parts = rest.split('/');
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p === '*' || p === '*h' || p === "*'") {
        if (i !== parts.length - 1)
          return { ok: false, error: '/* 只能是最後一步（380 第 82 行）。' };
        wildcard = p === '*' ? 'unhardened' : 'hardened';
        break;
      }
      if (p === '*H')
        return { ok: false, error: "子項目記號只能是 /* 或 /*h（或 /*'），不能用大寫 H。" };
      const r = parseStep(p, '推導路徑');
      if (!r.ok) return r;
      path.push(r.value);
    }
  }
  return {
    ok: true,
    value: {
      ...base,
      kind: xk.x.isPriv ? 'xprv' : 'xpub',
      xkey: xk.key,
      priv: xk.key.priv,
      compressed: true,
      path,
      wildcard,
    },
  };
}

/** The public key this expression gives for child `i` (i is ignored without /*). */
export async function deriveKey(
  k: KeyExpr,
  i: number
): Promise<Parsed<{ pub: NonNullable<Pt>; bytes: Uint8Array }>> {
  if (!k.xkey) {
    const bytes = k.compressed ? compressPub(k.pub!) : uncompressPub(k.pub!);
    return { ok: true, value: { pub: k.pub!, bytes } };
  }
  const steps = [...k.path];
  if (k.wildcard) steps.push(k.wildcard === 'hardened' ? i + HARD : i);
  let cur = k.xkey;
  for (const st of steps) {
    if (st >= HARD && cur.priv === undefined)
      return {
        ok: false,
        error: '從 xpub 不能做強化推導（h）：需要 xprv（BIP 32 的 CKDpub 只能一般推導）。',
      };
    const r = cur.priv !== undefined ? await ckdPriv(cur, st) : await ckdPub(cur, st);
    if (!r.ok) return r;
    cur = r.key;
  }
  return { ok: true, value: { pub: cur.pub, bytes: compressPub(cur.pub) } };
}

/* ---------------- script expressions (381–385) ---------------- */

export type Ctx = 'top' | 'sh' | 'wsh';
export type Node =
  | { fn: 'pk' | 'pkh' | 'wpkh' | 'combo'; key: KeyExpr }
  | { fn: 'sh' | 'wsh'; sub: Node }
  | { fn: 'multi' | 'sortedmulti'; k: number; keys: KeyExpr[] }
  | { fn: 'raw'; hex: string }
  | { fn: 'addr'; addr: string; spk: string };

const CTX_NAME: Record<Ctx, string> = { top: '最外層', sh: ' sh() 裡', wsh: ' wsh() 裡' };
/** Where each expression may appear. */
const ALLOWED: Record<string, { ctx: Ctx[]; rule: string }> = {
  pk: { ctx: ['top', 'sh', 'wsh'], rule: '381 第 36 行：任何位置都可以' },
  pkh: { ctx: ['top', 'sh', 'wsh'], rule: '381 第 48 行：最外層、sh() 或 wsh() 裡' },
  sh: { ctx: ['top'], rule: '381 第 60 行：只能在最外層' },
  wpkh: { ctx: ['top', 'sh'], rule: '382 第 35 行：最外層或 sh() 裡' },
  wsh: { ctx: ['top', 'sh'], rule: '382 第 46 行：最外層或 sh() 裡' },
  multi: { ctx: ['top', 'sh', 'wsh'], rule: '383 第 37 行：最外層、sh() 或 wsh() 裡' },
  sortedmulti: { ctx: ['top', 'sh', 'wsh'], rule: '383 第 37 行：最外層、sh() 或 wsh() 裡' },
  combo: { ctx: ['top'], rule: '384 第 30 行：只能在最外層' },
  raw: { ctx: ['top'], rule: '385 第 34 行：只能在最外層' },
  addr: { ctx: ['top'], rule: '385 第 40 行：只能在最外層' },
};

function splitArgs(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of s) {
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (c === ',' && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += c;
  }
  out.push(cur);
  return out;
}

function addrToSpk(a: string): Parsed<string> {
  const sw = decodeSegwit(a, '350');
  if (sw.ok) return { ok: true, value: sw.s.spk };
  const d = b58decode(a);
  if (d && d.length === 25) {
    const body = d.slice(0, 21);
    if (bytesToHex(sha256dSync(body).slice(0, 4)) === bytesToHex(d.slice(21))) {
      const h = bytesToHex(body.slice(1));
      if (body[0] === 0x00 || body[0] === 0x6f) return { ok: true, value: `76a914${h}88ac` };
      if (body[0] === 0x05 || body[0] === 0xc4) return { ok: true, value: `a914${h}87` };
    }
  }
  return { ok: false, error: `「${a}」不是有效的地址（Base58Check 或 bech32／bech32m）。` };
}

/** Script size of multi(k, keys) for the 520-byte check (383:42–46). */
const multiSize = (n: number, k: number, keys: KeyExpr[]) =>
  (k <= 16 ? 1 : 2) +
  keys.reduce((a, x) => a + (x.compressed ? 34 : 66), 0) +
  (n <= 16 ? 1 : 2) +
  1;

export function parseScript(s: string, ctx: Ctx = 'top', inWsh = false): Parsed<Node> {
  const m = /^([a-z_]+)\((.*)\)$/s.exec(s);
  if (!m) {
    if (ctx !== 'top')
      return {
        ok: false,
        error: `${CTX_NAME[ctx].replace(' 裡', '').trim()} 只接受腳本表達式，「${s.slice(0, 20)}${s.length > 20 ? '…' : ''}」不是。`,
      };
    return { ok: false, error: '最外層必須是一個腳本表達式，例如 pkh(KEY)。' };
  }
  const [, fn, body] = m;
  const al = ALLOWED[fn];
  if (!al) return { ok: false, error: `不認得 ${fn}()：這一頁只解析 BIP 381–385 的腳本表達式。` };
  if (!al.ctx.includes(ctx))
    return { ok: false, error: `${fn}() 不能放在${CTX_NAME[ctx]}（${al.rule}）。` };
  const args = splitArgs(body);
  const needKey = (a: string): Parsed<KeyExpr> => {
    if (a.includes('('))
      return {
        ok: false,
        error: `${fn}() 只接受金鑰表達式，不接受腳本「${a.slice(0, a.indexOf('('))}(…)」。`,
      };
    const r = parseKeyExpr(a);
    if (!r.ok) return r;
    if (!r.value.compressed) {
      if (fn === 'wpkh') return { ok: false, error: 'wpkh() 只能放壓縮公鑰（382 第 37 行）。' };
      if (inWsh) return { ok: false, error: 'wsh() 底下的金鑰都必須是壓縮公鑰（382 第 50 行）。' };
    }
    return r;
  };
  switch (fn) {
    case 'pk':
    case 'pkh':
    case 'wpkh':
    case 'combo': {
      if (args.length !== 1) return { ok: false, error: `${fn}() 只接受一個金鑰表達式。` };
      const k = needKey(args[0]);
      if (!k.ok) return k;
      return { ok: true, value: { fn, key: k.value } };
    }
    case 'sh':
    case 'wsh': {
      if (args.length !== 1) return { ok: false, error: `${fn}() 只接受一個腳本表達式。` };
      if (!args[0].includes('('))
        return {
          ok: false,
          error: `${fn}() 只接受腳本表達式，不接受金鑰（${fn === 'sh' ? '381 第 61' : '382 第 47'} 行）。`,
        };
      const sub = parseScript(args[0], fn, inWsh || fn === 'wsh');
      if (!sub.ok) return sub;
      return { ok: true, value: { fn, sub: sub.value } };
    }
    case 'multi':
    case 'sortedmulti': {
      if (args.length < 2) return { ok: false, error: `${fn}() 至少要有門檻與一把金鑰。` };
      if (!/^\d+$/.test(args[0]))
        return { ok: false, error: `門檻「${args[0]}」不是整數（383 第 34 行）。` };
      const k = Number(args[0]);
      const keys: KeyExpr[] = [];
      for (const a of args.slice(1)) {
        const r = needKey(a);
        if (!r.ok) return r;
        keys.push(r.value);
      }
      const n = keys.length;
      if (k < 1) return { ok: false, error: '門檻 k 至少要 1（原文第 99 行把門檻 0 列為無效）。' };
      if (k > n)
        return { ok: false, error: `門檻 ${k} 大於金鑰數 ${n}；k 必須 ≤ n（383 第 35 行）。` };
      if (ctx === 'top' && n > 3)
        return {
          ok: false,
          error: `最外層的 ${fn}() 最多 3 把金鑰，這裡有 ${n} 把（383 第 41 行）。`,
        };
      if (ctx === 'sh') {
        const size = multiSize(n, k, keys);
        if (size > 520)
          return {
            ok: false,
            error: `在 sh() 裡，這個腳本是 redeemScript，要整段推進 scriptSig；${n} 把金鑰組成 ${size} bytes，超過 520 bytes 上限（383 第 42–46 行）。`,
          };
      }
      if (n > 20) return { ok: false, error: `金鑰最多 20 把，這裡有 ${n} 把（383 第 47 行）。` };
      return { ok: true, value: { fn, k, keys } };
    }
    case 'raw': {
      if (!/^([0-9a-fA-F]{2})*$/.test(body) || body === '')
        return { ok: false, error: `raw() 需要偶數長度的十六進位腳本，「${body}」不是。` };
      return { ok: true, value: { fn, hex: body.toLowerCase() } };
    }
    case 'addr': {
      const r = addrToSpk(body);
      if (!r.ok) return r;
      return { ok: true, value: { fn, addr: body, spk: r.value } };
    }
  }
  return { ok: false, error: '無法解析。' };
}

export interface Desc {
  node: Node;
  payload: string;
  checksum?: string;
  /** the checksum computed over the payload */
  expected: string;
  ranged: boolean;
}

/** A full descriptor: SCRIPT, optionally followed by #CHECKSUM (380:47–50, 115–117). */
export function parseDescriptor(raw: string): Parsed<Desc> {
  const s = raw.trim();
  if (s === '') return { ok: false, error: '請輸入描述符。' };
  const hash = s.lastIndexOf('#');
  const payload = hash < 0 ? s : s.slice(0, hash);
  const checksum = hash < 0 ? undefined : s.slice(hash + 1);
  const expected = descsumCreate(payload);
  if (expected === null) {
    const e = descsumExpand(payload);
    return {
      ok: false,
      error: `第 ${(e.bad?.at ?? 0) + 1} 個字元「${e.bad?.ch}」不在描述符字元集裡（380 第 101–108 行）。`,
    };
  }
  if (checksum !== undefined) {
    if (checksum.length !== 8)
      return { ok: false, error: `# 後面的校驗碼要剛好 8 個字元，這裡是 ${checksum.length} 個。` };
    if (!descsumCheck(s))
      return { ok: false, error: `校驗碼不符：這個描述符的校驗碼應該是 ${expected}。` };
  }
  const n = parseScript(payload);
  if (!n.ok) return n;
  const ranged = /\/\*(h|')?(?=[,)])/.test(payload);
  return { ok: true, value: { node: n.value, payload, checksum, expected, ranged } };
}

/* ---------------- evaluation ---------------- */

const push = (b: Uint8Array) => {
  if (b.length >= 0x4c) throw new Error('push too long');
  return bytesToHex(new Uint8Array([b.length])) + bytesToHex(b);
};
/** k and n: OP_0..OP_16, otherwise a minimal signed little-endian push (383:54–56). */
function scriptNum(n: number): string {
  if (n === 0) return '00';
  if (n <= 16) return (0x50 + n).toString(16);
  const bytes: number[] = [];
  let v = n;
  while (v > 0) {
    bytes.push(v & 0xff);
    v >>= 8;
  }
  if (bytes[bytes.length - 1] & 0x80) bytes.push(0);
  return push(new Uint8Array(bytes));
}

export interface Out {
  label: string;
  spk: string;
  /** redeemScript (sh) or witnessScript (wsh) */
  redeem?: string;
  witness?: string;
}
export interface Evaluated {
  outs: Out[];
  keys: { text: string; hex: string }[];
}

const h160 = (hex: string) => bytesToHex(hash160(hexToBytes(hex)));

async function evalNode(n: Node, i: number, keys: Evaluated['keys']): Promise<Parsed<Out[]>> {
  const key = async (k: KeyExpr) => {
    const r = await deriveKey(k, i);
    if (r.ok) keys.push({ text: k.text, hex: bytesToHex(r.value.bytes) });
    return r;
  };
  switch (n.fn) {
    case 'pk': {
      const r = await key(n.key);
      if (!r.ok) return r;
      return { ok: true, value: [{ label: 'P2PK', spk: push(r.value.bytes) + 'ac' }] };
    }
    case 'pkh': {
      const r = await key(n.key);
      if (!r.ok) return r;
      return {
        ok: true,
        value: [{ label: 'P2PKH', spk: `76a914${h160(bytesToHex(r.value.bytes))}88ac` }],
      };
    }
    case 'wpkh': {
      const r = await key(n.key);
      if (!r.ok) return r;
      return {
        ok: true,
        value: [{ label: 'P2WPKH', spk: `0014${h160(bytesToHex(r.value.bytes))}` }],
      };
    }
    case 'combo': {
      const r = await key(n.key);
      if (!r.ok) return r;
      const pk = bytesToHex(r.value.bytes);
      const out: Out[] = [
        { label: 'P2PK', spk: push(r.value.bytes) + 'ac' },
        { label: 'P2PKH', spk: `76a914${h160(pk)}88ac` },
      ];
      if (n.key.compressed) {
        const w = `0014${h160(pk)}`;
        out.push({ label: 'P2WPKH', spk: w });
        out.push({ label: 'P2SH-P2WPKH', spk: `a914${h160(w)}87`, redeem: w });
      }
      return { ok: true, value: out };
    }
    case 'multi':
    case 'sortedmulti': {
      const ks: string[] = [];
      for (const k of n.keys) {
        const r = await key(k);
        if (!r.ok) return r;
        ks.push(bytesToHex(r.value.bytes));
      }
      if (n.fn === 'sortedmulti') ks.sort();
      const script =
        scriptNum(n.k) + ks.map((k) => push(hexToBytes(k))).join('') + scriptNum(ks.length) + 'ae';
      return { ok: true, value: [{ label: n.fn === 'multi' ? '多簽' : '排序多簽', spk: script }] };
    }
    case 'sh': {
      const r = await evalNode(n.sub, i, keys);
      if (!r.ok) return r;
      const inner = r.value[0];
      return {
        ok: true,
        value: [
          {
            label: 'P2SH',
            spk: `a914${h160(inner.spk)}87`,
            redeem: inner.spk,
            witness: inner.witness,
          },
        ],
      };
    }
    case 'wsh': {
      const r = await evalNode(n.sub, i, keys);
      if (!r.ok) return r;
      const inner = r.value[0];
      return {
        ok: true,
        value: [
          {
            label: 'P2WSH',
            spk: `0020${bytesToHex(sha256Sync(hexToBytes(inner.spk)))}`,
            witness: inner.spk,
          },
        ],
      };
    }
    case 'raw':
      return { ok: true, value: [{ label: 'raw', spk: n.hex }] };
    case 'addr':
      return { ok: true, value: [{ label: 'addr', spk: n.spk }] };
  }
}

export async function evaluate(d: Desc, i: number): Promise<Parsed<Evaluated>> {
  const keys: Evaluated['keys'] = [];
  const r = await evalNode(d.node, i, keys);
  if (!r.ok) return r;
  return { ok: true, value: { outs: r.value, keys } };
}
