/**
 * Shared input validation for interactive calculators.
 *
 * Rule: never silently coerce. A bad value marks the input aria-invalid,
 * shows a message, and the caller renders "—" for every output.
 */

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

interface IntOpts {
  min?: number;
  max?: number;
  label?: string;
}

/** Strict non-fractional decimal integer within [min, max]. Empty is an error. */
export function parseIntStrict(raw: string, opts: IntOpts = {}): Parsed<number> {
  const { min = Number.MIN_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER, label = '數值' } = opts;
  const s = raw.trim().replace(/[,_\s]/g, '');
  if (s === '') return { ok: false, error: `請輸入${label}。` };
  if (!/^-?\d+$/.test(s)) return { ok: false, error: `${label}必須是整數。` };
  const n = Number(s);
  if (!Number.isSafeInteger(n)) return { ok: false, error: `${label}超出可精確計算的範圍。` };
  if (n < min) return { ok: false, error: `${label}不可小於 ${min.toLocaleString()}。` };
  if (n > max) return { ok: false, error: `${label}不可大於 ${max.toLocaleString()}。` };
  return { ok: true, value: n };
}

/** Strict non-negative decimal number (may be fractional) within [min, max]. */
export function parseNumberStrict(raw: string, opts: IntOpts = {}): Parsed<number> {
  const { min = 0, max = Number.MAX_VALUE, label = '數值' } = opts;
  const s = raw.trim().replace(/[,_\s]/g, '');
  if (s === '') return { ok: false, error: `請輸入${label}。` };
  if (!/^-?\d+(\.\d+)?$/.test(s)) return { ok: false, error: `${label}格式不正確。` };
  const n = Number(s);
  if (n < min) return { ok: false, error: `${label}不可小於 ${min.toLocaleString()}。` };
  if (n > max) return { ok: false, error: `${label}不可大於 ${max.toLocaleString()}。` };
  return { ok: true, value: n };
}

/** Unsigned integer of arbitrary size (BigInt), e.g. uint64 fields. */
export function parseBigUint(raw: string, maxBits = 64, label = '數值'): Parsed<bigint> {
  const s = raw.trim().replace(/[,_\s]/g, '');
  if (s === '') return { ok: false, error: `請輸入${label}。` };
  let v: bigint;
  try {
    if (/^0x[0-9a-f]+$/i.test(s)) v = BigInt(s);
    else if (/^\d+$/.test(s)) v = BigInt(s);
    else return { ok: false, error: `${label}必須是非負整數（十進位或 0x 開頭的十六進位）。` };
  } catch {
    return { ok: false, error: `${label}格式不正確。` };
  }
  if (v >= 1n << BigInt(maxBits))
    return {
      ok: false,
      error: `${label}超過 ${maxBits} 位元上限（最大 ${((1n << BigInt(maxBits)) - 1n).toLocaleString()}）。`,
    };
  return { ok: true, value: v };
}

/** Fixed-width hex (e.g. 8 chars for a uint32). Optional 0x prefix. */
export function parseHexWidth(raw: string, chars: number, label = '十六進位值'): Parsed<string> {
  const s = raw.trim().replace(/^0x/i, '');
  if (s === '') return { ok: false, error: `請輸入${label}。` };
  if (!/^[0-9a-f]+$/i.test(s)) return { ok: false, error: `${label}只能包含 0–9、a–f。` };
  if (s.length > chars) return { ok: false, error: `${label}最多 ${chars} 個字元。` };
  if (s.length < chars)
    return { ok: false, error: `${label}需要 ${chars} 個字元（目前 ${s.length} 個）。` };
  return { ok: true, value: s.toLowerCase() };
}

/**
 * Reflect a parse result on an input: sets aria-invalid / aria-describedby
 * and writes the message into `msgEl` (hidden when valid).
 */
export function reflect<T>(
  input: HTMLInputElement | HTMLTextAreaElement,
  msgEl: HTMLElement | null,
  r: Parsed<T>
) {
  input.setAttribute('aria-invalid', String(!r.ok));
  if (msgEl) {
    if (!msgEl.id) msgEl.id = `err-${Math.random().toString(36).slice(2, 9)}`;
    input.setAttribute('aria-describedby', msgEl.id);
    msgEl.textContent = r.ok ? '' : r.error;
    msgEl.hidden = r.ok;
    msgEl.setAttribute('role', 'alert');
  }
  return r.ok;
}

export const DASH = '—';
