/**
 * Shared Nostr helpers for the Nostr section's figures. Synchronous and
 * dependency-free so components can call them on every input event.
 *
 * Sources (pinned): nostr-protocol/nips @ 7b2b4633 — NIP-01 (event id,
 * kind ranges), NIP-19 (bech32 entities, TLV); BIP-340 (Schnorr).
 * Tests: tests/nostr.test.ts runs the NIP-19 and BIP-340 vectors.
 */
import { G, N, P, liftX, pointAdd, pointMul, big32, toBig } from './btc-keys';
import { sha256Sync, bytesToHex, hexToBytes, utf8 } from './sha256';

/* ---------- events (NIP-01) ---------- */

export type NostrEvent = {
  id?: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig?: string;
};

/**
 * NIP-01 string escaping: only \n \" \\ \r \t \b \f are escaped; every other
 * character (other control characters included) is written verbatim.
 * JSON.stringify would write U+0001 as \u0001 and produce a different id.
 */
const ESC: Record<string, string> = {
  '\n': '\\n',
  '"': '\\"',
  '\\': '\\\\',
  '\r': '\\r',
  '\t': '\\t',
  '\b': '\\b',
  '\f': '\\f',
};
const str = (s: string) => '"' + s.replace(/[\n"\\\r\t\b\f]/g, (c) => ESC[c]) + '"';

/** The exact UTF-8 string whose SHA-256 is the event id. */
export function serializeEvent(ev: NostrEvent): string {
  const tags = '[' + ev.tags.map((t) => '[' + t.map(str).join(',') + ']').join(',') + ']';
  return `[0,${str(ev.pubkey)},${ev.created_at},${ev.kind},${tags},${str(ev.content)}]`;
}

export function eventId(ev: NostrEvent): string {
  return bytesToHex(sha256Sync(utf8(serializeEvent(ev))));
}

export type KindClass = 'regular' | 'replaceable' | 'ephemeral' | 'addressable' | 'unspecified';

/** NIP-01 kind ranges. */
export function kindClass(n: number): KindClass {
  if (!Number.isInteger(n) || n < 0 || n > 65535) return 'unspecified';
  if ((n >= 1000 && n < 10000) || (n >= 4 && n < 45) || n === 1 || n === 2) return 'regular';
  if ((n >= 10000 && n < 20000) || n === 0 || n === 3) return 'replaceable';
  if (n >= 20000 && n < 30000) return 'ephemeral';
  if (n >= 30000 && n < 40000) return 'addressable';
  return 'unspecified';
}

/* ---------- BIP-340 Schnorr ---------- */

const md = (a: bigint, m: bigint) => ((a % m) + m) % m;
const tagged = (tag: string, msg: Uint8Array) => {
  const t = sha256Sync(utf8(tag));
  const buf = new Uint8Array(64 + msg.length);
  buf.set(t, 0);
  buf.set(t, 32);
  buf.set(msg, 64);
  return sha256Sync(buf);
};
const cat = (...a: Uint8Array[]) => {
  const out = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let o = 0;
  for (const x of a) {
    out.set(x, o);
    o += x.length;
  }
  return out;
};

/** x-only public key (hex) for a secret key (hex). */
export function getPublicKey(secHex: string): string {
  const d = toBig(hexToBytes(secHex));
  if (d <= 0n || d >= N) throw new Error('secret key out of range');
  return bytesToHex(big32(pointMul(d, G)!.x));
}

/** BIP-340 sign. aux defaults to 32 zero bytes, so examples are reproducible. */
export function schnorrSign(
  msg: Uint8Array,
  secHex: string,
  aux: Uint8Array = new Uint8Array(32)
): string {
  const d0 = toBig(hexToBytes(secHex));
  if (d0 <= 0n || d0 >= N) throw new Error('secret key out of range');
  const Pt = pointMul(d0, G)!;
  const d = Pt.y % 2n === 0n ? d0 : N - d0;
  const t = big32(d ^ toBig(tagged('BIP0340/aux', aux)));
  const px = big32(Pt.x);
  const k0 = md(toBig(tagged('BIP0340/nonce', cat(t, px, msg))), N);
  if (k0 === 0n) throw new Error('nonce is zero');
  const R = pointMul(k0, G)!;
  const k = R.y % 2n === 0n ? k0 : N - k0;
  const rx = big32(R.x);
  const e = md(toBig(tagged('BIP0340/challenge', cat(rx, px, msg))), N);
  return bytesToHex(cat(rx, big32(md(k + e * d, N))));
}

export function schnorrVerify(msg: Uint8Array, pubHex: string, sigHex: string): boolean {
  try {
    if (!/^[0-9a-f]{64}$/i.test(pubHex) || !/^[0-9a-f]{128}$/i.test(sigHex)) return false;
    const Pk = liftX(toBig(hexToBytes(pubHex)));
    const sig = hexToBytes(sigHex);
    const r = toBig(sig.slice(0, 32));
    const s = toBig(sig.slice(32));
    if (r >= P || s >= N) return false;
    const e = md(
      toBig(tagged('BIP0340/challenge', cat(sig.slice(0, 32), hexToBytes(pubHex), msg))),
      N
    );
    const R = pointAdd(pointMul(s, G)!, pointMul(N - e, Pk)!);
    return !!R && R.y % 2n === 0n && R.x === r;
  } catch {
    return false;
  }
}

/** Fill id and sig for an event with the given secret key. */
export function signEvent(ev: NostrEvent, secHex: string): Required<NostrEvent> {
  const pubkey = getPublicKey(secHex);
  const full = { ...ev, pubkey };
  const id = eventId(full);
  return { ...full, id, sig: schnorrSign(hexToBytes(id), secHex) } as Required<NostrEvent>;
}

export function verifyEvent(ev: NostrEvent): { idOk: boolean; sigOk: boolean } {
  const id = eventId(ev);
  const idOk = !!ev.id && ev.id.toLowerCase() === id;
  return { idOk, sigOk: idOk && !!ev.sig && schnorrVerify(hexToBytes(id), ev.pubkey, ev.sig) };
}

/**
 * Published test key for figures. It is the BIP-340 test vector #1 secret,
 * so it is public: never use it for real funds or identities.
 */
export const DEMO_SECRET = 'b7e151628aed2a6abf7158809cf4f3c762e7160f38b4da56a784d9045190cfef';

/** A second published test key (BIP-340 vector #2) for figures with two people. */
export const DEMO_SECRET_B = 'c90fdaa22168c234c4c6628b80dc1cd129024e088a67cc74020bbea63b14e5c9';

/* ---------- bech32 (NIP-19 uses bech32, not bech32m, and no 90-char cap) ---------- */

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function polymod(values: number[]) {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const b = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) if ((b >>> i) & 1) chk ^= GEN[i];
  }
  return chk >>> 0;
}
const hrpExpand = (hrp: string) => [
  ...Array.from(hrp, (c) => c.charCodeAt(0) >> 5),
  0,
  ...Array.from(hrp, (c) => c.charCodeAt(0) & 31),
];
function convertBits(data: ArrayLike<number>, from: number, to: number, pad: boolean) {
  let acc = 0;
  let bits = 0;
  const out: number[] = [];
  const maxv = (1 << to) - 1;
  for (let i = 0; i < data.length; i++) {
    const v = data[i];
    if (v < 0 || v >> from) throw new Error('invalid value');
    acc = (acc << from) | v;
    bits += from;
    while (bits >= to) {
      bits -= to;
      out.push((acc >> bits) & maxv);
    }
  }
  if (pad) {
    if (bits > 0) out.push((acc << (to - bits)) & maxv);
  } else if (bits >= from || (acc << (to - bits)) & maxv) {
    throw new Error('invalid padding');
  }
  return out;
}

export function bech32Encode(hrp: string, bytes: Uint8Array): string {
  const data = convertBits(bytes, 8, 5, true);
  const pm = polymod([...hrpExpand(hrp), ...data, 0, 0, 0, 0, 0, 0]) ^ 1;
  const chk = Array.from({ length: 6 }, (_, i) => (pm >>> (5 * (5 - i))) & 31);
  return hrp + '1' + [...data, ...chk].map((d) => CHARSET[d]).join('');
}

export function bech32Decode(str: string): { hrp: string; bytes: Uint8Array } {
  if (str !== str.toLowerCase() && str !== str.toUpperCase()) throw new Error('大小寫混用');
  const s = str.toLowerCase();
  const pos = s.lastIndexOf('1');
  if (pos < 1 || pos + 7 > s.length) throw new Error('格式不正確：找不到分隔符號或資料太短');
  const hrp = s.slice(0, pos);
  const data: number[] = [];
  for (const c of s.slice(pos + 1)) {
    const v = CHARSET.indexOf(c);
    if (v < 0) throw new Error(`不合法的字元「${c}」`);
    data.push(v);
  }
  if (polymod([...hrpExpand(hrp), ...data]) !== 1) throw new Error('校驗碼錯誤');
  return { hrp, bytes: Uint8Array.from(convertBits(data.slice(0, -6), 5, 8, false)) };
}

/* ---------- NIP-19 entities ---------- */

export type Nip19 =
  | { type: 'npub' | 'nsec' | 'note'; hex: string }
  | { type: 'nprofile'; pubkey: string; relays: string[] }
  | { type: 'nevent'; id: string; relays: string[]; author?: string; kind?: number }
  | { type: 'naddr'; identifier: string; pubkey: string; kind: number; relays: string[] };

export type TlvItem = { t: number; l: number; v: Uint8Array };

export function parseTlv(bytes: Uint8Array): TlvItem[] {
  const out: TlvItem[] = [];
  for (let i = 0; i < bytes.length; ) {
    if (i + 2 > bytes.length) throw new Error('TLV 長度不足');
    const t = bytes[i];
    const l = bytes[i + 1];
    if (i + 2 + l > bytes.length) throw new Error('TLV 長度超出資料');
    out.push({ t, l, v: bytes.slice(i + 2, i + 2 + l) });
    i += 2 + l;
  }
  return out;
}

const ascii = (b: Uint8Array) => new TextDecoder().decode(b);

export function nip19Decode(str: string): Nip19 {
  const { hrp, bytes } = bech32Decode(str.trim());
  if (!['npub', 'nsec', 'note', 'nprofile', 'nevent', 'naddr'].includes(hrp))
    throw new Error(`不支援的前綴「${hrp}」`);
  if (hrp === 'npub' || hrp === 'nsec' || hrp === 'note') {
    if (bytes.length !== 32) throw new Error(`${hrp} 應為 32 bytes，實際 ${bytes.length}`);
    return { type: hrp, hex: bytesToHex(bytes) };
  }
  const tlv = parseTlv(bytes);
  const relays = tlv.filter((x) => x.t === 1).map((x) => ascii(x.v));
  const first = (t: number) => tlv.find((x) => x.t === t);
  const u32 = (v: Uint8Array) =>
    v.length === 4 ? ((v[0] << 24) | (v[1] << 16) | (v[2] << 8) | v[3]) >>> 0 : undefined;
  if (hrp === 'nprofile') {
    const s = first(0);
    if (!s || s.l !== 32) throw new Error('nprofile 缺少 32 bytes 的公鑰');
    return { type: 'nprofile', pubkey: bytesToHex(s.v), relays };
  }
  if (hrp === 'nevent') {
    const s = first(0);
    if (!s || s.l !== 32) throw new Error('nevent 缺少 32 bytes 的事件 id');
    const a = first(2);
    const k = first(3);
    return {
      type: 'nevent',
      id: bytesToHex(s.v),
      relays,
      author: a && a.l === 32 ? bytesToHex(a.v) : undefined,
      kind: k ? u32(k.v) : undefined,
    };
  }
  if (hrp === 'naddr') {
    const s = first(0);
    const a = first(2);
    const k = first(3);
    if (!s) throw new Error('naddr 缺少識別碼（d 標籤）');
    if (!a || a.l !== 32) throw new Error('naddr 缺少 32 bytes 的作者公鑰');
    const kind = k ? u32(k.v) : undefined;
    if (kind === undefined) throw new Error('naddr 缺少 4 bytes 的 kind');
    return { type: 'naddr', identifier: ascii(s.v), pubkey: bytesToHex(a.v), kind, relays };
  }
  throw new Error(`不支援的前綴「${hrp}」`);
}

const tlvBytes = (items: [number, Uint8Array][]) =>
  cat(...items.map(([t, v]) => cat(Uint8Array.of(t, v.length), v)));
const u32be = (n: number) => {
  if (!Number.isInteger(n) || n < 0 || n > 0xffffffff)
    throw new Error('kind 必須是 0 到 4294967295 的整數');
  return Uint8Array.of((n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255);
};

const hex32 = (h: string, what: string) => {
  if (!/^[0-9a-f]{64}$/.test(h)) throw new Error(`${what} 必須是 64 個小寫十六進位字元`);
  return hexToBytes(h);
};
const tlvVal = (b: Uint8Array, what: string) => {
  if (b.length > 255) throw new Error(`${what} 超過 255 bytes，無法放進一個 TLV`);
  return b;
};

export function nip19Encode(e: Nip19): string {
  switch (e.type) {
    case 'npub':
    case 'nsec':
    case 'note':
      return bech32Encode(e.type, hex32(e.hex, e.type));
    case 'nprofile':
      return bech32Encode(
        'nprofile',
        tlvBytes([
          [0, hex32(e.pubkey, 'pubkey')],
          ...e.relays.map((r): [number, Uint8Array] => [1, tlvVal(utf8(r), 'relay')]),
        ])
      );
    case 'nevent':
      return bech32Encode(
        'nevent',
        tlvBytes([
          [0, hex32(e.id, 'id')],
          ...e.relays.map((r): [number, Uint8Array] => [1, tlvVal(utf8(r), 'relay')]),
          ...(e.author ? [[2, hex32(e.author, 'author')] as [number, Uint8Array]] : []),
          ...(e.kind !== undefined ? [[3, u32be(e.kind)] as [number, Uint8Array]] : []),
        ])
      );
    case 'naddr':
      return bech32Encode(
        'naddr',
        tlvBytes([
          [0, tlvVal(utf8(e.identifier), 'identifier')],
          ...e.relays.map((r): [number, Uint8Array] => [1, tlvVal(utf8(r), 'relay')]),
          [2, hex32(e.pubkey, 'pubkey')],
          [3, u32be(e.kind)],
        ])
      );
  }
}
