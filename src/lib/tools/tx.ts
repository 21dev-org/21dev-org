/**
 * Raw transaction decoder for /tools/tx-decoder/ and the paste box.
 *
 * Serialization: BIP 144 (marker 0x00, flag 0x01, witness after outputs).
 * txid  = SHA256d of the serialization without marker, flag and witnesses;
 * wtxid = SHA256d of the full serialization (equals txid with no witness).
 * weight = base size × 3 + total size (BIP 141); vsize = ceil(weight / 4).
 */
import { bytesToHex, hexToBytes, sha256dSync } from '@/lib/sha256';

export interface TxIn {
  prevTxid: string;
  vout: number;
  scriptSig: string;
  sequence: number;
  witness: string[];
  coinbase: boolean;
}
export interface TxOut {
  value: bigint;
  scriptPubKey: string;
}
export interface Tx {
  version: number;
  segwit: boolean;
  inputs: TxIn[];
  outputs: TxOut[];
  locktime: number;
  txid: string;
  wtxid: string;
  size: number;
  baseSize: number;
  weight: number;
  vsize: number;
}

class Reader {
  pos = 0;
  constructor(public b: Uint8Array) {}
  need(n: number, what: string) {
    if (this.pos + n > this.b.length)
      throw new Error(`讀到 ${what} 時資料提前結束（位置 ${this.pos}，還需要 ${n} 個位元組）。`);
  }
  bytes(n: number, what: string) {
    this.need(n, what);
    const out = this.b.slice(this.pos, this.pos + n);
    this.pos += n;
    return out;
  }
  u8(what: string) {
    this.need(1, what);
    return this.b[this.pos++];
  }
  u32(what: string) {
    const x = this.bytes(4, what);
    return (x[0] | (x[1] << 8) | (x[2] << 16) | (x[3] << 24)) >>> 0;
  }
  u64(what: string) {
    const x = this.bytes(8, what);
    let v = 0n;
    for (let i = 7; i >= 0; i--) v = (v << 8n) | BigInt(x[i]);
    return v;
  }
  varint(what: string): number {
    const f = this.u8(what);
    if (f < 0xfd) return f;
    if (f === 0xfd) {
      const x = this.bytes(2, what);
      return x[0] | (x[1] << 8);
    }
    if (f === 0xfe) return this.u32(what);
    const v = this.u64(what);
    if (v > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error(`${what} 的數值大得不合理。`);
    return Number(v);
  }
}

const rev = (b: Uint8Array) => bytesToHex(b.slice().reverse());

export function cleanHex(s: string): string {
  return s.replace(/\s+/g, '').replace(/^0x/i, '').toLowerCase();
}

export function decodeTx(input: string): Tx {
  const hex = cleanHex(input);
  if (!hex) throw new Error('請輸入交易的十六進位內容。');
  if (!/^[0-9a-f]+$/.test(hex)) throw new Error('含有十六進位以外的字元（只能是 0–9、a–f）。');
  if (hex.length % 2) throw new Error('十六進位字元數是奇數：每個位元組要 2 個字元。');
  const b = hexToBytes(hex);
  if (b.length < 10) throw new Error(`只有 ${b.length} 個位元組，太短，不可能是交易。`);
  const r = new Reader(b);
  const version = r.u32('版本') | 0;
  let segwit = false;
  if (b[r.pos] === 0x00) {
    const flag = b[r.pos + 1];
    if (flag !== 0x01)
      throw new Error(
        `版本之後是 0x00（SegWit 標記），但旗標是 0x${(flag ?? 0).toString(16)}，必須是 0x01。`
      );
    segwit = true;
    r.pos += 2;
  }
  const nIn = r.varint('輸入數量');
  if (nIn === 0) throw new Error('輸入數量是 0：沒有輸入的交易不合法。');
  if (nIn > b.length / 41) throw new Error(`輸入數量 ${nIn} 超過資料能容納的上限。`);
  const inputs: TxIn[] = [];
  for (let i = 0; i < nIn; i++) {
    const prev = r.bytes(32, `輸入 #${i} 的前一筆 txid`);
    const vout = r.u32(`輸入 #${i} 的 vout`);
    const sl = r.varint(`輸入 #${i} 的 scriptSig 長度`);
    const scriptSig = bytesToHex(r.bytes(sl, `輸入 #${i} 的 scriptSig`));
    const sequence = r.u32(`輸入 #${i} 的 nSequence`);
    const coinbase = prev.every((x) => x === 0) && vout === 0xffffffff;
    inputs.push({ prevTxid: rev(prev), vout, scriptSig, sequence, witness: [], coinbase });
  }
  const nOut = r.varint('輸出數量');
  if (nOut > b.length / 9) throw new Error(`輸出數量 ${nOut} 超過資料能容納的上限。`);
  const outputs: TxOut[] = [];
  for (let i = 0; i < nOut; i++) {
    const value = r.u64(`輸出 #${i} 的金額`);
    const sl = r.varint(`輸出 #${i} 的 scriptPubKey 長度`);
    outputs.push({ value, scriptPubKey: bytesToHex(r.bytes(sl, `輸出 #${i} 的 scriptPubKey`)) });
  }
  const witStart = r.pos;
  if (segwit) {
    for (let i = 0; i < nIn; i++) {
      const n = r.varint(`輸入 #${i} 的見證項目數`);
      for (let j = 0; j < n; j++) {
        const l = r.varint(`輸入 #${i} 見證第 ${j} 項的長度`);
        inputs[i].witness.push(bytesToHex(r.bytes(l, `輸入 #${i} 見證第 ${j} 項`)));
      }
    }
    if (inputs.every((x) => x.witness.length === 0))
      throw new Error('標示了 SegWit，但每個輸入的見證都是空的（Bitcoin Core 會拒絕這種序列化）。');
  }
  const witEnd = r.pos;
  const locktime = r.u32('nLockTime');
  if (r.pos !== b.length)
    throw new Error(
      `交易在第 ${r.pos} 個位元組就結束了，後面還多出 ${b.length - r.pos} 個位元組。`
    );

  let base: Uint8Array;
  if (segwit) {
    // version | (skip marker+flag) inputs+outputs | (skip witness) locktime
    const mid = b.slice(6, witStart);
    base = new Uint8Array(4 + mid.length + 4);
    base.set(b.slice(0, 4), 0);
    base.set(mid, 4);
    base.set(b.slice(witEnd), 4 + mid.length);
  } else base = b;

  const txid = rev(sha256dSync(base));
  const wtxid = segwit ? rev(sha256dSync(b)) : txid;
  const weight = base.length * 3 + b.length;
  return {
    version,
    segwit,
    inputs,
    outputs,
    locktime,
    txid,
    wtxid,
    size: b.length,
    baseSize: base.length,
    weight,
    vsize: Math.ceil(weight / 4),
  };
}

/* ---------------- scriptPubKey templates ---------------- */

export type ScriptKind =
  | 'p2pk'
  | 'p2pkh'
  | 'p2sh'
  | 'p2wpkh'
  | 'p2wsh'
  | 'p2tr'
  | 'p2a'
  | 'op_return'
  | 'multisig'
  | 'witness-unknown'
  | 'nonstandard';

export const SCRIPT_LABEL: Record<ScriptKind, string> = {
  p2pk: 'P2PK（直接付給公鑰）',
  p2pkh: 'P2PKH',
  p2sh: 'P2SH',
  p2wpkh: 'P2WPKH（SegWit v0）',
  p2wsh: 'P2WSH（SegWit v0）',
  p2tr: 'P2TR（Taproot，SegWit v1）',
  p2a: 'P2A 錨點輸出',
  op_return: 'OP_RETURN（資料輸出，無法花費）',
  multisig: '裸多簽（bare multisig）',
  'witness-unknown': '尚未定義的見證版本',
  nonstandard: '非標準腳本',
};

/** True if the hex is a sequence of well-formed data pushes (OP_0, 1–75, PUSHDATA1/2/4, OP_1NEGATE, OP_1–16). */
export function pushesOnly(h: string): boolean {
  let i = 0;
  while (i < h.length) {
    const op = parseInt(h.slice(i, i + 2), 16);
    i += 2;
    let n = 0;
    if (op === 0 || op === 0x4f || (op >= 0x51 && op <= 0x60)) continue;
    if (op >= 1 && op <= 0x4b) n = op;
    else if (op === 0x4c) {
      n = parseInt(h.slice(i, i + 2), 16);
      i += 2;
    } else if (op === 0x4d) {
      n = parseInt(h.slice(i + 2, i + 4) + h.slice(i, i + 2), 16);
      i += 4;
    } else return false;
    if (Number.isNaN(n) || i + n * 2 > h.length) return false;
    i += n * 2;
  }
  return true;
}

export function classifyScript(spk: string): ScriptKind {
  const h = spk.toLowerCase();
  if (/^(41(04[0-9a-f]{128})|21(0[23][0-9a-f]{64}))ac$/.test(h)) return 'p2pk';
  if (/^76a914[0-9a-f]{40}88ac$/.test(h)) return 'p2pkh';
  if (/^a914[0-9a-f]{40}87$/.test(h)) return 'p2sh';
  if (/^0014[0-9a-f]{40}$/.test(h)) return 'p2wpkh';
  if (/^0020[0-9a-f]{64}$/.test(h)) return 'p2wsh';
  if (/^5120[0-9a-f]{64}$/.test(h)) return 'p2tr';
  if (h === '51024e73') return 'p2a';
  if (h.startsWith('6a') && pushesOnly(h.slice(2))) return 'op_return';
  const op = parseInt(h.slice(0, 2), 16);
  const len = parseInt(h.slice(2, 4), 16);
  if ((op === 0 || (op >= 0x51 && op <= 0x60)) && len >= 2 && len <= 40 && h.length === 4 + len * 2)
    return 'witness-unknown';
  if (/^5[1-9a-f](21(0[23])[0-9a-f]{64}|41(04)[0-9a-f]{128})+5[1-9a-f]ae$/.test(h))
    return 'multisig';
  return 'nonstandard';
}

/* ---------------- human-readable meanings ---------------- */

export function describeSequence(seq: number, version: number): string[] {
  const out: string[] = [];
  if (seq === 0xffffffff) return ['最終值：不啟用 nLockTime，不表示 RBF，沒有相對時間鎖。'];
  if (seq === 0xfffffffe) out.push('啟用 nLockTime；不表示 BIP 125 可替換。');
  else
    out.push(
      '小於 0xfffffffe：讓 nLockTime 生效，並發出 BIP 125 可替換訊號（Bitcoin Core 28.0 起預設、29.0 起固定全面 RBF，替換已不看這個訊號）。'
    );
  if (version >= 2 && !(seq & 0x80000000)) {
    const v = seq & 0xffff;
    if (seq & 0x00400000)
      out.push(`相對時間鎖（BIP 68）：前一筆輸出確認後 ${v} × 512 秒 ≈ ${fmtDur(v * 512)}。`);
    else out.push(`相對時間鎖（BIP 68）：前一筆輸出確認後 ${v} 個區塊。`);
  }
  return out;
}

function fmtDur(sec: number) {
  if (sec < 3600) return `${Math.round(sec / 60)} 分鐘`;
  if (sec < 86400 * 2) return `${(sec / 3600).toFixed(1)} 小時`;
  return `${(sec / 86400).toFixed(1)} 天`;
}

export function describeLocktime(lt: number, inputs: TxIn[]): string {
  const enforced = inputs.some((i) => i.sequence !== 0xffffffff);
  if (lt === 0) return '0：不鎖定。';
  const what =
    lt < 500_000_000
      ? `區塊高度：只能被高度 ${(lt + 1).toLocaleString('en-US')} 以上的區塊收錄。`
      : `Unix 時間 ${new Date(lt * 1000).toISOString().replace('.000Z', 'Z')}：區塊的過去中位時間（MTP）超過它之後才能收錄。`;
  return enforced ? what : `${what}但所有輸入的 nSequence 都是 0xffffffff，所以不生效。`;
}

export function describeWitness(items: string[]): string | null {
  if (!items.length) return null;
  const len = (h: string) => h.length / 2;
  let stack = items;
  let annex = false;
  if (stack.length >= 2 && stack[stack.length - 1].startsWith('50')) {
    annex = true;
    stack = stack.slice(0, -1);
  }
  const tail = annex ? '；最後一項以 0x50 開頭，是 annex（BIP 341）' : '';
  if (stack.length === 1 && (len(stack[0]) === 64 || len(stack[0]) === 65)) {
    const ht =
      len(stack[0]) === 64
        ? '64 位元組，SIGHASH_DEFAULT'
        : `65 位元組，最後一個位元組 0x${stack[0].slice(-2)} 是 sighash 類型`;
    return `Taproot key-path 花費：只有一個 Schnorr 簽章（${ht}）${tail}。`;
  }
  const last = stack[stack.length - 1];
  const cb = len(last);
  if (
    stack.length >= 2 &&
    cb >= 33 &&
    (cb - 33) % 32 === 0 &&
    (cb - 33) / 32 <= 128 &&
    (parseInt(last.slice(0, 2), 16) & 0xfe) === 0xc0
  )
    return `Taproot script-path 花費：最後一項是控制區塊（葉版本 0xc0，Merkle 路徑深度 ${(cb - 33) / 32}），倒數第二項是要執行的腳本${tail}。`;
  if (
    stack.length === 2 &&
    stack[0].startsWith('30') &&
    len(stack[1]) === 33 &&
    /^0[23]/.test(stack[1])
  )
    return 'ECDSA 簽章 + 33 位元組壓縮公鑰：P2WPKH（或包在 P2SH 裡的 P2WPKH）的花費。';
  return `${stack.length} 個見證項目；若是 P2WSH 花費，最後一項是見證腳本${tail}。`;
}

export const formatBtc = (sats: bigint) => {
  const s = sats.toString().padStart(9, '0');
  return `${s.slice(0, -8)}.${s.slice(-8)}`;
};
