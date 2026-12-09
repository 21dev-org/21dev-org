/**
 * Bech32 / Bech32m decoder that reports *which* rule a string breaks,
 * following bip-0173.mediawiki and bip-0350.mediawiki (bitcoin/bips @0eb2775).
 *
 *  - decodeString: the generic format (173:78–96 lengths and charset,
 *    173:127–150 checksum, 173:184–192 case, 350:38–82 Bech32m constant).
 *  - decodeSegwit: the address layer (173:198–239; 350:86–119 decode()).
 *
 * Input is never trimmed or case-folded silently: the BIP's own invalid
 * vectors depend on leading spaces and mixed case.
 */
export const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
export const BECH32M_CONST = 0x2bc830a3;

export function polymod(values: number[]): number {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const b = chk >>> 25;
    chk = (((chk & 0x1ffffff) << 5) ^ v) >>> 0;
    for (let i = 0; i < 5; i++) if ((b >>> i) & 1) chk = (chk ^ GEN[i]) >>> 0;
  }
  return chk >>> 0;
}
export const hrpExpand = (hrp: string) => [
  ...Array.from(hrp, (c) => c.charCodeAt(0) >> 5),
  0,
  ...Array.from(hrp, (c) => c.charCodeAt(0) & 31),
];

export type Enc = 'bech32' | 'bech32m';

export interface Decoded {
  hrp: string;
  data: number[]; // data part values incl. checksum
  sepAt: number;
  pm: number; // polymod result
  enc: Enc | null; // which constant matched (null: neither)
}

export type StrResult =
  | { ok: true; d: Decoded }
  | { ok: false; error: string; rule: string; at?: number; d?: Partial<Decoded> };

/** Show control / non-ASCII characters visibly. */
export const visible = (s: string) =>
  Array.from(s)
    .map((c) => {
      const n = c.codePointAt(0)!;
      return n < 33 || n > 126 ? `\\x${n.toString(16).padStart(2, '0')}` : c;
    })
    .join('');

/**
 * Generic Bech32/Bech32m string. `accept` says which checksum constants are
 * acceptable: under BIP 173 only Bech32 exists; under BIP 350 both exist.
 */
export function decodeString(s: string, accept: Enc[]): StrResult {
  if (s.length > 90)
    return { ok: false, rule: '173:79', error: `共 ${s.length} 個字元，超過上限 90。` };
  const lastSep = s.lastIndexOf('1');
  for (let i = 0; i < s.length; i++) {
    const n = s.charCodeAt(i);
    if (n < 33 || n > 126)
      return {
        ok: false,
        rule: lastSep >= 0 && i > lastSep ? '173:89' : '173:80',
        at: i,
        error: `第 ${i + 1} 個字元 ${visible(s[i])} 不在 US-ASCII 33–126 範圍內（位於${lastSep >= 0 && i > lastSep ? '資料部分' : ' HRP '}）。`,
      };
  }
  const lower = s.toLowerCase();
  const upper = s.toUpperCase();
  if (s !== lower && s !== upper)
    return { ok: false, rule: '173:192', error: '大小寫混用：解碼器必須拒絕。' };
  const t = lower;
  const sep = t.lastIndexOf('1');
  if (sep < 0) return { ok: false, rule: '173:81', error: '找不到分隔符「1」。' };
  if (sep === 0)
    return { ok: false, rule: '173:80', error: '人類可讀部分（HRP）是空的：至少要 1 個字元。' };
  const hrp = t.slice(0, sep);
  const dataStr = t.slice(sep + 1);
  if (hrp.length > 83)
    return { ok: false, rule: '173:80', error: `HRP 有 ${hrp.length} 個字元，上限 83。` };
  for (let i = 0; i < dataStr.length; i++) {
    if (CHARSET.indexOf(dataStr[i]) < 0)
      return {
        ok: false,
        rule: '173:89',
        at: sep + 1 + i,
        error: `資料部分的「${dataStr[i]}」不在字元集內（不含 1、b、i、o）。`,
      };
  }
  if (dataStr.length < 6)
    return {
      ok: false,
      rule: '173:89',
      error: `資料部分只有 ${dataStr.length} 個字元，至少要 6 個（校驗碼就佔 6 個）。`,
    };
  const data = Array.from(dataStr, (c) => CHARSET.indexOf(c));
  const pm = polymod([...hrpExpand(hrp), ...data]);
  const enc: Enc | null = pm === 1 ? 'bech32' : pm === BECH32M_CONST ? 'bech32m' : null;
  const d: Decoded = { hrp, data, sepAt: sep, pm, enc };
  if (!enc || !accept.includes(enc))
    return {
      ok: false,
      rule: accept.includes('bech32m') ? '350:56–57' : '173:148–149',
      error:
        enc === 'bech32m'
          ? 'polymod 等於 0x2bc830a3：這是 Bech32m 校驗碼，BIP 173 不認得。'
          : enc === 'bech32'
            ? 'polymod 等於 1：這是 Bech32 校驗碼，這裡只接受 Bech32m。'
            : `polymod = 0x${pm.toString(16)}，既不是 1（Bech32）也不是 0x2bc830a3（Bech32m）：校驗碼錯誤。`,
      d,
    };
  return { ok: true, d };
}

export function convertBits(
  data: number[],
  from: number,
  to: number,
  pad: boolean
): { ok: true; out: number[] } | { ok: false; error: string } {
  let acc = 0;
  let bits = 0;
  const out: number[] = [];
  const maxv = (1 << to) - 1;
  for (const v of data) {
    acc = ((acc << from) | v) & 0xffffff;
    bits += from;
    while (bits >= to) {
      bits -= to;
      out.push((acc >> bits) & maxv);
    }
  }
  if (pad) {
    if (bits > 0) out.push((acc << (to - bits)) & maxv);
  } else {
    if (bits >= from) return { ok: false, error: `轉換後剩下 ${bits} 個位元的填充，超過 4 個。` };
    if ((acc << (to - bits)) & maxv) return { ok: false, error: '8→5 轉換的填充位元不是全 0。' };
  }
  return { ok: true, out };
}

export interface Segwit {
  hrp: string;
  version: number;
  program: number[];
  enc: Enc;
  spk: string; // hex
}
export type AddrResult =
  | { ok: true; s: Segwit; d: Decoded }
  | { ok: false; error: string; rule: string; d?: Decoded; at?: number };

/**
 * rules '173': any version with Bech32 (BIP 173 as written).
 * rules '350': v0 with Bech32, v1–16 with Bech32m (350:92–93, 115).
 */
export function decodeSegwit(s: string, rules: '173' | '350', hrps = ['bc', 'tb']): AddrResult {
  const r = decodeString(s, rules === '350' ? ['bech32', 'bech32m'] : ['bech32']);
  if (!r.ok) return { ok: false, error: r.error, rule: r.rule, d: r.d as Decoded, at: r.at };
  const d = r.d;
  if (!hrps.includes(d.hrp))
    return {
      ok: false,
      rule: '173:221',
      error: `HRP 是「${d.hrp}」：主網必須是 bc，測試網必須是 tb。`,
      d,
    };
  const payload = d.data.slice(0, -6);
  if (payload.length < 1)
    return { ok: false, rule: '173:212', error: '資料部分除了校驗碼之外是空的：沒有見證版本。', d };
  const version = payload[0];
  if (version > 16)
    return { ok: false, rule: '173:222', error: `見證版本是 ${version}，必須在 0–16 之間。`, d };
  const conv = convertBits(payload.slice(1), 5, 8, false);
  if (!conv.ok) return { ok: false, rule: '173:225', error: conv.error, d };
  const prog = conv.out;
  if (prog.length < 2 || prog.length > 40)
    return {
      ok: false,
      rule: '173:226',
      error: `見證程式 ${prog.length} bytes，必須在 2–40 bytes 之間。`,
      d,
    };
  if (version === 0 && prog.length !== 20 && prog.length !== 32)
    return {
      ok: false,
      rule: '173:229–230',
      error: `版本 0 的見證程式必須是 20 或 32 bytes（BIP 141），這裡是 ${prog.length} bytes。`,
      d,
    };
  if (rules === '350') {
    const want: Enc = version === 0 ? 'bech32' : 'bech32m';
    if (d.enc !== want)
      return {
        ok: false,
        rule: '350:115',
        error: `見證版本 ${version} 必須用 ${want === 'bech32' ? 'Bech32' : 'Bech32m'}，這個地址的校驗碼卻是 ${d.enc === 'bech32' ? 'Bech32' : 'Bech32m'}。`,
        d,
      };
  }
  const op = version === 0 ? 0 : 0x50 + version;
  const spk =
    op.toString(16).padStart(2, '0') +
    prog.length.toString(16).padStart(2, '0') +
    prog.map((b) => b.toString(16).padStart(2, '0')).join('');
  return { ok: true, d, s: { hrp: d.hrp, version, program: prog, enc: d.enc!, spk } };
}
