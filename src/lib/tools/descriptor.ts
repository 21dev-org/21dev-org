/**
 * Output descriptor checker for /tools/descriptor-checker/.
 *
 * The checksum and the BIP 381–385 rules come from the Bp5 engine
 * (src/components/doc/Bp5Desc.ts, read only). This file adds what that engine
 * does not cover, written against bitcoin/bips@79c931ea:
 *
 *  - tr(KEY) / tr(KEY,TREE) and x-only keys: bip-0386.mediawiki lines 33–82
 *  - multi_a / sortedmulti_a: bip-0387.mediawiki lines 30–59
 *  - /<NUM;NUM;…> multipath key steps: bip-0389.mediawiki lines 30–56
 *
 * The checksum is always checked on its own, before and regardless of the
 * structure. A descriptor is "valid", "invalid" (with the rule) or "partial":
 * the checksum and the keys it could recognise are fine, but it contains
 * expressions (miniscript fragments, musig(), rawtr(), …) this page does not
 * analyse. Those are never shown as invalid.
 */
import {
  descsumCreate,
  descsumExpand,
  CHECKSUM_CHARSET,
  parseKeyExpr,
  parseScript,
  parseDescriptor as parseBp5,
  evaluate as evaluateBp5,
  deriveKey,
  type KeyExpr,
} from '@/components/doc/Bp5Desc';
import { hash160 } from '@/components/doc/Bp3Hd';
import { N, G, pointAdd, pointMul, liftX, big32, toBig, type Pt } from '@/lib/btc-keys';
import { sha256Sync, bytesToHex, hexToBytes, utf8 } from '@/lib/sha256';
import { addressFromScript, type Net } from '@/lib/tools/address';

/* ---------------- checksum ---------------- */

export type ChecksumStatus =
  | { state: 'ok'; given: string; expected: string }
  | { state: 'missing'; expected: string }
  | { state: 'wrong'; given: string; expected: string }
  | { state: 'malformed'; given: string; expected: string; why: string }
  | { state: 'bad-char'; ch: string; at: number };

/** Split SCRIPT#CHECKSUM the way Bitcoin Core does: more than one '#' is an error. */
export function splitChecksum(s: string): { payload: string; given?: string; extraHash: boolean } {
  const i = s.indexOf('#');
  if (i < 0) return { payload: s, extraHash: false };
  const given = s.slice(i + 1);
  return { payload: s.slice(0, i), given, extraHash: given.includes('#') };
}

export function checkChecksum(raw: string): ChecksumStatus {
  const { payload, given, extraHash } = splitChecksum(raw);
  const expected = descsumCreate(payload);
  if (expected === null) {
    const e = descsumExpand(payload);
    return { state: 'bad-char', ch: e.bad?.ch ?? '', at: e.bad?.at ?? 0 };
  }
  if (given === undefined) return { state: 'missing', expected };
  if (extraHash)
    return { state: 'malformed', given, expected, why: '出現不只一個 #；檢查碼前只能有一個 #。' };
  if (given.length !== 8)
    return {
      state: 'malformed',
      given,
      expected,
      why: `# 後面的檢查碼要剛好 8 個字元，這裡是 ${given.length} 個（380 第 115–117 行）。`,
    };
  const bad = [...given].find((c) => !CHECKSUM_CHARSET.includes(c));
  if (bad !== undefined)
    return {
      state: 'malformed',
      given,
      expected,
      why: `檢查碼裡的「${bad}」不在檢查碼字元集（qpzry9x8gf2tvdw0s3jn54khce6mua7l）裡。`,
    };
  return given === expected
    ? { state: 'ok', given, expected }
    : { state: 'wrong', given, expected };
}

/* ---------------- structure ---------------- */

export type ErrCode =
  | 'syntax'
  | 'context'
  | 'key'
  | 'threshold'
  | 'tr-key'
  | 'rule'
  | 'multipath-multiple'
  | 'multipath-origin'
  | 'multipath-length'
  | 'multipath-empty'
  | 'multipath-start'
  | 'multipath-end'
  | 'multipath-index'
  | 'multipath-dup'
  | 'multipath-nonext';

class DescError extends Error {
  constructor(
    public code: ErrCode,
    msg: string
  ) {
    super(msg);
  }
}

type Ctx = 'top' | 'sh' | 'wsh' | 'tap';
const CTX_LABEL: Record<Ctx, string> = {
  top: '最外層',
  sh: 'sh() 裡',
  wsh: 'wsh() 裡',
  tap: 'tr() 的腳本樹裡',
};

/** Where each descriptor function may appear (381–387). */
const WHERE: Record<string, { ctx: Ctx[]; rule: string }> = {
  pk: { ctx: ['top', 'sh', 'wsh', 'tap'], rule: '381 第 36 行；在 tr() 裡見 386' },
  pkh: { ctx: ['top', 'sh', 'wsh', 'tap'], rule: '381 第 48 行' },
  sh: { ctx: ['top'], rule: '381 第 60 行：只能在最外層' },
  wpkh: { ctx: ['top', 'sh'], rule: '382 第 35 行：最外層或 sh() 裡' },
  wsh: { ctx: ['top', 'sh'], rule: '382 第 46 行：最外層或 sh() 裡' },
  tr: { ctx: ['top'], rule: '386 第 49 行：只能在最外層' },
  multi: {
    ctx: ['top', 'sh', 'wsh'],
    rule: '383 第 37 行；tr() 裡要改用 multi_a()（387）',
  },
  sortedmulti: {
    ctx: ['top', 'sh', 'wsh'],
    rule: '383 第 37 行；tr() 裡要改用 sortedmulti_a()（387）',
  },
  multi_a: { ctx: ['tap'], rule: '387 第 38 行：只能用在 tr() 裡' },
  sortedmulti_a: { ctx: ['tap'], rule: '387 第 38 行：只能用在 tr() 裡' },
  combo: { ctx: ['top'], rule: '384 第 30 行：只能在最外層' },
  raw: { ctx: ['top'], rule: '385 第 34 行：只能在最外層' },
  addr: { ctx: ['top'], rule: '385 第 40 行：只能在最外層' },
};
/** miniscript fragments whose arguments (after an optional threshold) are keys */
const KEY_FRAGMENTS = new Set(['pk', 'pkh', 'pk_k', 'pk_h', 'multi', 'multi_a']);

export interface DescKey {
  text: string;
  /** where the key sits: 'tr() 內部金鑰', 'multi 第 2 把', … */
  role: string;
  kind: 'hex' | 'xonly' | 'wif' | 'xpub' | 'xprv' | 'musig';
  origin?: { fp: string; path: string };
  /** derivation steps after the extended key, as written (multipath included) */
  steps: string;
  multipath?: string[];
  wildcard: null | 'unhardened' | 'hardened';
  compressed: boolean;
  testnet: boolean;
}

/** Leaves the address engine can compute; anything else makes the descriptor non-derivable. */
type Leaf =
  | { fn: 'pk' | 'pkh'; key: KRef }
  | { fn: 'multi_a' | 'sortedmulti_a'; k: number; keys: KRef[] };
type TapTree = Leaf | { left: TapTree; right: TapTree } | null;
type KRef = { expr?: KeyExpr; xonly?: bigint };

interface Walk {
  keys: DescKey[];
  notes: string[];
  partial: string[];
  mpLen: number;
  hasTr: boolean;
  /** tr() details for the derivation engine */
  tr?: { internal: KRef; tree: TapTree; derivable: boolean; leaves: number };
}

/** Split at top-level commas, counting () and {} nesting. */
export function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of s) {
    if (c === '(' || c === '{') depth++;
    if (c === ')' || c === '}') depth--;
    if (c === ',' && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += c;
  }
  out.push(cur);
  return out;
}

const STEP = /^(\d+)(h|')?$/;
function checkStep(p: string): string | null {
  const m = STEP.exec(p);
  if (!m) return `「${p}」不是 NUM 或 NUMh（十進位數字，可加 h 或 '）`;
  if (m[1].length > 10 || Number(m[1]) >= 0x80000000)
    return `索引 ${m[1]} 超出範圍（必須小於 2³¹）`;
  return null;
}

/**
 * BIP 389 checks on one key expression. Returns the tuple (or undefined) and
 * the expression with the tuple replaced by its first element.
 */
function multipath(text: string): { tuple?: string[]; first: string } {
  const close = text.startsWith('[') ? text.indexOf(']') : -1;
  const origin = close >= 0 ? text.slice(0, close + 1) : '';
  const rest = close >= 0 ? text.slice(close + 1) : text;
  if (/[<>;]/.test(origin))
    throw new DescError(
      'multipath-origin',
      '來源資訊 [指紋/路徑] 裡不能有多路徑 <…;…>：它只能出現在擴展金鑰後面的衍生步驟（389 第 34–45 行）。'
    );
  const opens = (rest.match(/</g) ?? []).length;
  const closes = (rest.match(/>/g) ?? []).length;
  if (opens > 1 || closes > 1)
    throw new DescError('multipath-multiple', '一個金鑰表達式只能有一段 /<…;…>（389 第 56 行）。');
  if (!opens && !closes) {
    if (rest.includes(';'))
      throw new DescError('multipath-start', '出現 ; 卻沒有 <…>：多路徑要寫成 /<NUM;NUM>。');
    return { first: text };
  }
  if (!opens)
    throw new DescError(
      'multipath-start',
      '有 > 卻沒有 <：多路徑要寫成 /<NUM;NUM>（389 第 41–44 行）。'
    );
  if (!closes)
    throw new DescError(
      'multipath-end',
      '有 < 卻沒有 >：多路徑要寫成 /<NUM;NUM>（389 第 41–44 行）。'
    );
  const m = /\/<([^<>]*)>(?=\/|$)/.exec(rest);
  if (!m)
    throw new DescError(
      'multipath-start',
      '<…> 必須是完整的一個路徑元素，前面是 /，後面是 / 或結尾。'
    );
  if (m[1] === '')
    throw new DescError('multipath-empty', '多路徑 <> 是空的，至少要兩個 NUM（389 第 41–43 行）。');
  const tuple = m[1].split(';');
  if (tuple.some((t) => t === ''))
    throw new DescError(
      'multipath-index',
      `多路徑 <${m[1]}> 裡有空的索引（多了一個分號）（389 第 41–43 行）。`
    );
  if (tuple.length < 2)
    throw new DescError(
      'multipath-index',
      `多路徑 <${m[1]}> 只有一個索引；至少要兩個，只有一個就直接寫 /${m[1]}。`
    );
  for (const t of tuple) {
    const e = checkStep(t);
    if (e) throw new DescError('multipath-index', `多路徑裡的${e}。`);
  }
  const norm = tuple.map((t) => t.replace("'", 'h'));
  if (new Set(norm).size !== norm.length)
    throw new DescError('multipath-dup', `多路徑 <${m[1]}> 有重複的索引（389 第 49 行）。`);
  return {
    tuple,
    first: origin + rest.slice(0, m.index) + '/' + tuple[0] + rest.slice(m.index + m[0].length),
  };
}

/** Replace every /<a;b;…> with its j-th element (389 lines 47–48). */
export function expandMultipath(payload: string, j: number): string {
  return payload.replace(/<([^<>]*)>/g, (_, inner: string) => inner.split(';')[j] ?? '');
}

const fmtPath = (path: number[]) =>
  path.map((i) => (i >= 0x80000000 ? `${i - 0x80000000}h` : String(i))).join('/');

function readKey(text: string, ctx: Ctx, role: string, w: Walk, refs?: KRef[]) {
  if (text.includes('(')) {
    if (/^musig\(/.test(text)) {
      w.partial.push('musig() 金鑰表達式（BIP 390）');
      w.keys.push({
        text,
        role,
        kind: 'musig',
        steps: '',
        wildcard: /\/\*(h|')?$/.test(text) ? 'unhardened' : null,
        compressed: true,
        testnet: /[tv]pub|tprv/.test(text),
      });
      refs?.push({});
      return;
    }
    throw new DescError(
      'key',
      `${role}應該是金鑰表達式，這裡卻是腳本「${text.slice(0, text.indexOf('('))}(…)」。`
    );
  }
  const mp = multipath(text);
  if (mp.tuple) {
    if (w.mpLen && w.mpLen !== mp.tuple.length)
      throw new DescError(
        'multipath-length',
        `每把金鑰的多路徑長度必須一樣：前面是 ${w.mpLen} 個，${role}是 ${mp.tuple.length} 個（389 第 47–48 行）。`
      );
    w.mpLen = mp.tuple.length;
  }
  const close = mp.first.startsWith('[') ? mp.first.indexOf(']') : -1;
  const bare = close >= 0 ? mp.first.slice(close + 1) : mp.first;
  if (/^[0-9a-fA-F]{64}$/.test(bare)) {
    if (ctx !== 'tap')
      throw new DescError(
        'key',
        `${role}是 64 字元的 x-only 公鑰；它只能用在 tr() 裡（386 第 78–82 行）。`
      );
    const x = BigInt('0x' + bare);
    if (!liftX(x))
      throw new DescError('key', `${role}的 x-only 公鑰不是 secp256k1 曲線上的點（lift_x 失敗）。`);
    const originText = close >= 0 ? mp.first.slice(0, close + 1) : '';
    const om = /^\[([0-9a-fA-F]{8})((?:\/[^/\]]+)*)\]$/.exec(originText);
    if (originText && !om) throw new DescError('key', `${role}的來源資訊格式不對。`);
    if (om)
      for (const p of om[2].split('/').slice(1)) {
        const e = checkStep(p);
        if (e) throw new DescError('key', `${role}的來源路徑：${e}。`);
      }
    w.keys.push({
      text,
      role,
      kind: 'xonly',
      origin: om ? { fp: om[1].toLowerCase(), path: om[2].slice(1) } : undefined,
      steps: '',
      wildcard: null,
      compressed: true,
      testnet: false,
    });
    refs?.push({ xonly: x });
    return;
  }
  const r = parseKeyExpr(mp.first);
  if (!r.ok) throw new DescError('key', `${role}：${r.error}`);
  const k = r.value;
  if (mp.tuple && k.kind !== 'xpub' && k.kind !== 'xprv')
    throw new DescError(
      'multipath-nonext',
      '多路徑 /<…;…> 只能接在 xpub／xprv 後面（389 第 39 行）。'
    );
  if (!k.compressed) {
    if (ctx === 'tap')
      throw new DescError(
        'tr-key',
        `${role}是未壓縮公鑰；tr() 底下的金鑰都必須能轉成 x-only 公鑰（386 第 50、77 行）。`
      );
    if (ctx === 'wsh')
      throw new DescError(
        'key',
        `${role}是未壓縮公鑰；wsh() 底下的金鑰都必須是壓縮公鑰（382 第 50 行）。`
      );
  }
  const after = (() => {
    const s = close >= 0 ? text.slice(text.indexOf(']') + 1) : text;
    const slash = s.indexOf('/');
    return slash < 0 ? '' : s.slice(slash);
  })();
  w.keys.push({
    text,
    role,
    kind: k.kind,
    origin: k.origin ? { fp: k.origin.fp, path: fmtPath(k.origin.path) } : undefined,
    steps: after,
    multipath: mp.tuple,
    wildcard: k.wildcard,
    compressed: k.compressed,
    testnet: /^(\[[^\]]*\])?(tpub|tprv|[c9])/.test(text),
  });
  refs?.push({ expr: k });
}

function threshold(fn: string, raw: string, n: number, max: number): number {
  if (!/^\d+$/.test(raw))
    throw new DescError(
      'threshold',
      `${fn}() 的門檻「${raw}」不是整數（383 第 34 行、387 第 35 行）。`
    );
  const k = Number(raw);
  if (k < 1) throw new DescError('threshold', `${fn}() 的門檻至少要 1，這裡是 ${k}。`);
  if (k > n) throw new DescError('threshold', `${fn}() 的門檻 ${k} 大於金鑰數 ${n}；k 必須 ≤ n。`);
  if (n > max) throw new DescError('threshold', `${fn}() 最多 ${max} 把金鑰，這裡有 ${n} 把。`);
  return k;
}

interface Shape {
  fn: string;
  label: string;
  inner?: Shape;
  k?: number;
  n?: number;
}

function walk(s: string, ctx: Ctx, w: Walk, leafOut?: { leaf?: Leaf | 'opaque' }): Shape {
  const m = /^(?:([a-z]+):)?([a-z_0-9]+)\((.*)\)$/s.exec(s);
  if (!m) {
    if (ctx === 'top')
      throw new DescError('syntax', '最外層必須是一個腳本表達式，例如 wpkh(KEY)、tr(KEY)。');
    throw new DescError(
      'syntax',
      `${CTX_LABEL[ctx]}應該是腳本表達式，「${s.length > 24 ? s.slice(0, 24) + '…' : s}」不是。`
    );
  }
  const [, wrap, fn, body] = m;
  const known = !wrap && WHERE[fn];
  if (known && !known.ctx.includes(ctx))
    throw new DescError('context', `${fn}() 不能放在${CTX_LABEL[ctx]}（${known.rule}）。`);
  if (!known) {
    // miniscript fragment, rawtr(), or something newer than this page
    if (ctx === 'top') {
      if (fn === 'rawtr') {
        w.partial.push('rawtr()（Bitcoin Core 的擴充，不在 BIP 380 系列裡）');
        readKey(body, 'tap', 'rawtr() 的輸出金鑰', w);
        return { fn, label: 'P2TR（rawtr：直接用輸出金鑰）' };
      }
      w.partial.push(`${fn}()（不在 BIP 380–389 裡）`);
      return { fn, label: `${fn}()` };
    }
    if (leafOut) leafOut.leaf = 'opaque';
    w.partial.push(`miniscript 片段 ${wrap ? wrap + ':' : ''}${fn}()`);
    const args = splitTop(body);
    if (KEY_FRAGMENTS.has(fn)) {
      const keys = /^multi/.test(fn) ? args.slice(1) : args;
      keys.forEach((a, i) => readKey(a, ctx, `${fn}() 第 ${i + 1} 把金鑰`, w));
    } else for (const a of args) if (a.includes('(')) walk(a, ctx, w);
    return { fn, label: 'miniscript' };
  }
  const args = splitTop(body);
  const one = (what: string) => {
    if (args.length !== 1) throw new DescError('syntax', `${fn}() 只接受一個${what}。`);
  };
  switch (fn) {
    case 'pk':
    case 'pkh':
    case 'wpkh':
    case 'combo': {
      one('金鑰表達式');
      const refs: KRef[] = [];
      readKey(args[0], ctx, `${fn}() 的金鑰`, w, refs);
      if (leafOut && (fn === 'pk' || fn === 'pkh')) leafOut.leaf = { fn, key: refs[0] };
      const label =
        fn === 'pk'
          ? 'P2PK'
          : fn === 'pkh'
            ? 'P2PKH'
            : fn === 'wpkh'
              ? 'P2WPKH'
              : 'combo（P2PK、P2PKH，壓縮公鑰再加 P2WPKH 與 P2SH-P2WPKH）';
      return { fn, label };
    }
    case 'sh':
    case 'wsh': {
      one('腳本表達式');
      if (!args[0].includes('('))
        throw new DescError('syntax', `${fn}() 只接受腳本表達式，不接受金鑰。`);
      const inner = walk(args[0], fn, w);
      return { fn, label: fn === 'sh' ? 'P2SH' : 'P2WSH', inner };
    }
    case 'multi':
    case 'sortedmulti':
    case 'multi_a':
    case 'sortedmulti_a': {
      if (args.length < 2) throw new DescError('syntax', `${fn}() 至少要有門檻與一把金鑰。`);
      const n = args.length - 1;
      const k = threshold(fn, args[0], n, fn.endsWith('_a') ? 999 : 20);
      const refs: KRef[] = [];
      args.slice(1).forEach((a, i) => readKey(a, ctx, `${fn}() 第 ${i + 1} 把金鑰`, w, refs));
      if (leafOut && fn.endsWith('_a'))
        leafOut.leaf = { fn: fn as 'multi_a' | 'sortedmulti_a', k, keys: refs };
      return { fn, label: `${k}-of-${n} ${fn.startsWith('sorted') ? '排序' : ''}多簽`, k, n };
    }
    case 'tr': {
      w.hasTr = true;
      if (args.length < 1 || args.length > 2)
        throw new DescError('syntax', 'tr() 只能是 tr(KEY) 或 tr(KEY,TREE)（386 第 49 行）。');
      const internal: KRef[] = [];
      readKey(args[0], 'tap', 'tr() 的內部金鑰', w, internal);
      let leaves = 0;
      let derivable = !!(internal[0].expr || internal[0].xonly !== undefined);
      const tree = (t: string): TapTree => {
        if (t.startsWith('{')) {
          if (!t.endsWith('}'))
            throw new DescError('syntax', '腳本樹的 { 沒有對應的 }（386 第 37–44 行）。');
          const parts = splitTop(t.slice(1, -1));
          if (parts.length !== 2)
            throw new DescError(
              'syntax',
              `腳本樹的 {…} 裡必須剛好兩個分支，這裡有 ${parts.length} 個（386 第 39–44 行）。`
            );
          return { left: tree(parts[0]), right: tree(parts[1]) };
        }
        leaves++;
        const out: { leaf?: Leaf | 'opaque' } = {};
        walk(t, 'tap', w, out);
        if (!out.leaf || out.leaf === 'opaque') {
          derivable = false;
          return null;
        }
        const ks = 'key' in out.leaf ? [out.leaf.key] : out.leaf.keys;
        if (ks.some((x) => !x.expr && x.xonly === undefined)) derivable = false;
        return out.leaf;
      };
      const t = args.length === 2 ? tree(args[1]) : null;
      w.tr = { internal: internal[0], tree: t, derivable, leaves };
      return {
        fn,
        label:
          args.length === 2 ? `P2TR（內部金鑰 + ${leaves} 個腳本葉子）` : 'P2TR（只有 key path）',
      };
    }
    case 'raw':
      if (!/^([0-9a-fA-F]{2})+$/.test(body))
        throw new DescError('rule', `raw() 需要偶數長度的十六進位腳本，「${body}」不是。`);
      return { fn, label: '原始腳本（raw）' };
    case 'addr':
      return { fn, label: '地址（addr）' };
  }
  throw new DescError('syntax', '無法解析。');
}

function typeLabel(sh: Shape): string {
  if (sh.fn === 'sh' && sh.inner) {
    if (sh.inner.fn === 'wpkh') return 'P2SH-P2WPKH（包在 P2SH 裡的 SegWit v0）';
    if (sh.inner.fn === 'wsh')
      return `P2SH-P2WSH${sh.inner.inner ? '：' + sh.inner.inner.label : ''}`;
    return `P2SH：${sh.inner.label}`;
  }
  if (sh.fn === 'wsh' && sh.inner) return `P2WSH：${sh.inner.label}`;
  if (sh.fn === 'multi' || sh.fn === 'sortedmulti') return `裸多簽（${sh.label}）`;
  return sh.label;
}

export interface DescReport {
  input: string;
  payload: string;
  checksum: ChecksumStatus;
  /** structural verdict */
  status: 'valid' | 'invalid' | 'partial';
  error?: { code: ErrCode; message: string };
  top?: string;
  type?: string;
  keys: DescKey[];
  ranged: boolean;
  /** number of descriptors a /<…;…> tuple expands into (0 = none) */
  multipath: number;
  /** what was recognised but not analysed */
  partial: string[];
  notes: string[];
  net: Net;
  /** whether deriveOutputs can compute scripts */
  derivable: boolean;
}

/** Name the first ( or { with no partner, so a missing bracket isn't reported as "not a script". */
export function bracketError(s: string): string | null {
  const open: { ch: string; at: number }[] = [];
  const want: Record<string, string> = { ')': '(', '}': '{' };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(' || c === '{') open.push({ ch: c, at: i });
    else if (c === ')' || c === '}') {
      const o = open.pop();
      if (!o) return `第 ${i + 1} 個字元的「${c}」前面沒有對應的「${want[c]}」。`;
      if (o.ch !== want[c])
        return `第 ${i + 1} 個字元的「${c}」出現時，第 ${o.at + 1} 個字元的「${o.ch}」還沒有關上。`;
    }
  }
  const o = open[open.length - 1];
  if (!o) return null;
  const close = o.ch === '(' ? ')' : '}';
  const more = open.length > 1 ? `（一共少了 ${open.length} 個右括號）` : '';
  return `第 ${o.at + 1} 個字元的「${o.ch}」沒有對應的「${close}」${more}。`;
}

export function checkDescriptor(raw: string): DescReport {
  const input = raw.trim();
  const checksum = checkChecksum(input);
  const { payload } = splitChecksum(input);
  const w: Walk = { keys: [], notes: [], partial: [], mpLen: 0, hasTr: false };
  const base: Omit<DescReport, 'status'> = {
    input,
    payload,
    checksum,
    keys: w.keys,
    ranged: false,
    multipath: 0,
    partial: w.partial,
    notes: w.notes,
    net: 'mainnet',
    derivable: false,
  };
  if (payload === '')
    return { ...base, status: 'invalid', error: { code: 'syntax', message: '請貼上描述符。' } };
  const unpaired = bracketError(payload);
  if (unpaired) return { ...base, status: 'invalid', error: { code: 'syntax', message: unpaired } };
  let shape: Shape;
  try {
    shape = walk(payload, 'top', w);
    // the Bp5 engine has the remaining BIP 381–385 rules (sizes, key counts, addr())
    if (!w.hasTr && !w.partial.length) {
      const r = parseScript(expandMultipath(payload, 0));
      if (!r.ok) throw new DescError('rule', r.error);
    }
  } catch (e) {
    if (e instanceof DescError)
      return { ...base, status: 'invalid', error: { code: e.code, message: e.message } };
    throw e;
  }
  const ranged = w.keys.some((k) => k.wildcard !== null);
  const testnet = w.keys.some((k) => k.testnet);
  const notes = w.notes;
  if (w.mpLen)
    notes.push(
      `含有多路徑 /<…;…>：這一行等於 ${w.mpLen} 個描述符。慣例上第 1 個產生收款地址、第 2 個產生找零地址（389 第 51–53 行）。`
    );
  if (ranged) notes.push('含有 /*：這是一整串地址（範圍描述符），錢包從索引 0 往上衍生。');
  if (w.keys.some((k) => k.kind === 'xprv' || k.kind === 'wif'))
    notes.push('這個描述符含有私鑰（xprv 或 WIF）。不要把它貼到任何你不信任的地方。');
  if (w.keys.length && w.keys.every((k) => k.kind === 'hex' || k.kind === 'xonly'))
    notes.push('只有十六進位公鑰，看不出網路；下方地址以主網格式顯示。');
  const derivable = w.hasTr ? !!w.tr?.derivable && !w.partial.length : !w.partial.length;
  return {
    ...base,
    status: w.partial.length ? 'partial' : 'valid',
    top: shape.fn,
    type: typeLabel(shape),
    ranged,
    multipath: w.mpLen,
    net: testnet ? 'testnet' : 'mainnet',
    derivable,
  };
}

/* ---------------- derivation ---------------- */

const tagged = (tag: string, ...msg: Uint8Array[]) => {
  const t = sha256Sync(utf8(tag));
  const parts = [t, t, ...msg];
  const all = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
  let o = 0;
  for (const p of parts) {
    all.set(p, o);
    o += p.length;
  }
  return sha256Sync(all);
};

function compact(n: number): Uint8Array {
  if (n < 0xfd) return Uint8Array.of(n);
  return Uint8Array.of(0xfd, n & 0xff, n >> 8);
}
function num(n: number): string {
  if (n <= 16) return (0x50 + n).toString(16);
  const b: number[] = [];
  for (let v = n; v > 0; v >>= 8) b.push(v & 0xff);
  if (b[b.length - 1] & 0x80) b.push(0);
  return bytesToHex(Uint8Array.of(b.length, ...b));
}

async function xonlyOf(
  k: KRef,
  i: number
): Promise<{ ok: true; x: bigint } | { ok: false; error: string }> {
  if (k.xonly !== undefined) return { ok: true, x: k.xonly };
  const r = await deriveKey(k.expr!, i);
  if (!r.ok) return r;
  return { ok: true, x: r.value.pub.x };
}

async function leafScript(
  l: Leaf,
  i: number
): Promise<{ ok: true; s: string } | { ok: false; error: string }> {
  const keys = 'key' in l ? [l.key] : l.keys;
  const xs: string[] = [];
  for (const k of keys) {
    const r = await xonlyOf(k, i);
    if (!r.ok) return r;
    xs.push(bytesToHex(big32(r.x)));
  }
  if (l.fn === 'pk') return { ok: true, s: `20${xs[0]}ac` };
  if (l.fn === 'pkh') return { ok: true, s: `76a914${bytesToHex(hash160(hexToBytes(xs[0])))}88ac` };
  if (l.fn === 'sortedmulti_a') xs.sort();
  // KEY_1 OP_CHECKSIG KEY_2 OP_CHECKSIGADD … OP_k OP_NUMEQUAL (387:40–48)
  return {
    ok: true,
    s:
      xs.map((x, j) => `20${x}${j ? 'ba' : 'ac'}`).join('') +
      num((l as Extract<Leaf, { k: number }>).k) +
      '9c',
  };
}

async function treeHash(
  t: TapTree,
  i: number
): Promise<{ ok: true; h: Uint8Array } | { ok: false; error: string }> {
  if (!t) return { ok: false, error: '腳本樹裡有無法計算的葉子。' };
  if ('left' in t) {
    const a = await treeHash(t.left, i);
    if (!a.ok) return a;
    const b = await treeHash(t.right, i);
    if (!b.ok) return b;
    const [x, y] = bytesToHex(a.h) < bytesToHex(b.h) ? [a.h, b.h] : [b.h, a.h];
    return { ok: true, h: tagged('TapBranch', x, y) };
  }
  const s = await leafScript(t, i);
  if (!s.ok) return s;
  const script = hexToBytes(s.s);
  return { ok: true, h: tagged('TapLeaf', Uint8Array.of(0xc0), compact(script.length), script) };
}

async function trOutput(
  tr: NonNullable<Walk['tr']>,
  i: number
): Promise<{ ok: true; spk: string } | { ok: false; error: string }> {
  const p = await xonlyOf(tr.internal, i);
  if (!p.ok) return p;
  const P = liftX(p.x) as NonNullable<Pt>;
  let root: Uint8Array[] = [];
  if (tr.tree) {
    const h = await treeHash(tr.tree, i);
    if (!h.ok) return h;
    root = [h.h];
  }
  const t = toBig(tagged('TapTweak', big32(P.x), ...root));
  if (t >= N) return { ok: false, error: 'TapTweak 超出曲線階數（機率可忽略）。' };
  const Q = pointAdd(P, pointMul(t, G));
  if (!Q) return { ok: false, error: '輸出金鑰是無窮遠點。' };
  return { ok: true, spk: `5120${bytesToHex(big32(Q.x))}` };
}

export interface DerivedOut {
  label: string;
  spk: string;
  address: string | null;
}

/**
 * Scripts for multipath branch `j` at child index `i`. Uses the Bp5 engine for
 * BIP 381–385 descriptors and the tr() code above for BIP 386 / 387.
 */
export async function deriveOutputs(
  rep: DescReport,
  j: number,
  i: number
): Promise<{ ok: true; outs: DerivedOut[] } | { ok: false; error: string }> {
  if (!rep.derivable) return { ok: false, error: '這個描述符含有本頁不分析的部分，無法計算地址。' };
  const s = expandMultipath(rep.payload, j);
  const withAddr = (label: string, spk: string): DerivedOut => ({
    label,
    spk,
    address: addressFromScript(spk, rep.net),
  });
  if (rep.top === 'tr') {
    const w: Walk = { keys: [], notes: [], partial: [], mpLen: 0, hasTr: false };
    try {
      walk(s, 'top', w);
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
    const r = await trOutput(w.tr!, i);
    if (!r.ok) return r;
    return { ok: true, outs: [withAddr('P2TR', r.spk)] };
  }
  const d = parseBp5(s);
  if (!d.ok) return d;
  const r = await evaluateBp5(d.value, i);
  if (!r.ok) return r;
  return { ok: true, outs: r.value.outs.map((o) => withAddr(o.label, o.spk)) };
}
