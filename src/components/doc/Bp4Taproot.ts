/**
 * Taproot output construction per bip-0341.mediawiki (bitcoin/bips @0eb2775):
 *  - taproot_tree_helper / taproot_output_script, lines 207–231
 *  - taproot_tweak_pubkey, lines 183–191
 *  - control block = (parity + leaf_version) || internal key || path, lines 270–275
 * The script tree uses the JSON shape of bip-0341/wallet-test-vectors.json
 * (line 300): null, a leaf object, or a two-element array.
 *
 * Also: a tapscript decoder for the BIP 342 rules (bip-0342.mediawiki 56–62, 72, 76, 130).
 */
import { sha256Sync, utf8, bytesToHex } from '@/lib/sha256';
import {
  G,
  N,
  pointAdd,
  pointMul,
  big32,
  toBig,
  liftX,
  segwitAddress,
  type Pt,
} from '@/lib/btc-keys';
import { cat, compactSize } from './Bp4Tx';

export function tagged(tag: string, msg: Uint8Array) {
  const t = sha256Sync(utf8(tag));
  return sha256Sync(cat(t, t, msg));
}

export interface Leaf {
  id: number;
  script: string; // hex
  leafVersion: number;
}
export type Tree = null | Leaf | [Tree, Tree];

export const isLeaf = (t: Tree): t is Leaf => !!t && !Array.isArray(t);

export interface LeafInfo {
  id: number;
  leafVersion: number;
  script: Uint8Array;
  hash: Uint8Array;
  path: Uint8Array; // concatenated sibling hashes, leaf → root
}

function lexLess(a: Uint8Array, b: Uint8Array) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i];
  return false;
}

/** taproot_tree_helper (bip-0341 lines 207–217) with scripts already decoded to bytes. */
export function treeHelper(
  t: Exclude<Tree, null>,
  scripts: Map<number, Uint8Array>
): { leaves: LeafInfo[]; h: Uint8Array } {
  if (isLeaf(t)) {
    const script = scripts.get(t.id)!;
    const h = tagged(
      'TapLeaf',
      cat(new Uint8Array([t.leafVersion]), compactSize(script.length), script)
    );
    return {
      leaves: [{ id: t.id, leafVersion: t.leafVersion, script, hash: h, path: new Uint8Array() }],
      h,
    };
  }
  const L = treeHelper(t[0] as Exclude<Tree, null>, scripts);
  const Rr = treeHelper(t[1] as Exclude<Tree, null>, scripts);
  const leaves = [
    ...L.leaves.map((l) => ({ ...l, path: cat(l.path, Rr.h) })),
    ...Rr.leaves.map((l) => ({ ...l, path: cat(l.path, L.h) })),
  ];
  const [a, b] = lexLess(Rr.h, L.h) ? [Rr.h, L.h] : [L.h, Rr.h];
  return { leaves, h: tagged('TapBranch', cat(a, b)) };
}

export interface TapResult {
  merkleRoot: Uint8Array | null;
  tweak: Uint8Array;
  Q: Exclude<Pt, null>;
  parity: number;
  spk: string;
  address: string;
  leaves: (LeafInfo & { control: string })[];
}

/** Throws Error with a zh-TW message on any failure the BIP names. */
export function taprootOutput(
  internal: Uint8Array,
  tree: Tree,
  scripts: Map<number, Uint8Array>
): TapResult {
  let P: Exclude<Pt, null>;
  try {
    P = liftX(toBig(internal)) as Exclude<Pt, null>;
  } catch {
    throw new Error('內部公鑰不是 secp256k1 上任何點的 x 座標（lift_x 失敗）。');
  }
  const helped = tree ? treeHelper(tree, scripts) : null;
  const h = helped ? helped.h : new Uint8Array();
  const tweak = tagged('TapTweak', cat(internal, h));
  const t = toBig(tweak);
  if (t >= N) throw new Error('TapTweak 大於等於曲線的階 n，原文規定此時失敗。');
  const Q = pointAdd(P, pointMul(t, G));
  if (!Q) throw new Error('Q 是無窮遠點。');
  const parity = Number(Q.y & 1n);
  const qx = big32(Q.x);
  const leaves = (helped?.leaves ?? []).map((l) => ({
    ...l,
    control: bytesToHex(cat(new Uint8Array([parity + l.leafVersion]), internal, l.path)),
  }));
  return {
    merkleRoot: helped ? helped.h : null,
    tweak,
    Q,
    parity,
    spk: '5120' + bytesToHex(qx),
    address: segwitAddress('bc', 1, qx),
    leaves,
  };
}

/* ---------------- BIP 342 tapscript decoding ---------------- */

/** OP_SUCCESSx opcodes, bip-0342.mediawiki line 57. */
export function isSuccess(op: number) {
  return (
    op === 80 ||
    op === 98 ||
    (op >= 126 && op <= 129) ||
    (op >= 131 && op <= 134) ||
    (op >= 137 && op <= 138) ||
    (op >= 141 && op <= 142) ||
    (op >= 149 && op <= 153) ||
    (op >= 187 && op <= 254)
  );
}

const NAMES: Record<number, string> = {
  0x00: 'OP_0',
  0x4c: 'OP_PUSHDATA1',
  0x4d: 'OP_PUSHDATA2',
  0x4e: 'OP_PUSHDATA4',
  0x4f: 'OP_1NEGATE',
  0x61: 'OP_NOP',
  0x63: 'OP_IF',
  0x64: 'OP_NOTIF',
  0x67: 'OP_ELSE',
  0x68: 'OP_ENDIF',
  0x69: 'OP_VERIFY',
  0x6a: 'OP_RETURN',
  0x6b: 'OP_TOALTSTACK',
  0x6c: 'OP_FROMALTSTACK',
  0x73: 'OP_IFDUP',
  0x74: 'OP_DEPTH',
  0x75: 'OP_DROP',
  0x76: 'OP_DUP',
  0x77: 'OP_NIP',
  0x78: 'OP_OVER',
  0x7c: 'OP_SWAP',
  0x82: 'OP_SIZE',
  0x87: 'OP_EQUAL',
  0x88: 'OP_EQUALVERIFY',
  0x8b: 'OP_1ADD',
  0x93: 'OP_ADD',
  0x94: 'OP_SUB',
  0x9a: 'OP_BOOLAND',
  0x9c: 'OP_NUMEQUAL',
  0x9d: 'OP_NUMEQUALVERIFY',
  0xa0: 'OP_GREATERTHAN',
  0xa2: 'OP_GREATERTHANOREQUAL',
  0xa8: 'OP_SHA256',
  0xa9: 'OP_HASH160',
  0xaa: 'OP_HASH256',
  0xab: 'OP_CODESEPARATOR',
  0xac: 'OP_CHECKSIG',
  0xad: 'OP_CHECKSIGVERIFY',
  0xae: 'OP_CHECKMULTISIG',
  0xaf: 'OP_CHECKMULTISIGVERIFY',
  0xb1: 'OP_CHECKLOCKTIMEVERIFY',
  0xb2: 'OP_CHECKSEQUENCEVERIFY',
  0xba: 'OP_CHECKSIGADD',
};
export function opName(op: number) {
  if (NAMES[op]) return NAMES[op];
  if (op >= 0x51 && op <= 0x60) return `OP_${op - 0x50}`;
  if (isSuccess(op)) return `OP_SUCCESS${op}`;
  return `0x${op.toString(16).padStart(2, '0')}`;
}

export interface Op {
  pos: number; // opcode position (BIP 342 line 110: a push counts as one)
  offset: number;
  op: number;
  name: string;
  data?: Uint8Array;
  kind: 'push' | 'success' | 'disabled' | 'sig' | 'codesep' | 'other';
}

export type Decoded =
  | { status: 'success'; ops: Op[]; successAt: Op }
  | { status: 'truncated'; ops: Op[]; error: string }
  | { status: 'ok'; ops: Op[] };

/**
 * Decode opcode by opcode (BIP 342 line 56). The first OP_SUCCESSx ends decoding
 * with success, even if later bytes would not decode (line 57); a push that runs
 * past the end fails (line 62).
 */
export function decodeTapscript(s: Uint8Array): Decoded {
  const ops: Op[] = [];
  let i = 0;
  while (i < s.length) {
    const offset = i;
    const op = s[i++];
    const pos = ops.length;
    if (isSuccess(op)) {
      const o: Op = { pos, offset, op, name: opName(op), kind: 'success' };
      ops.push(o);
      return { status: 'success', ops, successAt: o };
    }
    if (op >= 0x01 && op <= 0x4e) {
      let len = op;
      let hdr = 0;
      if (op === 0x4c) hdr = 1;
      else if (op === 0x4d) hdr = 2;
      else if (op === 0x4e) hdr = 4;
      if (hdr) {
        if (i + hdr > s.length)
          return {
            status: 'truncated',
            ops,
            error: `第 ${offset} byte 的 ${opName(op)} 缺少長度欄位。`,
          };
        len = 0;
        for (let k = hdr - 1; k >= 0; k--) len = len * 256 + s[i + k];
        i += hdr;
      }
      if (i + len > s.length)
        return {
          status: 'truncated',
          ops,
          error: `第 ${offset} byte 的 push 要讀 ${len} bytes，但腳本只剩 ${s.length - i} bytes。`,
        };
      ops.push({
        pos,
        offset,
        op,
        name: hdr ? `${opName(op)} ${len}` : `PUSH ${len}`,
        data: s.slice(i, i + len),
        kind: 'push',
      });
      i += len;
      continue;
    }
    const kind: Op['kind'] =
      op === 0xae || op === 0xaf
        ? 'disabled'
        : op === 0xac || op === 0xad || op === 0xba
          ? 'sig'
          : op === 0xab
            ? 'codesep'
            : 'other';
    ops.push({ pos, offset, op, name: opName(op), kind });
  }
  return { status: 'ok', ops };
}
