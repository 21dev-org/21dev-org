/**
 * BOLT 11 signature check: recover the payee node's public key from the
 * recoverable secp256k1 signature, and compare it with the `n` field when the
 * invoice carries one.
 *
 * BOLT 11: the signature covers "the SHA2 256-bit hash of the human-readable
 * part, represented as UTF-8 bytes, concatenated with the data part (excluding
 * the signature) with 0 bits appended to pad the data to the next byte
 * boundary", and recovery id is the trailing byte.
 */
import { N, G, pointMul, pointAdd, liftX, modInv, compressPub, hex } from '@/lib/btc-keys';
import { sha256Sync } from '@/lib/sha256';

const P = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;

/** 5-bit words → bytes, zero-padding the last partial byte (unlike address decoding). */
export function wordsToPaddedBytes(words: number[]): Uint8Array {
  const out: number[] = [];
  let acc = 0;
  let bits = 0;
  for (const w of words) {
    acc = (acc << 5) | w;
    bits += 5;
    while (bits >= 8) {
      bits -= 8;
      out.push((acc >> bits) & 0xff);
    }
    acc &= (1 << bits) - 1;
  }
  if (bits > 0) out.push((acc << (8 - bits)) & 0xff);
  return Uint8Array.from(out);
}

const toBig = (b: Uint8Array) => BigInt('0x' + (hex(b) || '0'));

export type SigCheck =
  | { ok: true; pubkey: string; matchesN: boolean | null }
  | { ok: false; error: string };

/**
 * @param hrp       human-readable part, e.g. "lnbc2500u"
 * @param dataWords data-part words before the 104-word signature
 * @param sig65     64-byte r‖s plus the recovery id byte
 * @param nField    hex of the `n` field, if present
 */
export function checkInvoiceSignature(
  hrp: string,
  dataWords: number[],
  sig65: Uint8Array,
  nField?: string
): SigCheck {
  if (sig65.length !== 65) return { ok: false, error: '簽章長度不是 65 位元組' };
  const recid = sig65[64];
  if (recid > 3) return { ok: false, error: `recovery id ${recid} 不在 0–3` };
  const r = toBig(sig65.slice(0, 32));
  const s = toBig(sig65.slice(32, 64));
  if (r === 0n || r >= N || s === 0n || s >= N) return { ok: false, error: 'r 或 s 超出範圍' };
  const msg = new Uint8Array([...new TextEncoder().encode(hrp), ...wordsToPaddedBytes(dataWords)]);
  const e = toBig(sha256Sync(msg)) % N;
  const x = recid & 2 ? r + N : r;
  if (x >= P) return { ok: false, error: '無法還原：x 超出範圍' };
  let R;
  try {
    R = liftX(x);
  } catch {
    return { ok: false, error: '無法還原：r 不是曲線上的點' };
  }
  if (!R) return { ok: false, error: '無法還原' };
  if ((R.y & 1n) !== BigInt(recid & 1)) R = { x: R.x, y: P - R.y };
  const rInv = modInv(r, N);
  const sR = pointMul(s, R);
  const eG = pointMul((N - e) % N, G);
  const Q = pointMul(rInv, pointAdd(sR, eG));
  if (!Q) return { ok: false, error: '還原出無窮遠點：簽章無效' };
  const pubkey = hex(compressPub(Q));
  return { ok: true, pubkey, matchesN: nField ? nField.toLowerCase() === pubkey : null };
}
