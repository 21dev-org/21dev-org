/**
 * PSBT inspector for /tools/psbt-inspector/.
 *
 * Parsing and every BIP 174 / BIP 370 validity rule come from the Bp3 engine
 * (src/components/doc/Bp3Psbt.ts, read only). This file turns a parsed PSBT
 * into what a developer wants to see: each field by name with its value
 * decoded, the transaction it describes, which inputs are signed or
 * finalized, and the fee when every spent output is known.
 *
 * Field layouts: bip-0174.mediawiki and bip-0174/type-registry.mediawiki,
 * bip-0370.mediawiki (v2 fields), bip-0371.mediawiki (Taproot fields).
 */
import {
  parsePsbt,
  parseTx,
  lockTime,
  REGISTRY,
  type Pair,
  type Psbt,
} from '@/components/doc/Bp3Psbt';
import { b58check } from '@/components/doc/Bp3Hd';
import { bytesToHex, hexToBytes, sha256dSync } from '@/lib/sha256';
import { decodeTx, classifyScript, SCRIPT_LABEL, formatBtc } from '@/lib/tools/tx';
import { addressFromScript, type Net } from '@/lib/tools/address';

export interface FieldView {
  name: string;
  /** English name from the registry */
  title: string;
  bip: number | null;
  type: number;
  keydata: string;
  value: string;
  /** human-readable lines */
  decoded: string[];
}

export interface InputView {
  index: number;
  prevTxid: string;
  vout: number;
  sequence: number;
  utxo?: {
    amount: bigint;
    spk: string;
    type: string;
    address: string | null;
    source: 'witness' | 'non-witness';
  };
  /** NON_WITNESS_UTXO given but its txid is not the one this input spends */
  utxoMismatch?: boolean;
  status: 'final' | 'signed' | 'unsigned';
  sigs: number;
  /** m-of-n from the redeem/witness script, when it is a CHECKMULTISIG script */
  multisig?: { m: number; n: number };
  fields: FieldView[];
}

export interface OutputView {
  index: number;
  amount: bigint;
  spk: string;
  type: string;
  address: string | null;
  fields: FieldView[];
}

export interface PsbtView {
  enc: 'hex' | 'base64';
  version: number;
  bytes: number;
  txVersion: number;
  locktime: number | null;
  locktimeHow?: string;
  /** txid of the unsigned transaction */
  txid: string | null;
  global: FieldView[];
  inputs: InputView[];
  outputs: OutputView[];
  inTotal: bigint | null;
  outTotal: bigint;
  fee: bigint | null;
  /** why the fee is not shown */
  feeNote?: string;
  /** all inputs finalized: the transaction an Extractor would produce */
  final?: { txid: string; size: number; weight: number; vsize: number };
  warnings: string[];
}

export type InspectResult =
  | { ok: true; view: PsbtView }
  | { ok: false; error: string; rule?: string; hint?: 'raw-tx'; hex?: string };

const le32 = (b: Uint8Array, o = 0) =>
  (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
const le64 = (b: Uint8Array, o = 0) => {
  let v = 0n;
  for (let k = 7; k >= 0; k--) v = (v << 8n) | BigInt(b[o + k]);
  return v;
};
function cs(b: Uint8Array, o: number): [number, number] {
  const f = b[o];
  if (f < 0xfd) return [f, 1];
  if (f === 0xfd) return [b[o + 1] | (b[o + 2] << 8), 3];
  if (f === 0xfe) return [le32(b, o + 1), 5];
  return [Number(le64(b, o + 1)), 9];
}
const rev = (b: Uint8Array) => bytesToHex(b.slice().reverse());
const sats = (v: bigint) => `${formatBtc(v)} BTC（${v.toLocaleString('en-US')} 聰）`;

const SIGHASH: Record<number, string> = {
  0x00: 'SIGHASH_DEFAULT（只用於 Taproot）',
  0x01: 'SIGHASH_ALL',
  0x02: 'SIGHASH_NONE',
  0x03: 'SIGHASH_SINGLE',
  0x81: 'SIGHASH_ALL|ANYONECANPAY',
  0x82: 'SIGHASH_NONE|ANYONECANPAY',
  0x83: 'SIGHASH_SINGLE|ANYONECANPAY',
};
const sighash = (n: number) => SIGHASH[n] ?? `0x${n.toString(16)}（非標準）`;

function path(b: Uint8Array, o: number): string {
  const out: string[] = [];
  for (let k = o; k + 4 <= b.length; k += 4) {
    const i = le32(b, k);
    out.push(i >= 0x80000000 ? `${i - 0x80000000}h` : String(i));
  }
  return out.length ? 'm/' + out.join('/') : 'm';
}
const origin = (v: Uint8Array, o = 0) =>
  v.length >= o + 4
    ? `指紋 ${bytesToHex(v.slice(o, o + 4))}，路徑 ${path(v, o + 4)}`
    : '（長度不足）';

function scriptLine(hex: string, net: Net): string {
  const kind = classifyScript(hex);
  const a = addressFromScript(hex, net);
  return `${SCRIPT_LABEL[kind]}${a ? `，地址 ${a}` : ''}`;
}

/** OP_m <keys> OP_n OP_CHECKMULTISIG */
export function multisigOf(hex: string): { m: number; n: number } | undefined {
  const m = /^5([1-9a-f])((?:21[0-9a-f]{66}|41[0-9a-f]{130})+)5([1-9a-f])ae$/.exec(hex);
  if (!m) return undefined;
  const n = parseInt(m[3], 16);
  const keys = m[2].replace(/21[0-9a-f]{66}|41[0-9a-f]{130}/g, 'k').length;
  return keys === n ? { m: parseInt(m[1], 16), n } : undefined;
}

function witnessItems(v: Uint8Array): string[] | null {
  try {
    let o = 0;
    const [n, l] = cs(v, o);
    o += l;
    const items: string[] = [];
    for (let k = 0; k < n; k++) {
      const [len, ll] = cs(v, o);
      o += ll;
      if (o + len > v.length) return null;
      items.push(bytesToHex(v.slice(o, o + len)));
      o += len;
    }
    return o === v.length ? items : null;
  } catch {
    return null;
  }
}

function decodeField(p: Pair, net: Net): string[] {
  const k = p.keydata;
  const v = p.value;
  const hx = bytesToHex(v);
  try {
    if (p.scope === 'g') {
      switch (p.type) {
        case 0x00: {
          const t = parseTx(v);
          return [
            `未簽署交易，txid ${rev(sha256dSync(v))}`,
            t.ok ? `${t.tx.vin.length} 個輸入、${t.tx.vout.length} 個輸出` : '',
          ].filter(Boolean);
        }
        case 0x01:
          return [`擴展公鑰 ${b58check(k)}`, origin(v)];
        case 0x02:
          return [`交易版本 ${le32(v)}`];
        case 0x03:
          return [`備用 nLockTime ${le32(v)}`];
        case 0x04:
        case 0x05:
          return [`${cs(v, 0)[0]} 個`];
        case 0x06: {
          const f = v[0];
          const bits = [
            f & 1 ? '可以再加輸入' : '不能再加輸入',
            f & 2 ? '可以再加輸出' : '不能再加輸出',
            ...(f & 4 ? ['有輸入用了 SIGHASH_SINGLE'] : []),
            ...(f & ~7 ? [`未定義的位元 0x${(f & ~7).toString(16)}`] : []),
          ];
          return [`0x${f.toString(16).padStart(2, '0')}：${bits.join('；')}`];
        }
        case 0xfb:
          return [`PSBT 版本 ${le32(v)}`];
      }
    }
    if (p.scope === 'i') {
      switch (p.type) {
        case 0x00: {
          const t = decodeTx(hx);
          return [`前一筆交易，txid ${t.txid}`, `${t.outputs.length} 個輸出`];
        }
        case 0x01: {
          const amount = le64(v);
          const [l, ll] = cs(v, 8);
          const spk = bytesToHex(v.slice(8 + ll, 8 + ll + l));
          return [`金額 ${sats(amount)}`, `scriptPubKey ${spk}`, scriptLine(spk, net)];
        }
        case 0x02:
          return [
            `公鑰 ${bytesToHex(k)}`,
            `簽章 ${hx.slice(0, -2)}`,
            `sighash ${sighash(v[v.length - 1])}`,
          ];
        case 0x03:
          return [sighash(le32(v))];
        case 0x04:
        case 0x05: {
          const ms = multisigOf(hx);
          return [hx, ms ? `${ms.m}-of-${ms.n} 多簽腳本` : scriptLine(hx, net)];
        }
        case 0x06:
          return [`公鑰 ${bytesToHex(k)}`, origin(v)];
        case 0x07:
          return [hx || '（空）'];
        case 0x08: {
          const items = witnessItems(v);
          return items
            ? [`${items.length} 個見證項目`, ...items.map((x, j) => `[${j}] ${x || '（空）'}`)]
            : [hx];
        }
        case 0x0e:
          return [`txid ${rev(v)}`];
        case 0x0f:
          return [`第 ${le32(v)} 個輸出`];
        case 0x10:
          return [`0x${le32(v).toString(16).padStart(8, '0')}`];
        case 0x11:
          return [`需要 nLockTime ≥ ${le32(v)}（時間戳）`];
        case 0x12:
          return [`需要 nLockTime ≥ ${le32(v)}（區塊高度）`];
        case 0x13:
          return [
            `Schnorr 簽章 ${bytesToHex(v.slice(0, 64))}`,
            v.length === 65 ? `sighash ${sighash(v[64])}` : 'SIGHASH_DEFAULT（64 位元組）',
          ];
        case 0x14:
          return [
            `x-only 公鑰 ${bytesToHex(k.slice(0, 32))}`,
            `葉雜湊 ${bytesToHex(k.slice(32))}`,
            `簽章 ${bytesToHex(v.slice(0, 64))}`,
          ];
        case 0x15:
          return [
            `控制區塊 ${bytesToHex(k)}`,
            `腳本 ${bytesToHex(v.slice(0, -1))}`,
            `葉版本 0x${v[v.length - 1].toString(16)}`,
          ];
        case 0x16: {
          const [n, l] = cs(v, 0);
          return [`x-only 公鑰 ${bytesToHex(k)}`, `${n} 個葉雜湊`, origin(v, l + 32 * n)];
        }
        case 0x17:
          return [`內部金鑰 ${hx}`];
        case 0x18:
          return [`Merkle 根 ${hx}`];
      }
    }
    if (p.scope === 'o') {
      switch (p.type) {
        case 0x00:
        case 0x01: {
          const ms = multisigOf(hx);
          return [hx, ms ? `${ms.m}-of-${ms.n} 多簽腳本` : scriptLine(hx, net)];
        }
        case 0x02:
          return [`公鑰 ${bytesToHex(k)}`, origin(v)];
        case 0x03:
          return [sats(le64(v))];
        case 0x04:
          return [hx, scriptLine(hx, net)];
        case 0x05:
          return [`內部金鑰 ${hx}`];
        case 0x07: {
          const [n, l] = cs(v, 0);
          return [`x-only 公鑰 ${bytesToHex(k)}`, `${n} 個葉雜湊`, origin(v, l + 32 * n)];
        }
      }
    }
  } catch {
    /* fall through to raw */
  }
  return [];
}

function tryTx(hex: string) {
  try {
    return decodeTx(hex);
  } catch {
    return null;
  }
}

function view(p: Pair, net: Net): FieldView {
  const reg = REGISTRY[p.scope][p.type];
  return {
    name: p.name === 'unknown' ? `未定義的 type 0x${p.type.toString(16).padStart(2, '0')}` : p.name,
    title: reg ? reg[1] : '',
    bip: p.bip,
    type: p.type,
    keydata: bytesToHex(p.keydata),
    value: bytesToHex(p.value),
    decoded: decodeField(p, net),
  };
}

/** Hex or Base64; inner whitespace dropped; '+' that a URL turned into ' ' restored. */
export function readPsbtText(
  raw: string
): { ok: true; bytes: Uint8Array; enc: 'hex' | 'base64' } | { ok: false; error: string } {
  const s = raw.trim();
  if (!s) return { ok: false, error: '請貼上 PSBT（Base64 或十六進位）。' };
  const flat = s.replace(/\s+/g, '');
  if (/^(0x)?[0-9a-fA-F]+$/.test(flat)) {
    const h = flat.replace(/^0x/i, '');
    if (h.length % 2) return { ok: false, error: '十六進位字元數是奇數：每個位元組要 2 個字元。' };
    return { ok: true, bytes: hexToBytes(h.toLowerCase()), enc: 'hex' };
  }
  // a space is never Base64, but a URL query turns '+' into one: try that reading first
  for (const t of [s.replace(/ /g, '+').replace(/\s+/g, ''), flat]) {
    if (/^[A-Za-z0-9+/]+={0,2}$/.test(t) && t.length % 4 === 0) {
      const bin = atob(t);
      return { ok: true, bytes: Uint8Array.from(bin, (c) => c.charCodeAt(0)), enc: 'base64' };
    }
  }
  return { ok: false, error: '不是十六進位，也不是有效的 Base64（RFC 4648，長度要是 4 的倍數）。' };
}

export function inspectPsbt(raw: string, net: Net = 'mainnet'): InspectResult {
  const r = readPsbtText(raw);
  if (!r.ok) return r;
  const parsed = parsePsbt(r.bytes);
  if (!parsed.ok) {
    const looksTx = (() => {
      try {
        decodeTx(bytesToHex(r.bytes));
        return true;
      } catch {
        return false;
      }
    })();
    if (looksTx && !(r.bytes[0] === 0x70 && r.bytes[1] === 0x73))
      return {
        ok: false,
        error: '這是一筆已經完成的原始交易，不是 PSBT（PSBT 以 70 73 62 74 ff 開頭）。',
        hint: 'raw-tx',
        hex: bytesToHex(r.bytes),
      };
    return { ok: false, error: parsed.error, rule: parsed.rule };
  }
  return { ok: true, view: build(parsed.p, r.enc, net) };
}

function build(p: Psbt, enc: 'hex' | 'base64', net: Net): PsbtView {
  const find = (ps: Pair[], t: number) => ps.find((x) => x.type === t);
  const warnings: string[] = [];
  const v2 = p.version === 2;

  const txVersion = v2 ? le32(find(p.global, 0x02)!.value) : p.tx!.version;
  const lt = v2 ? (p.locktime ?? lockTime(p)) : { value: p.tx!.locktime, how: undefined };

  const inputs: InputView[] = p.inputs.map((m, index) => {
    const prevTxid = v2 ? rev(find(m, 0x0e)!.value) : p.tx!.vin[index].txid;
    const vout = v2 ? le32(find(m, 0x0f)!.value) : p.tx!.vin[index].vout;
    const seqF = find(m, 0x10);
    const sequence = v2 ? (seqF ? le32(seqF.value) : 0xffffffff) : p.tx!.vin[index].sequence;
    const iv: InputView = {
      index,
      prevTxid,
      vout,
      sequence,
      status: 'unsigned',
      sigs: m.filter((x) => x.type === 0x02 || x.type === 0x13 || x.type === 0x14).length,
      fields: m.map((x) => view(x, net)),
    };
    const nw = find(m, 0x00);
    const t = nw ? tryTx(bytesToHex(nw.value)) : null;
    if (nw && t) {
      if (t.txid !== prevTxid) iv.utxoMismatch = true;
      else if (vout < t.outputs.length) {
        const o = t.outputs[vout];
        iv.utxo = {
          amount: o.value,
          spk: o.scriptPubKey,
          type: SCRIPT_LABEL[classifyScript(o.scriptPubKey)],
          address: addressFromScript(o.scriptPubKey, net),
          source: 'non-witness',
        };
      }
    }
    const wu = find(m, 0x01);
    if (wu && !iv.utxo) {
      const [l, ll] = cs(wu.value, 8);
      const spk = bytesToHex(wu.value.slice(8 + ll, 8 + ll + l));
      iv.utxo = {
        amount: le64(wu.value),
        spk,
        type: SCRIPT_LABEL[classifyScript(spk)],
        address: addressFromScript(spk, net),
        source: 'witness',
      };
    }
    if (iv.utxoMismatch)
      warnings.push(
        `輸入 #${index} 的 PSBT_IN_NON_WITNESS_UTXO 不是它要花的那筆交易（txid 不符）；這個金額不能信任。`
      );
    if (find(m, 0x07) || find(m, 0x08)) iv.status = 'final';
    else if (iv.sigs) iv.status = 'signed';
    const script = find(m, 0x05) ?? find(m, 0x04);
    if (script) iv.multisig = multisigOf(bytesToHex(script.value));
    return iv;
  });

  const outputs: OutputView[] = p.outputs.map((m, index) => {
    const amount = v2 ? le64(find(m, 0x03)!.value) : p.tx!.vout[index].value;
    const spk = v2 ? bytesToHex(find(m, 0x04)!.value) : bytesToHex(p.tx!.vout[index].script);
    return {
      index,
      amount,
      spk,
      type: SCRIPT_LABEL[classifyScript(spk)],
      address: addressFromScript(spk, net),
      fields: m.map((x) => view(x, net)),
    };
  });

  const outTotal = outputs.reduce((a, o) => a + o.amount, 0n);
  const missing = inputs.filter((i) => !i.utxo).map((i) => `#${i.index}`);
  let inTotal: bigint | null = null;
  let fee: bigint | null = null;
  let feeNote: string | undefined;
  if (!inputs.length) feeNote = '沒有輸入，沒有手續費可算。';
  else if (missing.length)
    feeNote = `輸入 ${missing.join('、')} 沒有附上它花掉的輸出（PSBT_IN_WITNESS_UTXO 或 PSBT_IN_NON_WITNESS_UTXO），算不出手續費。`;
  else {
    inTotal = inputs.reduce((a, i) => a + i.utxo!.amount, 0n);
    if (inTotal < outTotal) feeNote = '輸入總額小於輸出總額：這筆交易無效。';
    else fee = inTotal - outTotal;
  }

  // unsigned txid: v0 straight from the global tx; v2 rebuilt from the fields (370:225–231)
  let txid: string | null = null;
  if (!v2) txid = rev(sha256dSync(find(p.global, 0x00)!.value));
  else if (lt.value !== null)
    txid = rev(sha256dSync(serialize(txVersion, inputs, outputs, lt.value)));

  // every input finalized: what the Extractor would put on the wire
  let final: PsbtView['final'];
  if (inputs.length && inputs.every((i) => i.status === 'final') && lt.value !== null) {
    const ss = p.inputs.map((m) => find(m, 0x07)?.value ?? new Uint8Array());
    const wit = p.inputs.map((m) => find(m, 0x08)?.value);
    const legacy = serialize(txVersion, inputs, outputs, lt.value, ss);
    const anyWit = wit.some((w) => w);
    // BIP 144: marker + flag, then one witness field per input (0x00 when empty)
    const witBytes = anyWit ? 2 + wit.reduce((a, w) => a + (w ? w.length : 1), 0) : 0;
    const weight = legacy.length * 4 + witBytes;
    final = {
      txid: rev(sha256dSync(legacy)),
      size: legacy.length + witBytes,
      weight,
      vsize: Math.ceil(weight / 4),
    };
  }

  if (inputs.some((i) => i.utxo?.source === 'witness' && !/P2TR/.test(i.utxo.type)))
    warnings.push(
      '有 SegWit v0 輸入只附了 PSBT_IN_WITNESS_UTXO：它的金額沒有被前一筆交易證明，硬體錢包通常要求 NON_WITNESS_UTXO 才能防止金額造假。'
    );

  return {
    enc,
    version: p.version,
    bytes: p.bytes.length,
    txVersion,
    locktime: lt.value,
    locktimeHow: lt.how,
    txid,
    global: p.global.map((x) => view(x, net)),
    inputs,
    outputs,
    inTotal,
    outTotal,
    fee,
    feeNote,
    final,
    warnings,
  };
}

/** Legacy (non-witness) serialization with empty scriptSigs. */
function serialize(
  version: number,
  ins: InputView[],
  outs: OutputView[],
  locktime: number,
  scriptSigs: Uint8Array[] = []
) {
  const parts: number[] = [];
  const u32 = (n: number) =>
    parts.push(n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff);
  const var_ = (n: number) => {
    if (n < 0xfd) parts.push(n);
    else if (n <= 0xffff) parts.push(0xfd, n & 0xff, n >> 8);
    else {
      parts.push(0xfe);
      u32(n);
    }
  };
  u32(version);
  var_(ins.length);
  for (const [k, i] of ins.entries()) {
    parts.push(...hexToBytes(i.prevTxid).reverse());
    u32(i.vout);
    const ss = scriptSigs[k] ?? new Uint8Array();
    var_(ss.length);
    parts.push(...ss);
    u32(i.sequence);
  }
  var_(outs.length);
  for (const o of outs) {
    for (let k = 0n; k < 8n; k++) parts.push(Number((o.amount >> (8n * k)) & 0xffn));
    const s = hexToBytes(o.spk);
    var_(s.length);
    parts.push(...s);
  }
  u32(locktime);
  return Uint8Array.from(parts);
}
