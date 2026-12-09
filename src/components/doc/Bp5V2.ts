/**
 * BIP 324 v2 transport, from the private key to the encrypted packet, written
 * against bitcoin/bips @0eb2775 (bip-0324.mediawiki):
 *
 *  - XSwiftEC decoding (u, t) → x: lines 232–244; ellswift_ecdh_xonly: 285–288
 *  - v2_ecdh (tagged hash of both 64-byte encodings + shared x): 211–224
 *  - initialize_v2_transport (HKDF-SHA256, salt "bitcoin_v2_shared_secret" ‖ magic): 292–327
 *  - FSChaCha20Poly1305 / FSChaCha20 with REKEY_INTERVAL = 224: 412–478
 *  - v2_enc_packet: 485–496
 *  - ChaCha20 block function and AEAD_CHACHA20_POLY1305: RFC 8439 sections 2.3 and 2.8,
 *    which the BIP cites at lines 404–408.
 *
 * Encoding (XSwiftECInv) is not implemented: the test vectors supply both 64-byte
 * encodings, and decoding is all ECDH needs. Point math comes from @/lib/btc-keys.
 */
import { P, G, pointMul, big32, toBig } from '@/lib/btc-keys';
import { sha256Sync, utf8 } from '@/lib/sha256';

/* ---------------- field helpers ---------------- */
const md = (a: bigint) => ((a % P) + P) % P;
function pw(b: bigint, e: bigint) {
  let r = 1n;
  b = md(b);
  while (e > 0n) {
    if (e & 1n) r = (r * b) % P;
    b = (b * b) % P;
    e >>= 1n;
  }
  return r;
}
const inv = (a: bigint) => pw(a, P - 2n);
const isSquare = (a: bigint) => {
  const r = pw(a, (P + 1n) / 4n);
  return (r * r) % P === md(a);
};
const liftable = (x: bigint) => isSquare(x * x * x + 7n);

/** c = sqrt(-3) mod p (line 232). */
export const C = 0xa2d2ba93507f1df233770c2a797962cc61f6d15da14ecd47d8d27ae1cd5f852n;

/** XSwiftEC(u, t) → x, lines 236–244. */
export function xswiftec(u0: bigint, t0: bigint): bigint {
  let u = md(u0);
  let t = md(t0);
  if (u === 0n) u = 1n;
  if (t === 0n) t = 1n;
  if (md(u * u * u + t * t + 7n) === 0n) t = md(2n * t);
  const X = md((u * u * u + 7n - t * t) * inv(2n * t));
  const Y = md((X + t) * inv(C * u));
  for (const x of [
    md(u + 4n * Y * Y),
    md((md(-X * inv(Y)) - u) * inv(2n)),
    md((md(X * inv(Y)) - u) * inv(2n)),
  ])
    if (liftable(x)) return x;
  throw new Error('unreachable');
}
export function ellswiftDecode(e: Uint8Array): bigint {
  return xswiftec(toBig(e.slice(0, 32)) % P, toBig(e.slice(32, 64)) % P);
}
function liftX(x: bigint) {
  const y = pw(x * x * x + 7n, (P + 1n) / 4n);
  return { x, y: y & 1n ? P - y : y };
}

/* ---------------- hashes ---------------- */
const cat = (...a: Uint8Array[]) => {
  const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let i = 0;
  for (const x of a) {
    o.set(x, i);
    i += x.length;
  }
  return o;
};
function tagged(tag: string, m: Uint8Array) {
  const t = sha256Sync(utf8(tag));
  return sha256Sync(cat(t, t, m));
}
function hmac256(key: Uint8Array, data: Uint8Array) {
  let k = key.length > 64 ? sha256Sync(key) : key;
  const kk = new Uint8Array(64);
  kk.set(k);
  k = kk;
  const ipad = k.map((b) => b ^ 0x36);
  const opad = k.map((b) => b ^ 0x5c);
  return sha256Sync(cat(opad, sha256Sync(cat(ipad, data))));
}
const hkdfExpand32 = (prk: Uint8Array, info: string) =>
  hmac256(prk, cat(utf8(info), new Uint8Array([1])));

export const MAINNET_MAGIC = new Uint8Array([0xf9, 0xbe, 0xb4, 0xd9]);

export interface Handshake {
  xOurs: bigint;
  xOursFromPriv: bigint;
  xTheirs: bigint;
  xShared: Uint8Array;
  secret: Uint8Array;
  sessionId: Uint8Array;
  initiatorL: Uint8Array;
  initiatorP: Uint8Array;
  responderL: Uint8Array;
  responderP: Uint8Array;
  sendTerminator: Uint8Array;
  recvTerminator: Uint8Array;
}

/** v2_ecdh + initialize_v2_transport. */
export function handshake(
  priv: bigint,
  ellOurs: Uint8Array,
  ellTheirs: Uint8Array,
  initiating: boolean,
  magic = MAINNET_MAGIC
): Handshake {
  const xOurs = ellswiftDecode(ellOurs);
  const xOursFromPriv = pointMul(priv, G)!.x;
  const xTheirs = ellswiftDecode(ellTheirs);
  const xShared = big32(pointMul(priv, liftX(xTheirs))!.x);
  const secret = tagged(
    'bip324_ellswift_xonly_ecdh',
    initiating ? cat(ellOurs, ellTheirs, xShared) : cat(ellTheirs, ellOurs, xShared)
  );
  const prk = hmac256(cat(utf8('bitcoin_v2_shared_secret'), magic), secret);
  const gt = hkdfExpand32(prk, 'garbage_terminators');
  return {
    xOurs,
    xOursFromPriv,
    xTheirs,
    xShared,
    secret,
    sessionId: hkdfExpand32(prk, 'session_id'),
    initiatorL: hkdfExpand32(prk, 'initiator_L'),
    initiatorP: hkdfExpand32(prk, 'initiator_P'),
    responderL: hkdfExpand32(prk, 'responder_L'),
    responderP: hkdfExpand32(prk, 'responder_P'),
    sendTerminator: initiating ? gt.slice(0, 16) : gt.slice(16),
    recvTerminator: initiating ? gt.slice(16) : gt.slice(0, 16),
  };
}

/* ---------------- ChaCha20 (RFC 8439 2.3) ---------------- */
const rl = (v: number, c: number) => ((v << c) | (v >>> (32 - c))) >>> 0;
function qr(s: Uint32Array, a: number, b: number, c: number, d: number) {
  s[a] = (s[a] + s[b]) >>> 0;
  s[d] = rl(s[d] ^ s[a], 16);
  s[c] = (s[c] + s[d]) >>> 0;
  s[b] = rl(s[b] ^ s[c], 12);
  s[a] = (s[a] + s[b]) >>> 0;
  s[d] = rl(s[d] ^ s[a], 8);
  s[c] = (s[c] + s[d]) >>> 0;
  s[b] = rl(s[b] ^ s[c], 7);
}
const u32at = (b: Uint8Array, o: number) =>
  (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;

export function chachaBlock(key: Uint8Array, nonce: Uint8Array, counter: number): Uint8Array {
  const init = new Uint32Array(16);
  init[0] = 0x61707865;
  init[1] = 0x3320646e;
  init[2] = 0x79622d32;
  init[3] = 0x6b206574;
  for (let i = 0; i < 8; i++) init[4 + i] = u32at(key, i * 4);
  init[12] = counter >>> 0;
  for (let i = 0; i < 3; i++) init[13 + i] = u32at(nonce, i * 4);
  const s = init.slice();
  for (let i = 0; i < 10; i++) {
    qr(s, 0, 4, 8, 12);
    qr(s, 1, 5, 9, 13);
    qr(s, 2, 6, 10, 14);
    qr(s, 3, 7, 11, 15);
    qr(s, 0, 5, 10, 15);
    qr(s, 1, 6, 11, 12);
    qr(s, 2, 7, 8, 13);
    qr(s, 3, 4, 9, 14);
  }
  const out = new Uint8Array(64);
  for (let i = 0; i < 16; i++) {
    const v = (s[i] + init[i]) >>> 0;
    out[i * 4] = v & 255;
    out[i * 4 + 1] = (v >>> 8) & 255;
    out[i * 4 + 2] = (v >>> 16) & 255;
    out[i * 4 + 3] = v >>> 24;
  }
  return out;
}
function chachaXor(key: Uint8Array, nonce: Uint8Array, counter: number, data: Uint8Array) {
  const out = new Uint8Array(data.length);
  for (let o = 0, c = counter; o < data.length; o += 64, c++) {
    const ks = chachaBlock(key, nonce, c);
    const n = Math.min(64, data.length - o);
    for (let i = 0; i < n; i++) out[o + i] = data[o + i] ^ ks[i];
  }
  return out;
}

/* ---------------- Poly1305 (RFC 8439 2.5) ---------------- */
const P1305 = (1n << 130n) - 5n;
const le = (b: Uint8Array) => {
  let v = 0n;
  for (let i = b.length - 1; i >= 0; i--) v = (v << 8n) | BigInt(b[i]);
  return v;
};
function poly1305(key: Uint8Array, msg: Uint8Array) {
  const r = le(key.slice(0, 16)) & 0x0ffffffc0ffffffc0ffffffc0fffffffn;
  const s = le(key.slice(16, 32));
  let acc = 0n;
  for (let o = 0; o < msg.length; o += 16) {
    const blk = msg.subarray(o, Math.min(o + 16, msg.length));
    const n = le(blk) | (1n << BigInt(8 * blk.length));
    acc = ((acc + n) * r) % P1305;
  }
  acc = (acc + s) & ((1n << 128n) - 1n);
  const tag = new Uint8Array(16);
  for (let i = 0; i < 16; i++) tag[i] = Number((acc >> BigInt(8 * i)) & 0xffn);
  return tag;
}
const pad16 = (n: number) => new Uint8Array((16 - (n % 16)) % 16);
const u64le = (n: number) => {
  const o = new Uint8Array(8);
  let v = n;
  for (let i = 0; i < 8; i++) {
    o[i] = v % 256;
    v = Math.floor(v / 256);
  }
  return o;
};

/** AEAD_CHACHA20_POLY1305 encrypt (RFC 8439 2.8): ciphertext ‖ 16-byte tag. */
export function aeadEncrypt(key: Uint8Array, nonce: Uint8Array, aad: Uint8Array, pt: Uint8Array) {
  const otk = chachaBlock(key, nonce, 0).slice(0, 32);
  const ct = chachaXor(key, nonce, 1, pt);
  const mac = poly1305(
    otk,
    cat(aad, pad16(aad.length), ct, pad16(ct.length), u64le(aad.length), u64le(ct.length))
  );
  return cat(ct, mac);
}

/* ---------------- rekeying wrappers (412–478) ---------------- */
export const REKEY_INTERVAL = 224;

export class FSChaCha20Poly1305 {
  key: Uint8Array;
  packetCounter = 0;
  constructor(k: Uint8Array) {
    this.key = k;
  }
  nonce() {
    const n = new Uint8Array(12);
    const a = this.packetCounter % REKEY_INTERVAL;
    n.set([a & 255, (a >>> 8) & 255, (a >>> 16) & 255, a >>> 24]);
    n.set(u64le(Math.floor(this.packetCounter / REKEY_INTERVAL)), 4);
    return n;
  }
  encrypt(aad: Uint8Array, pt: Uint8Array) {
    const nonce = this.nonce();
    const ret = aeadEncrypt(this.key, nonce, aad, pt);
    if ((this.packetCounter + 1) % REKEY_INTERVAL === 0) {
      const rn = nonce.slice();
      rn.set([0xff, 0xff, 0xff, 0xff]);
      this.key = aeadEncrypt(this.key, rn, new Uint8Array(0), new Uint8Array(32)).slice(0, 32);
    }
    this.packetCounter++;
    return { ret, nonce };
  }
}

export class FSChaCha20 {
  key: Uint8Array;
  blockCounter = 0;
  chunkCounter = 0;
  keystream = new Uint8Array(0);
  constructor(k: Uint8Array) {
    this.key = k;
  }
  private bytes(n: number) {
    while (this.keystream.length < n) {
      const nonce = new Uint8Array(12);
      nonce.set(u64le(Math.floor(this.chunkCounter / REKEY_INTERVAL)), 4);
      this.keystream = cat(this.keystream, chachaBlock(this.key, nonce, this.blockCounter));
      this.blockCounter++;
    }
    const r = this.keystream.slice(0, n);
    this.keystream = this.keystream.slice(n);
    return r;
  }
  crypt(chunk: Uint8Array) {
    const ks = this.bytes(chunk.length);
    const out = chunk.map((b, i) => b ^ ks[i]);
    if ((this.chunkCounter + 1) % REKEY_INTERVAL === 0) {
      this.key = this.bytes(32);
      this.blockCounter = 0;
    }
    this.chunkCounter++;
    return out;
  }
}

export interface Packet {
  /** encrypted 3-byte length, then AEAD ciphertext (header ‖ contents) and tag */
  bytes: Uint8Array;
  lenPlain: Uint8Array;
  rekeysP: number;
  rekeysL: number;
  nonce: Uint8Array;
}

/**
 * Send `idx` empty packets first (as bip-0324/run_test_vectors.py does), then
 * v2_enc_packet(contents, aad, ignore) with the sending direction's L and P keys.
 */
export function encodeAfter(
  L: Uint8Array,
  Pk: Uint8Array,
  idx: number,
  contents: Uint8Array,
  aad: Uint8Array,
  ignore: boolean
): Packet {
  const sendL = new FSChaCha20(L);
  const sendP = new FSChaCha20Poly1305(Pk);
  for (let i = 0; i < idx; i++) {
    sendP.encrypt(new Uint8Array(0), new Uint8Array([0]));
    sendL.crypt(new Uint8Array(3));
  }
  const rekeysP = Math.floor(sendP.packetCounter / REKEY_INTERVAL);
  const rekeysL = Math.floor(sendL.chunkCounter / REKEY_INTERVAL);
  const n = contents.length;
  const lenPlain = new Uint8Array([n & 255, (n >>> 8) & 255, (n >>> 16) & 255]);
  const { ret, nonce } = sendP.encrypt(aad, cat(new Uint8Array([ignore ? 0x80 : 0]), contents));
  const encLen = sendL.crypt(lenPlain);
  return { bytes: cat(encLen, ret), lenPlain, rekeysP, rekeysL, nonce };
}
