/**
 * BIP 322 generic signed messages (bitcoin/bips @0eb2775, bip-0322.mediawiki).
 *
 *  - messageHash: sha256_tag(m), tag "BIP0322-signed-message" (322:148–149)
 *  - toSpend / toSign: the two virtual transactions (322:136–163)
 *  - verifySimple: decodes an "smp" (or unprefixed, 322:98–99) witness stack and checks it
 *    for P2WPKH, standard P2WSH multisig and P2TR key path. Every other script, and the
 *    "ful" / "pof" formats, end as "inconclusive" here — this is a teaching figure, not a
 *    full script interpreter (322:251 allows that output).
 */
import { N, P, G, pointMul, pointAdd, modInv, liftX, toBig, concat, type Pt } from '@/lib/btc-keys';
import { sha256Sync, sha256dSync, utf8, bytesToHex } from '@/lib/sha256';
import { decodeSegwit } from './Bp3Bech32';
import { b58decode, hash160 } from './Bp3Hd';
import { parseTx } from './Bp3Psbt';

export const tagged = (tag: string, msg: Uint8Array) => {
  const t = sha256Sync(utf8(tag));
  return sha256Sync(concat(t, t, msg));
};
export const messageHash = (m: string) => tagged('BIP0322-signed-message', utf8(m));

const u32 = (n: number) =>
  new Uint8Array([n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]);
const cs = (n: number) =>
  n < 0xfd ? new Uint8Array([n]) : new Uint8Array([0xfd, n & 255, (n >>> 8) & 255]);
const withLen = (b: Uint8Array) => concat(cs(b.length), b);
const ZERO8 = new Uint8Array(8);
const display = (internal: Uint8Array) => bytesToHex(internal.slice().reverse());

export type Spk =
  | {
      ok: true;
      spk: Uint8Array;
      kind: 'p2wpkh' | 'p2wsh' | 'p2tr' | 'p2pkh' | 'p2sh' | 'segwit';
      program?: Uint8Array;
    }
  | { ok: false; error: string };

/** Address → scriptPubKey (message_challenge, 322:150–151). */
export function addressToSpk(addr: string): Spk {
  const a = addr.trim();
  if (a === '') return { ok: false, error: '請輸入地址。' };
  if (/^(bc|tb)1/i.test(a)) {
    const r = decodeSegwit(a, '350');
    if (!r.ok) return { ok: false, error: r.error };
    const prog = Uint8Array.from(r.s.program);
    const spk = Uint8Array.from(r.s.spk.match(/../g)!.map((x) => parseInt(x, 16)));
    const kind =
      r.s.version === 0 && prog.length === 20
        ? 'p2wpkh'
        : r.s.version === 0
          ? 'p2wsh'
          : r.s.version === 1 && prog.length === 32
            ? 'p2tr'
            : 'segwit';
    return { ok: true, spk, kind, program: prog };
  }
  const d = b58decode(a);
  if (!d || d.length !== 25)
    return { ok: false, error: '不是可辨識的 Base58Check 或 bech32 地址。' };
  const payload = d.slice(0, 21);
  if (bytesToHex(sha256dSync(payload).slice(0, 4)) !== bytesToHex(d.slice(21)))
    return { ok: false, error: 'Base58Check 校驗碼不符。' };
  const h = payload.slice(1);
  if (payload[0] === 0x00)
    return {
      ok: true,
      kind: 'p2pkh',
      program: h,
      spk: concat(new Uint8Array([0x76, 0xa9, 0x14]), h, new Uint8Array([0x88, 0xac])),
    };
  if (payload[0] === 0x05)
    return {
      ok: true,
      kind: 'p2sh',
      program: h,
      spk: concat(new Uint8Array([0xa9, 0x14]), h, new Uint8Array([0x87])),
    };
  return {
    ok: false,
    error: `版本位元組 0x${payload[0].toString(16)} 不是主網 P2PKH（0x00）或 P2SH（0x05）。`,
  };
}

/** 322:136–146 — legacy serialization (no witness), so this is also what the txid hashes. */
export function toSpend(msgHash: Uint8Array, challenge: Uint8Array) {
  const raw = concat(
    u32(0), // nVersion
    cs(1),
    new Uint8Array(32), // prevout.hash = 000…000
    u32(0xffffffff), // prevout.n
    withLen(concat(new Uint8Array([0x00, 0x20]), msgHash)), // OP_0 PUSH32[message_hash]
    u32(0), // nSequence
    cs(1),
    ZERO8, // nValue
    withLen(challenge),
    u32(0) // nLockTime
  );
  const id = sha256dSync(raw);
  return { raw, idInternal: id, txid: display(id) };
}

/** 322:153–163, with the simple-format defaults (version, locktime, sequence = 0). */
export function toSign(spendId: Uint8Array, opts = { version: 0, locktime: 0, sequence: 0 }) {
  const raw = concat(
    u32(opts.version),
    cs(1),
    spendId,
    u32(0),
    cs(0), // empty scriptSig
    u32(opts.sequence),
    cs(1),
    ZERO8,
    withLen(new Uint8Array([0x6a])), // OP_RETURN
    u32(opts.locktime)
  );
  return { raw, txid: display(sha256dSync(raw)) };
}

/* ---------- witness stack ---------- */
export function parseStack(b: Uint8Array): Uint8Array[] | null {
  let i = 0;
  const rd = () => {
    if (i >= b.length) throw 0;
    const f = b[i++];
    if (f < 0xfd) return f;
    if (f === 0xfd) {
      if (i + 2 > b.length) throw 0;
      const v = b[i] | (b[i + 1] << 8);
      i += 2;
      return v;
    }
    throw 0;
  };
  try {
    const n = rd();
    const out: Uint8Array[] = [];
    for (let k = 0; k < n; k++) {
      const l = rd();
      if (i + l > b.length) return null;
      out.push(b.slice(i, i + l));
      i += l;
    }
    return i === b.length ? out : null;
  } catch {
    return null;
  }
}

/* ---------- ECDSA (strict DER, low-S per 322:255) ---------- */
function parseDer(sig: Uint8Array): { r: bigint; s: bigint } | string {
  if (sig.length < 8 || sig[0] !== 0x30 || sig[1] !== sig.length - 2)
    return '不是嚴格的 DER 編碼。';
  let i = 2;
  const int = () => {
    if (sig[i++] !== 0x02) throw 0;
    const l = sig[i++];
    if (!l || i + l > sig.length) throw 0;
    const v = sig.slice(i, i + l);
    if (v[0] & 0x80) throw 0;
    if (l > 1 && v[0] === 0 && !(v[1] & 0x80)) throw 0;
    i += l;
    return toBig(v);
  };
  try {
    const r = int();
    const s = int();
    if (i !== sig.length) return '不是嚴格的 DER 編碼。';
    return { r, s };
  } catch {
    return '不是嚴格的 DER 編碼。';
  }
}

export function ecdsaVerify(z: Uint8Array, sigDer: Uint8Array, pub: Uint8Array): true | string {
  const rs = parseDer(sigDer);
  if (typeof rs === 'string') return rs;
  const { r, s } = rs;
  if (r <= 0n || r >= N || s <= 0n || s >= N) return 'r 或 s 不在 1..n−1。';
  if (s > N / 2n) return 's 不是 low-S（LOW_S 規則）。';
  if (pub.length !== 33 || (pub[0] !== 2 && pub[0] !== 3)) return '公鑰不是 33 bytes 壓縮公鑰。';
  let Q: Pt;
  try {
    const p = liftX(toBig(pub.slice(1)))!;
    Q = (p.y & 1n) === BigInt(pub[0] & 1) ? p : { x: p.x, y: P - p.y };
  } catch {
    return '公鑰不在曲線上。';
  }
  const w = modInv(s, N);
  const e = toBig(z) % N;
  const R = pointAdd(pointMul((e * w) % N, G), pointMul((r * w) % N, Q));
  if (!R || R.x % N !== r) return 'ECDSA 簽章驗證失敗。';
  return true;
}

function schnorrVerify(m: Uint8Array, pkX: Uint8Array, sig: Uint8Array): true | string {
  let Pk: Pt;
  try {
    Pk = liftX(toBig(pkX));
  } catch {
    return '輸出公鑰無法 lift_x。';
  }
  const r = toBig(sig.slice(0, 32));
  const s = toBig(sig.slice(32, 64));
  if (r >= P || s >= N) return 'r ≥ p 或 s ≥ n。';
  const e = toBig(tagged('BIP0340/challenge', concat(sig.slice(0, 32), pkX, m))) % N;
  const R = pointAdd(pointMul(s, G), pointMul((N - e) % N, Pk));
  if (!R || R.y & 1n || R.x !== r) return 'Schnorr 簽章驗證失敗。';
  return true;
}

/** BIP 143 digest for input 0 of to_sign (amount 0). */
function bip143(spendId: Uint8Array, scriptCode: Uint8Array, hashType: number) {
  const prevout = concat(spendId, u32(0));
  const pre = concat(
    u32(0),
    sha256dSync(prevout),
    sha256dSync(u32(0)),
    prevout,
    withLen(scriptCode),
    ZERO8,
    u32(0),
    sha256dSync(concat(ZERO8, withLen(new Uint8Array([0x6a])))),
    u32(0),
    u32(hashType)
  );
  return sha256dSync(pre);
}

/** BIP 341 key-path SigMsg for input 0 of to_sign (one input, one output). */
function bip341(spendId: Uint8Array, spk: Uint8Array, hashType: number) {
  const msg = concat(
    new Uint8Array([0x00, hashType]), // epoch, hash_type
    u32(0),
    u32(0),
    sha256Sync(concat(spendId, u32(0))),
    sha256Sync(ZERO8),
    sha256Sync(withLen(spk)),
    sha256Sync(u32(0)),
    sha256Sync(concat(ZERO8, withLen(new Uint8Array([0x6a])))),
    new Uint8Array([0x00]), // spend_type: key path, no annex
    u32(0)
  );
  return tagged('TapSighash', msg);
}

export interface Step {
  label: string;
  value: string;
  ok?: boolean;
}
export type Verdict = 'valid' | 'invalid' | 'inconclusive';
export interface VerifyResult {
  verdict: Verdict;
  reason: string;
  steps: Step[];
  format?: string;
}

const b64 = (s: string): Uint8Array | null => {
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s) || s.length % 4) return null;
  try {
    return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
};

export function verify(message: string, address: string, signature: string): VerifyResult {
  const steps: Step[] = [];
  const done = (verdict: Verdict, reason: string, format?: string): VerifyResult => ({
    verdict,
    reason,
    steps,
    format,
  });
  const a = addressToSpk(address);
  if (!a.ok) return done('invalid', `地址：${a.error}`);
  const mh = messageHash(message);
  steps.push({ label: 'message_hash', value: bytesToHex(mh) });
  steps.push({ label: 'message_challenge', value: bytesToHex(a.spk) });
  const ts = toSpend(mh, a.spk);
  steps.push({ label: 'to_spend txid', value: ts.txid });
  steps.push({ label: 'to_sign txid', value: toSign(ts.idInternal).txid });

  const sig = signature.trim();
  if (sig === '') return done('invalid', '簽章是空的：太短，無法解碼。');
  const pre = sig.slice(0, 3);
  let format = 'smp';
  let body = sig;
  if (pre === 'smp' || pre === 'ful' || pre === 'pof') {
    format = pre;
    body = sig.slice(3);
  } else if (!b64(sig)) {
    return done('invalid', `開頭「${pre}」不是 smp／ful／pof，整串也不是有效的 Base64。`);
  } else {
    steps.push({ label: '前綴', value: '沒有前綴：依 322:98–99 當作 simple 試試看' });
  }
  const raw = b64(body);
  if (!raw) return done('invalid', 'Base64 解碼失敗。', format);
  if (format === 'ful' || format === 'pof') {
    if (format === 'ful' && !parseTx(raw).ok)
      return done('invalid', 'ful 前綴的內容無法解析成一筆完整交易。', format);
    return done('inconclusive', `${format} 格式：這張圖只驗 simple（smp）簽章。`, format);
  }
  const stack = parseStack(raw);
  if (!stack) return done('invalid', '無法解碼成見證堆疊（向量的向量）。', format);
  steps.push({
    label: '見證堆疊',
    value: `${stack.length} 個元素：${stack.map((x) => x.length + ' bytes').join('、') || '（空）'}`,
  });
  if (!stack.length) return done('invalid', '見證堆疊是空的：無法滿足任何腳本。', format);

  if (a.kind === 'p2wpkh') {
    if (stack.length !== 2)
      return done(
        'invalid',
        `P2WPKH 需要 2 個見證元素（簽章、公鑰），這裡有 ${stack.length} 個。`,
        format
      );
    const [s, pk] = stack;
    const h = hash160(pk);
    const match = bytesToHex(h) === bytesToHex(a.program!);
    steps.push({ label: 'HASH160(公鑰)', value: bytesToHex(h), ok: match });
    if (!match) return done('invalid', '公鑰的 HASH160 與地址裡的 20 bytes 不同。', format);
    const ht = s[s.length - 1];
    if (ht !== 0x01)
      return done(
        'invalid',
        `sighash 類型 0x${ht.toString(16)}：BIP 322 要求 SIGHASH_ALL。`,
        format
      );
    const sc = concat(new Uint8Array([0x76, 0xa9, 0x14]), a.program!, new Uint8Array([0x88, 0xac]));
    const z = bip143(ts.idInternal, sc, ht);
    steps.push({ label: 'BIP 143 sighash', value: bytesToHex(z) });
    const v = ecdsaVerify(z, s.slice(0, -1), pk);
    steps.push({ label: 'ECDSA', value: v === true ? '通過' : v, ok: v === true });
    return v === true
      ? done('valid', 'to_sign 的見證滿足 to_spend 的輸出。', format)
      : done('invalid', v, format);
  }
  if (a.kind === 'p2wsh') {
    const ws = stack[stack.length - 1];
    const match = bytesToHex(sha256Sync(ws)) === bytesToHex(a.program!);
    steps.push({ label: 'SHA256(最後一個元素)', value: bytesToHex(sha256Sync(ws)), ok: match });
    if (!match)
      return done(
        'invalid',
        '見證堆疊最後一個元素（witnessScript）的 SHA256 與地址裡的 32 bytes 不同。',
        format
      );
    // standard m-of-n CHECKMULTISIG only
    const n = ws.length ? ws[ws.length - 2] - 0x50 : 0;
    const m = ws[0] - 0x50;
    const keys: Uint8Array[] = [];
    let i = 1;
    while (i < ws.length - 2 && ws[i] === 0x21) {
      keys.push(ws.slice(i + 1, i + 34));
      i += 34;
    }
    if (ws[ws.length - 1] !== 0xae || i !== ws.length - 2 || keys.length !== n || m < 1 || m > n)
      return done(
        'inconclusive',
        'witnessScript 不是標準的 m-of-n CHECKMULTISIG：這張圖不執行一般腳本。',
        format
      );
    steps.push({ label: 'witnessScript', value: `${m}-of-${n} CHECKMULTISIG` });
    const sigs = stack.slice(1, -1);
    if (stack[0].length !== 0 || sigs.length !== m)
      return done('invalid', `需要 1 個空元素（CHECKMULTISIG 的多吃一個）加 ${m} 個簽章。`, format);
    let k = 0;
    for (const s of sigs) {
      if (s[s.length - 1] !== 0x01) return done('invalid', 'BIP 322 要求 SIGHASH_ALL。', format);
      const z = bip143(ts.idInternal, ws, 0x01);
      let hit = false;
      while (k < keys.length && !hit) {
        hit = ecdsaVerify(z, s.slice(0, -1), keys[k]) === true;
        k++;
      }
      if (!hit) {
        steps.push({ label: 'CHECKMULTISIG', value: '有簽章對不上任何剩下的公鑰', ok: false });
        return done('invalid', 'CHECKMULTISIG 失敗：簽章與公鑰對不上。', format);
      }
    }
    steps.push({ label: 'CHECKMULTISIG', value: `${m} 個簽章依序對上公鑰`, ok: true });
    return done('valid', 'to_sign 的見證滿足 to_spend 的輸出。', format);
  }
  if (a.kind === 'p2tr') {
    if (stack.length !== 1)
      return done('inconclusive', '不只一個見證元素：是腳本路徑花費，這張圖只驗金鑰路徑。', format);
    const s = stack[0];
    if (s.length !== 64 && s.length !== 65)
      return done('invalid', `金鑰路徑簽章必須是 64 或 65 bytes，這裡是 ${s.length}。`, format);
    const ht = s.length === 65 ? s[64] : 0x00;
    if (ht !== 0x00 && ht !== 0x01)
      return done('invalid', 'BIP 322 要求 SIGHASH_ALL 或 SIGHASH_DEFAULT。', format);
    const m = bip341(ts.idInternal, a.spk, ht);
    steps.push({ label: 'BIP 341 sighash', value: bytesToHex(m) });
    const v = schnorrVerify(m, a.program!, s.slice(0, 64));
    steps.push({ label: 'Schnorr（BIP 340）', value: v === true ? '通過' : v, ok: v === true });
    return v === true
      ? done('valid', 'to_sign 的見證滿足 to_spend 的輸出。', format)
      : done('invalid', v, format);
  }
  return done('inconclusive', `這張圖不驗 ${a.kind} 的簡單簽章。`, format);
}
