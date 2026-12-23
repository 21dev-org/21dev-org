/**
 * Transaction size and fee estimator for /tools/fee-calculator/.
 *
 * Sizes are worked out byte by byte from the serialization (BIP 144) and the
 * weight rule of BIP 141 (bip-0141.mediawiki lines 140–142):
 *   weight = base size × 3 + total size = base × 4 + witness bytes
 *   vsize  = weight ÷ 4, rounded up
 * tests/tools-fee.test.ts serializes a dummy transaction for each input and
 * output type and checks the weight against the transaction decoder, and
 * checks two real mainnet transactions from src/lib/tools/samples.ts.
 */

export type InputType = 'p2pkh' | 'p2sh-p2wpkh' | 'p2wpkh' | 'p2wsh-multi' | 'p2tr';
export type OutputType = 'p2pkh' | 'p2sh' | 'p2wpkh' | 'p2wsh' | 'p2tr' | 'op_return';

export interface InputSpec {
  type: InputType;
  count: number;
  /** P2WSH multisig: m-of-n */
  m?: number;
  n?: number;
}
export interface OutputSpec {
  type: OutputType;
  count: number;
  /** OP_RETURN: bytes of data after OP_RETURN */
  data?: number;
}
export interface FeeOptions {
  /** ECDSA signature push, DER plus the sighash byte: 72 worst case (high R), 71 with low R */
  ecdsa: 71 | 72;
  /** Schnorr signature: 64 with SIGHASH_DEFAULT, 65 with an explicit sighash byte */
  schnorr: 64 | 65;
}

export const INPUT_LABEL: Record<InputType, string> = {
  p2pkh: 'P2PKH',
  'p2sh-p2wpkh': 'P2SH-P2WPKH',
  p2wpkh: 'P2WPKH',
  'p2wsh-multi': 'P2WSH 多簽',
  p2tr: 'P2TR key path',
};
export const OUTPUT_LABEL: Record<OutputType, string> = {
  p2pkh: 'P2PKH',
  p2sh: 'P2SH',
  p2wpkh: 'P2WPKH',
  p2wsh: 'P2WSH',
  p2tr: 'P2TR',
  op_return: 'OP_RETURN',
};

/** compact size length */
export const cs = (n: number) => (n < 0xfd ? 1 : n <= 0xffff ? 3 : 5);
/** OP_k for 1..16, otherwise a 1-byte push of the number */
const smallNum = (k: number) => (k <= 16 ? 1 : 2);

export interface Part {
  /** non-witness bytes */
  base: number;
  /** witness bytes (0 for legacy inputs and outputs) */
  witness: number;
  /** how the bytes add up, for the explanation table */
  how: string;
}

export function inputPart(s: InputSpec, o: FeeOptions): Part {
  const sig = o.ecdsa;
  const outpoint = 36; // txid 32 + vout 4
  const seq = 4;
  switch (s.type) {
    case 'p2pkh': {
      const ss = 1 + sig + 1 + 33; // <sig> <pubkey>
      return {
        base: outpoint + cs(ss) + ss + seq,
        witness: 0,
        how: `outpoint 36 + scriptSig 長度 1 + scriptSig ${ss}（簽章 1+${sig}、公鑰 1+33）+ nSequence 4`,
      };
    }
    case 'p2sh-p2wpkh': {
      const ss = 1 + 22; // push of 0014<20>
      const w = 1 + 1 + sig + 1 + 33;
      return {
        base: outpoint + cs(ss) + ss + seq,
        witness: w,
        how: `outpoint 36 + scriptSig 長度 1 + scriptSig 23（推入 22 位元組的 redeemScript）+ nSequence 4；見證：項目數 1 + 簽章 1+${sig} + 公鑰 1+33`,
      };
    }
    case 'p2wpkh':
      return {
        base: outpoint + 1 + seq,
        witness: 1 + 1 + sig + 1 + 33,
        how: `outpoint 36 + 空 scriptSig 1 + nSequence 4；見證：項目數 1 + 簽章 1+${sig} + 公鑰 1+33`,
      };
    case 'p2wsh-multi': {
      const m = s.m ?? 2;
      const n = s.n ?? 3;
      const script = smallNum(m) + n * 34 + smallNum(n) + 1; // OP_m <33-byte keys> OP_n OP_CHECKMULTISIG
      const items = m + 2; // dummy + m sigs + witnessScript
      const w = cs(items) + 1 + m * (1 + sig) + cs(script) + script;
      return {
        base: outpoint + 1 + seq,
        witness: w,
        how: `outpoint 36 + 空 scriptSig 1 + nSequence 4；見證：項目數 ${cs(items)} + 空的 dummy 1 + ${m} × 簽章 (1+${sig}) + witnessScript ${cs(script)}+${script}（OP_${m} + ${n} × 34 + OP_${n} + OP_CHECKMULTISIG）`,
      };
    }
    case 'p2tr':
      return {
        base: outpoint + 1 + seq,
        witness: 1 + 1 + o.schnorr,
        how: `outpoint 36 + 空 scriptSig 1 + nSequence 4；見證：項目數 1 + Schnorr 簽章 1+${o.schnorr}`,
      };
  }
}

export function outputPart(s: OutputSpec): Part {
  const spkLen: Record<Exclude<OutputType, 'op_return'>, number> = {
    p2pkh: 25,
    p2sh: 23,
    p2wpkh: 22,
    p2wsh: 34,
    p2tr: 34,
  };
  if (s.type === 'op_return') {
    const d = s.data ?? 0;
    const push = d === 0 ? 0 : d <= 75 ? 1 : d <= 255 ? 2 : 3;
    const spk = 1 + push + d;
    return {
      base: 8 + cs(spk) + spk,
      witness: 0,
      how: `金額 8 + 腳本長度 ${cs(spk)} + 腳本 ${spk}（OP_RETURN 1${push ? ` + 推入 ${push}` : ''} + 資料 ${d}）`,
    };
  }
  const spk = spkLen[s.type];
  return { base: 8 + 1 + spk, witness: 0, how: `金額 8 + 腳本長度 1 + scriptPubKey ${spk}` };
}

export interface Estimate {
  segwit: boolean;
  overhead: { base: number; witness: number; how: string };
  inputs: (Part & { spec: InputSpec })[];
  outputs: (Part & { spec: OutputSpec })[];
  base: number;
  witness: number;
  /** total serialized size */
  size: number;
  weight: number;
  /** weight / 4, not rounded */
  vsizeExact: number;
  vsize: number;
}

export function estimate(ins: InputSpec[], outs: OutputSpec[], o: FeeOptions): Estimate {
  const nIn = ins.reduce((a, s) => a + s.count, 0);
  const nOut = outs.reduce((a, s) => a + s.count, 0);
  const inputs = ins.map((s) => ({ ...inputPart(s, o), spec: s }));
  const outputs = outs.map((s) => ({ ...outputPart(s), spec: s }));
  const segwit = inputs.some((p) => p.witness > 0 && p.spec.count > 0);
  // legacy inputs in a segwit transaction still get an empty witness (one 0x00 byte)
  const legacyIns = inputs.filter((p) => p.witness === 0).reduce((a, p) => a + p.spec.count, 0);
  const overhead = {
    base: 4 + cs(nIn) + cs(nOut) + 4,
    witness: segwit ? 2 + legacyIns : 0,
    how: `版本 4 + 輸入數 ${cs(nIn)} + 輸出數 ${cs(nOut)} + nLockTime 4${
      segwit
        ? `；見證：marker + flag 2${legacyIns ? ` + 非見證輸入各 1 個空見證（${legacyIns}）` : ''}`
        : ''
    }`,
  };
  const base =
    overhead.base +
    inputs.reduce((a, p) => a + p.base * p.spec.count, 0) +
    outputs.reduce((a, p) => a + p.base * p.spec.count, 0);
  const witness = overhead.witness + inputs.reduce((a, p) => a + p.witness * p.spec.count, 0);
  const weight = base * 4 + witness;
  return {
    segwit,
    overhead,
    inputs,
    outputs,
    base,
    witness,
    size: base + witness,
    weight,
    vsizeExact: weight / 4,
    vsize: Math.ceil(weight / 4),
  };
}

/** Fee in sats for a whole-vbyte size at `rate` sat/vB (up to 3 decimals), rounded up. */
export function feeFor(vsize: number, rate: number): number {
  const milli = Math.round(rate * 1000);
  return Math.ceil((vsize * milli) / 1000);
}

/* ---------------- ?q= ---------------- */

/**
 * `2 p2wpkh, p2wsh-2of3 > p2tr, op_return-40 @ 5`
 * Inputs, '>', outputs, optional '@ rate'. No + # & so it survives a URL.
 */
export function parseSpec(
  q: string
): { ins: InputSpec[]; outs: OutputSpec[]; rate?: number } | null {
  const [body, rateS] = q.split('@');
  const sides = body.split('>');
  if (sides.length !== 2) return null;
  const item = (t: string) => /^\s*(?:(\d+)\s*(?:x|×|\s)\s*)?([a-z0-9_-]+)\s*$/i.exec(t);
  const ins: InputSpec[] = [];
  for (const t of sides[0].split(',')) {
    const m = item(t);
    if (!m) return null;
    const count = m[1] ? Number(m[1]) : 1;
    const name = m[2].toLowerCase();
    const ms = /^p2wsh-(\d+)of(\d+)$/.exec(name);
    if (ms) {
      const [mm, nn] = [Number(ms[1]), Number(ms[2])];
      if (mm < 1 || mm > nn || nn > 20) return null;
      ins.push({ type: 'p2wsh-multi', count, m: mm, n: nn });
    } else if (name in INPUT_LABEL && name !== 'p2wsh-multi')
      ins.push({ type: name as InputType, count });
    else return null;
  }
  const outs: OutputSpec[] = [];
  for (const t of sides[1].split(',')) {
    const m = item(t);
    if (!m) return null;
    const count = m[1] ? Number(m[1]) : 1;
    const name = m[2].toLowerCase();
    const op = /^op_return(?:-(\d+))?$/.exec(name);
    if (op) outs.push({ type: 'op_return', count, data: op[1] ? Number(op[1]) : 0 });
    else if (name in OUTPUT_LABEL) outs.push({ type: name as OutputType, count });
    else return null;
  }
  const rate = rateS !== undefined ? Number(rateS.trim()) : undefined;
  if (rate !== undefined && !(rate >= 0)) return null;
  return { ins, outs, rate };
}

export function formatSpec(ins: InputSpec[], outs: OutputSpec[], rate?: number): string {
  const i = ins
    .map((s) => {
      const name = s.type === 'p2wsh-multi' ? `p2wsh-${s.m}of${s.n}` : s.type;
      return s.count === 1 ? name : `${s.count} ${name}`;
    })
    .join(', ');
  const o = outs
    .map((s) => {
      const name = s.type === 'op_return' ? `op_return-${s.data ?? 0}` : s.type;
      return s.count === 1 ? name : `${s.count} ${name}`;
    })
    .join(', ');
  return `${i} > ${o}${rate !== undefined ? ` @ ${rate}` : ''}`;
}
