/**
 * Bitcoin address decoding for /tools/address-parser/ and the paste box on
 * /tools/.
 *
 *  - Base58Check: version byte + 20-byte hash + 4-byte checksum
 *    (first 4 bytes of SHA256d of the first 21 bytes).
 *  - SegWit: BIP 173 (Bech32) and BIP 350 (Bech32m) via the decoder that
 *    the bech32 doc page already uses (src/components/doc/Bp3Bech32.ts):
 *    v0 must be Bech32 with a 20- or 32-byte program, v1–16 must be Bech32m
 *    with a 2–40-byte program.
 *
 * Everything is synchronous so the same code runs in vitest and the browser.
 */
import { decodeSegwit } from '@/components/doc/Bp3Bech32';
import { segwitAddress } from '@/lib/btc-keys';
import { bytesToHex, hexToBytes, sha256dSync } from '@/lib/sha256';

export const B58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export type AddrType = 'p2pkh' | 'p2sh' | 'p2wpkh' | 'p2wsh' | 'p2tr' | 'p2a' | 'witness-unknown';
export type Net = 'mainnet' | 'testnet' | 'regtest';

export interface AddressInfo {
  address: string;
  encoding: 'Base58Check' | 'Bech32' | 'Bech32m';
  network: Net;
  networkLabel: string;
  type: AddrType;
  typeLabel: string;
  /** Base58: the version byte; SegWit: undefined */
  versionByte?: number;
  witnessVersion?: number;
  /** hash160 (Base58) or witness program (SegWit), hex */
  program: string;
  programLength: number;
  scriptPubKey: string;
  asm: string;
  notes: string[];
  doc: { href: string; label: string };
}

export type AddressResult =
  | { ok: true; info: AddressInfo }
  | { ok: false; error: string; kind: 'checksum' | 'format' | 'private-key' | 'unknown' };

const TYPE_LABEL: Record<AddrType, string> = {
  p2pkh: 'P2PKH（傳統地址）',
  p2sh: 'P2SH（腳本雜湊）',
  p2wpkh: 'P2WPKH（原生 SegWit，單一公鑰）',
  p2wsh: 'P2WSH（原生 SegWit，腳本）',
  p2tr: 'P2TR（Taproot）',
  p2a: 'P2A（Pay-to-Anchor 錨點輸出）',
  'witness-unknown': '尚未定義的見證程式',
};

const TYPE_DOC: Record<AddrType, { href: string; label: string }> = {
  p2pkh: { href: '/tech/bitcoin-core/addresses/', label: '地址格式' },
  p2sh: { href: '/tech/bitcoin-core/scriptpubkey-types/', label: '輸出腳本類型' },
  p2wpkh: { href: '/tech/bitcoin-core/segwit/', label: '隔離見證（SegWit）' },
  p2wsh: { href: '/tech/bitcoin-core/segwit/', label: '隔離見證（SegWit）' },
  p2tr: { href: '/tech/bitcoin-core/taproot/', label: 'Taproot' },
  p2a: { href: '/tech/bitcoin-core/pay-to-anchor/', label: 'Pay-to-Anchor' },
  'witness-unknown': { href: '/tech/bitcoin-core/witness-program/', label: '見證程式' },
};

const NET_LABEL_B58: Record<Net, string> = {
  mainnet: '主網（mainnet）',
  testnet: '測試網路（testnet3、testnet4、signet、regtest 共用這個前綴）',
  regtest: 'regtest',
};
const NET_LABEL_HRP: Record<string, [Net, string]> = {
  bc: ['mainnet', '主網（mainnet）'],
  tb: ['testnet', '測試網路（testnet3、testnet4、signet 共用 tb）'],
  bcrt: ['regtest', 'regtest（本機回歸測試網路）'],
};

/** P2A anchor: OP_1 <0x4e73> (Bitcoin Core 28, policy only). */
export const P2A_PROGRAM = '4e73';

/* ---------------- Base58 ---------------- */

export function base58Decode(
  s: string
): { ok: true; bytes: Uint8Array } | { ok: false; error: string } {
  let n = 0n;
  for (let i = 0; i < s.length; i++) {
    const v = B58_ALPHABET.indexOf(s[i]);
    if (v < 0)
      return {
        ok: false,
        error: `第 ${i + 1} 個字元「${s[i]}」不是 Base58 字元（Base58 不含 0、O、I、l）。`,
      };
    n = n * 58n + BigInt(v);
  }
  let hex = n === 0n ? '' : n.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  let zeros = 0;
  while (zeros < s.length && s[zeros] === '1') zeros++;
  const body = hexToBytes(hex);
  const out = new Uint8Array(zeros + body.length);
  out.set(body, zeros);
  return { ok: true, bytes: out };
}

export function base58Encode(b: Uint8Array): string {
  let n = BigInt('0x' + (bytesToHex(b) || '0'));
  let s = '';
  while (n > 0n) {
    s = B58_ALPHABET[Number(n % 58n)] + s;
    n /= 58n;
  }
  for (const v of b) {
    if (v !== 0) break;
    s = '1' + s;
  }
  return s;
}

export function base58CheckEncode(payload: Uint8Array): string {
  const sum = sha256dSync(payload).slice(0, 4);
  const all = new Uint8Array(payload.length + 4);
  all.set(payload);
  all.set(sum, payload.length);
  return base58Encode(all);
}

/** Decode Base58Check and verify its checksum. */
export function base58CheckDecode(
  s: string
):
  | { ok: true; version: number; payload: Uint8Array }
  | { ok: false; error: string; checksum?: boolean } {
  const r = base58Decode(s);
  if (!r.ok) return r;
  const b = r.bytes;
  if (b.length < 5) return { ok: false, error: `解碼後只有 ${b.length} 個位元組，太短。` };
  const body = b.slice(0, -4);
  const want = sha256dSync(body).slice(0, 4);
  const got = b.slice(-4);
  if (bytesToHex(want) !== bytesToHex(got))
    return {
      ok: false,
      checksum: true,
      error: `校驗碼錯誤：可能打錯字。最後 4 個位元組是 ${bytesToHex(got)}，依前面內容算出的應該是 ${bytesToHex(want)}。`,
    };
  return { ok: true, version: body[0], payload: body.slice(1) };
}

/* ---------------- scriptPubKey helpers ---------------- */

const push = (hex: string) => (hex.length / 2).toString(16).padStart(2, '0') + hex;

export function witnessScript(version: number, programHex: string): string {
  const op = version === 0 ? '00' : (0x50 + version).toString(16);
  return op + push(programHex);
}

export function witnessAsm(version: number, programHex: string): string {
  return `${version === 0 ? 'OP_0' : `OP_${version}`} ${programHex}`;
}

function classifyWitness(version: number, len: number, programHex: string): AddrType {
  if (version === 0) return len === 20 ? 'p2wpkh' : 'p2wsh';
  if (version === 1 && len === 32) return 'p2tr';
  if (version === 1 && programHex === P2A_PROGRAM) return 'p2a';
  return 'witness-unknown';
}

/* ---------------- main entry ---------------- */

const looksSegwit = (s: string) => /^(bc|tb|bcrt)1/i.test(s);

/** Does this string at least look like an address (before any checksum check)? */
export function looksLikeAddress(s: string): boolean {
  const t = s.trim();
  if (looksSegwit(t)) return t.length >= 14 && t.length <= 90;
  return /^[13mn2][1-9A-HJ-NP-Za-km-z]{25,34}$/.test(t);
}

export function decodeAddress(input: string): AddressResult {
  const s = input.trim();
  if (!s) return { ok: false, kind: 'format', error: '請輸入地址。' };

  if (looksSegwit(s)) return decodeSegwitAddress(s);

  const r = base58CheckDecode(s);
  const bech = s.match(/^([a-z0-9]{1,83})1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{6,}$/i);
  if (!r.ok && bech && (s === s.toLowerCase() || s === s.toUpperCase())) {
    const hrp = bech[1].toLowerCase();
    const hint = /^ln/.test(hrp)
      ? '以 ln 開頭的是閃電網路發票或 LNURL，不是鏈上地址。'
      : /^(npub|nsec|note|nprofile|nevent|naddr)$/.test(hrp)
        ? '這是 Nostr 的 NIP-19 識別碼。'
        : hrp === 'ltc'
          ? '這是萊特幣（Litecoin）的地址。'
          : '';
    return {
      ok: false,
      kind: 'format',
      error: `這是 bech32 格式的字串，但前綴「${hrp}」不是比特幣地址的前綴（主網 bc、測試網路 tb、regtest bcrt）。${hint}`,
    };
  }
  if (!r.ok) {
    return { ok: false, kind: r.checksum ? 'checksum' : 'format', error: r.error };
  }
  const { version, payload } = r;
  if (version === 0x80 || version === 0xef)
    return {
      ok: false,
      kind: 'private-key',
      error:
        '這是 WIF 格式的私鑰，不是地址。持有它的人可以花掉對應的幣：不要貼到任何網站，也不要傳給任何人。',
    };
  const known: Record<number, [AddrType, Net]> = {
    0x00: ['p2pkh', 'mainnet'],
    0x05: ['p2sh', 'mainnet'],
    0x6f: ['p2pkh', 'testnet'],
    0xc4: ['p2sh', 'testnet'],
  };
  const k = known[version];
  if (!k)
    return {
      ok: false,
      kind: 'unknown',
      error: `Base58Check 校驗碼正確，但版本位元組 0x${version.toString(16).padStart(2, '0')} 不是比特幣地址的版本（主網 0x00 / 0x05，測試網路 0x6f / 0xc4）。`,
    };
  if (payload.length !== 20)
    return {
      ok: false,
      kind: 'format',
      error: `版本位元組之後有 ${payload.length} 個位元組，地址應該剛好是 20 個位元組的雜湊。`,
    };
  const [type, network] = k;
  const h = bytesToHex(payload);
  const spk = type === 'p2pkh' ? `76a914${h}88ac` : `a914${h}87`;
  const asm =
    type === 'p2pkh'
      ? `OP_DUP OP_HASH160 ${h} OP_EQUALVERIFY OP_CHECKSIG`
      : `OP_HASH160 ${h} OP_EQUAL`;
  const notes =
    type === 'p2pkh'
      ? ['20 位元組是公鑰的 HASH160（SHA-256 再 RIPEMD-160）。']
      : [
          '20 位元組是贖回腳本的 HASH160。光看地址分不出裡面是多簽、包裝過的 SegWit（P2SH-P2WPKH），還是其他腳本。',
        ];
  return {
    ok: true,
    info: {
      address: s,
      encoding: 'Base58Check',
      network,
      networkLabel: NET_LABEL_B58[network],
      type,
      typeLabel: TYPE_LABEL[type],
      versionByte: version,
      program: h,
      programLength: 20,
      scriptPubKey: spk,
      asm,
      notes,
      doc: TYPE_DOC[type],
    },
  };
}

function decodeSegwitAddress(s: string): AddressResult {
  const lower = s.toLowerCase();
  const hrp = lower.slice(0, lower.lastIndexOf('1'));
  if (!(hrp in NET_LABEL_HRP))
    return {
      ok: false,
      kind: 'format',
      error: `前綴（HRP）是「${hrp}」：比特幣主網是 bc，測試網路是 tb，regtest 是 bcrt。`,
    };
  const r = decodeSegwit(s, '350', ['bc', 'tb', 'bcrt']);
  if (!r.ok) {
    const isChecksum =
      (r.rule === '350:56–57' || r.rule === '173:148–149') && r.d && r.d.enc === null;
    if (isChecksum)
      return {
        ok: false,
        kind: 'checksum',
        error:
          '校驗碼錯誤：可能打錯字。Bech32 / Bech32m 的最後 6 個字元是校驗碼，任何一個字元抄錯都會讓它對不上。',
      };
    if (r.rule === '350:115')
      return {
        ok: false,
        kind: 'checksum',
        error: `${r.error}（BIP 350：見證版本 0 用 Bech32，版本 1 以上用 Bech32m。）`,
      };
    return { ok: false, kind: 'format', error: r.error };
  }
  const { version, program } = r.s;
  const progHex = program.map((b) => b.toString(16).padStart(2, '0')).join('');
  const type = classifyWitness(version, program.length, progHex);
  const [network, networkLabel] = NET_LABEL_HRP[r.s.hrp];
  const notes: string[] = [];
  if (type === 'p2wpkh') notes.push('20 位元組的見證程式是公鑰的 HASH160。');
  if (type === 'p2wsh')
    notes.push('32 位元組的見證程式是見證腳本的 SHA-256（單次，不是 HASH160）。');
  if (type === 'p2tr')
    notes.push(
      '32 位元組的見證程式是 x-only 的 Taproot 輸出公鑰 Q（內部公鑰 P 加上腳本樹的調整值）。'
    );
  if (type === 'p2a')
    notes.push(
      '固定的錨點輸出，任何人都能花，用來讓第三方以 CPFP 加速交易。Bitcoin Core 28.0 起把它當成標準輸出轉發；它是政策規則，不是共識規則。'
    );
  if (type === 'witness-unknown')
    notes.push(
      `見證版本 ${version}、${program.length} 位元組的程式目前沒有任何共識意義：送到這裡的幣任何人都能花。錢包不該付款到這種地址，除非未來的軟分叉定義了它。`
    );
  return {
    ok: true,
    info: {
      address: s,
      encoding: r.s.enc === 'bech32' ? 'Bech32' : 'Bech32m',
      network,
      networkLabel,
      type,
      typeLabel: type === 'witness-unknown' ? `見證版本 ${version}（尚未定義）` : TYPE_LABEL[type],
      witnessVersion: version,
      program: progHex,
      programLength: program.length,
      scriptPubKey: r.s.spk,
      asm: witnessAsm(version, progHex),
      notes,
      doc: TYPE_DOC[type],
    },
  };
}

/* ---------------- scriptPubKey → address (for the tx decoder) ---------------- */

export function addressFromScript(spkHex: string, net: Net = 'mainnet'): string | null {
  const h = spkHex.toLowerCase();
  const hrp = net === 'mainnet' ? 'bc' : net === 'testnet' ? 'tb' : 'bcrt';
  let m = h.match(/^76a914([0-9a-f]{40})88ac$/);
  if (m) return base58CheckEncode(hexToBytes((net === 'mainnet' ? '00' : '6f') + m[1]));
  m = h.match(/^a914([0-9a-f]{40})87$/);
  if (m) return base58CheckEncode(hexToBytes((net === 'mainnet' ? '05' : 'c4') + m[1]));
  // witness: OP_0 / OP_1..OP_16 followed by a single 2–40-byte push
  const op = parseInt(h.slice(0, 2), 16);
  const len = parseInt(h.slice(2, 4), 16);
  if (
    (op === 0 || (op >= 0x51 && op <= 0x60)) &&
    len >= 2 &&
    len <= 40 &&
    h.length === 4 + len * 2
  ) {
    const version = op === 0 ? 0 : op - 0x50;
    if (version === 0 && len !== 20 && len !== 32) return null;
    return segwitAddress(hrp, version, hexToBytes(h.slice(4)));
  }
  return null;
}
