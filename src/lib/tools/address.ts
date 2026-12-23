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
import { decodeSegwit, visible } from '@/components/doc/Bp3Bech32';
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

/**
 * Where the typo probably is. Positions only: the decoder never proposes a
 * replacement character or a "fixed" address, because a corrected address can
 * be a valid address that belongs to someone else.
 */
export interface AddressDiagnosis {
  /** The trimmed input exactly as typed (never altered). */
  input: string;
  /** 0-based indexes into `input` to highlight. */
  positions: number[];
  /**
   *  - checksum: Bech32/Bech32m checksum fails; `positions` are the located
   *    substitution errors (empty when they can't be located).
   *  - invalid-char: characters that can't appear there.
   *  - mixed-case: characters whose case differs from the rest.
   *  - length: too short or too long; no positions.
   *  - base58-checksum: Base58Check can't locate errors; no positions.
   */
  cause: 'checksum' | 'invalid-char' | 'mixed-case' | 'length' | 'base58-checksum';
}

export type AddressResult =
  | { ok: true; info: AddressInfo }
  | {
      ok: false;
      error: string;
      kind: 'checksum' | 'format' | 'private-key' | 'unknown';
      diagnosis?: AddressDiagnosis;
    };

/** Shown whenever we point at characters: never guess a fix. */
export const RECOPY_ADVICE = '這幾個位置可能打錯了；請回到原始來源重新複製，不要自己猜著改';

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
  // Don't print the recomputed checksum: it would hand out a "fix".
  if (bytesToHex(want) !== bytesToHex(got))
    return {
      ok: false,
      checksum: true,
      error:
        '檢查碼錯誤：可能打錯字。Base58Check 的檢查碼只能告訴你「有錯」，無法指出是哪個位置打錯；請回到原始來源重新複製，不要自己猜著改。',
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

/* ---------------- Bech32 error location ---------------- */
/*
 * Ported from Pieter Wuille's reference error-locating decoder (MIT licence,
 * Copyright (c) 2017 Pieter Wuille), sipa/bech32 at commit
 * 7a7d7ab158db7078a333384e0e918c90dbc42917:
 *   - ecc/javascript/bech32_ecc.js: GF1024_EXP / GF1024_LOG, syndrome(),
 *     locate_errors() (tables extracted from that file by script);
 *   - ecc/javascript/segwit_addr_ecc.js: check(), the loop that tries both
 *     encodings, filters candidates by witness version / program length, and
 *     picks the one with strictly fewer errors.
 * The same code drives https://bitcoin.sipa.be/bech32/demo/demo.html.
 * The BCH code detects any 4 errors; locate_errors finds up to 2 substitution
 * errors. Like the reference, this reports positions only and never the
 * corrected characters (the reference README warns against correcting
 * addresses). Differences from segwit_addr_ecc.js check(): the 14/74 length
 * guard, the character checks and the HRP check are done by the caller
 * (decodeSegwitAddress, with an HRP-aware maximum so bcrt1 addresses of 76
 * characters are allowed), and it only runs once polymod matched neither
 * constant.
 */

export const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const BECH32_CONST = { bech32: 1, bech32m: 0x2bc830a3 } as const;

export const GF1024_EXP = [
  1, 32, 311, 139, 206, 553, 934, 180, 537, 145, 910, 131, 462, 373, 652, 927, 675, 840, 938, 308,
  235, 958, 948, 756, 1007, 979, 356, 172, 281, 124, 240, 222, 41, 23, 736, 367, 460, 309, 203, 649,
  831, 570, 454, 117, 464, 693, 392, 1010, 115, 272, 348, 667, 383, 972, 644, 671, 511, 610, 129,
  398, 818, 922, 515, 977, 292, 747, 15, 480, 386, 690, 360, 300, 1003, 851, 202, 681, 520, 689,
  264, 604, 630, 513, 913, 867, 1021, 403, 146, 1006, 1011, 83, 39, 471, 597, 854, 106, 560, 134,
  366, 492, 2, 64, 583, 278, 412, 370, 620, 321, 315, 267, 572, 262, 924, 707, 56, 567, 102, 944,
  628, 577, 470, 629, 609, 225, 766, 687, 712, 344, 539, 209, 457, 405, 82, 7, 224, 734, 920, 579,
  406, 50, 887, 381, 908, 195, 905, 99, 784, 749, 207, 521, 657, 63, 727, 696, 40, 55, 983, 484,
  258, 796, 877, 573, 294, 683, 584, 246, 30, 960, 772, 109, 720, 600, 758, 943, 404, 114, 304, 107,
  528, 433, 485, 290, 555, 998, 755, 783, 269, 764, 751, 143, 78, 903, 419, 933, 212, 361, 268, 732,
  984, 4, 128, 430, 517, 785, 717, 504, 642, 607, 534, 369, 524, 561, 166, 89, 359, 204, 617, 481,
  418, 901, 483, 482, 450, 245, 126, 176, 665, 319, 395, 914, 771, 141, 14, 448, 181, 569, 422, 773,
  77, 999, 723, 568, 390, 562, 198, 809, 250, 414, 306, 43, 87, 167, 121, 80, 71, 679, 968, 516,
  817, 1018, 371, 588, 118, 432, 453, 21, 672, 808, 218, 169, 441, 229, 638, 769, 205, 585, 214,
  297, 843, 970, 580, 374, 748, 239, 830, 538, 241, 254, 286, 156, 558, 838, 618, 385, 722, 536,
  177, 697, 8, 256, 860, 298, 811, 186, 985, 36, 439, 293, 715, 312, 363, 332, 155, 718, 408, 498,
  962, 836, 554, 966, 964, 900, 451, 213, 329, 59, 599, 790, 557, 806, 282, 28, 896, 323, 379, 844,
  810, 154, 750, 175, 377, 780, 365, 396, 882, 477, 789, 589, 86, 135, 334, 219, 137, 142, 110, 688,
  296, 875, 765, 719, 440, 197, 841, 906, 3, 96, 880, 413, 338, 859, 458, 501, 802, 410, 434, 389,
  594, 950, 692, 424, 709, 248, 478, 885, 317, 459, 469, 533, 273, 380, 940, 500, 770, 173, 313,
  331, 123, 16, 512, 945, 596, 886, 349, 699, 72, 839, 586, 182, 601, 726, 664, 287, 188, 793, 973,
  676, 936, 372, 684, 680, 552, 902, 387, 658, 95, 423, 805, 378, 876, 541, 17, 544, 646, 735, 952,
  884, 285, 252, 350, 731, 824, 730, 792, 1005, 915, 803, 442, 133, 270, 668, 415, 274, 284, 220,
  105, 592, 1014, 243, 190, 857, 394, 946, 564, 6, 192, 1001, 787, 653, 959, 916, 963, 868, 797,
  845, 778, 429, 613, 97, 848, 170, 473, 917, 995, 595, 918, 899, 291, 523, 721, 632, 961, 804, 346,
  603, 662, 223, 9, 288, 619, 417, 997, 659, 127, 144, 942, 436, 325, 443, 165, 57, 535, 337, 827,
  698, 104, 624, 705, 120, 112, 368, 556, 774, 45, 151, 846, 874, 733, 1016, 307, 11, 352, 44, 183,
  633, 993, 531, 465, 661, 191, 889, 189, 825, 762, 559, 870, 861, 266, 540, 49, 791, 525, 529, 401,
  210, 425, 741, 463, 341, 955, 788, 621, 353, 12, 384, 754, 815, 58, 631, 545, 678, 1000, 819, 954,
  820, 858, 490, 194, 937, 340, 923, 547, 742, 431, 549, 550, 582, 310, 171, 505, 674, 872, 669,
  447, 37, 407, 18, 576, 502, 834, 746, 47, 215, 265, 636, 833, 650, 863, 330, 91, 295, 651, 895,
  125, 208, 489, 162, 217, 201, 713, 376, 812, 90, 263, 956, 1012, 179, 761, 591, 22, 704, 88, 327,
  507, 738, 303, 907, 35, 343, 1019, 339, 891, 253, 382, 1004, 947, 532, 305, 75, 807, 314, 299,
  779, 397, 850, 234, 926, 643, 639, 801, 506, 706, 24, 768, 237, 894, 93, 487, 354, 108, 752, 879,
  637, 865, 957, 980, 388, 626, 641, 575, 358, 236, 862, 362, 364, 428, 581, 342, 987, 100, 1008,
  51, 855, 74, 775, 13, 416, 965, 932, 244, 94, 391, 530, 497, 930, 52, 951, 660, 159, 590, 54,
  1015, 211, 393, 978, 324, 411, 402, 178, 729, 888, 157, 526, 625, 737, 335, 251, 446, 5, 160, 153,
  654, 991, 228, 606, 566, 70, 647, 767, 655, 1023, 467, 725, 760, 623, 289, 587, 150, 878, 605,
  598, 822, 794, 941, 468, 565, 38, 503, 866, 989, 164, 25, 800, 474, 1013, 147, 974, 708, 216, 233,
  1022, 499, 994, 627, 673, 776, 493, 34, 375, 716, 472, 949, 724, 728, 856, 426, 645, 703, 200,
  745, 79, 935, 148, 814, 26, 832, 682, 616, 449, 149, 782, 301, 971, 612, 65, 615, 33, 279, 444,
  69, 743, 399, 786, 685, 648, 799, 781, 333, 187, 1017, 275, 316, 491, 226, 670, 479, 853, 10, 320,
  283, 60, 695, 456, 437, 357, 140, 46, 247, 62, 759, 911, 163, 249, 510, 578, 438, 261, 1020, 435,
  421, 869, 829, 634, 897, 355, 76, 967, 996, 691, 328, 27, 864, 925, 739, 271, 700, 168, 409, 466,
  757, 975, 740, 495, 98, 816, 986, 68, 711, 184, 921, 611, 161, 185, 953, 852, 42, 119, 400, 242,
  158, 622, 257, 892, 29, 928, 116, 496, 898, 259, 828, 602, 694, 488, 130, 494, 66, 519, 849, 138,
  238, 798, 813, 122, 48, 823, 826, 666, 351, 763, 527, 593, 982, 452, 53, 919, 931, 20, 640, 543,
  81, 103, 912, 835, 714, 280, 92, 455, 85, 231, 574, 326, 475, 981, 420, 837, 522, 753, 847, 842,
  1002, 883, 509, 546, 710, 152, 686, 744, 111, 656, 31, 992, 563, 230, 542, 113, 336, 795, 909,
  227, 702, 232, 990, 196, 873, 701, 136, 174, 345, 571, 486, 322, 347, 635, 929, 84, 199, 777, 461,
  277, 508, 514, 1009, 19, 608, 193, 969, 548, 518, 881, 445, 101, 976, 260, 988, 132, 302, 939,
  276, 476, 821, 890, 221, 73, 871, 893, 61, 663, 255, 318, 427, 677, 904, 67, 551, 614,
];
export const GF1024_LOG = [
  -1, 0, 99, 363, 198, 726, 462, 132, 297, 495, 825, 528, 561, 693, 231, 66, 396, 429, 594, 990,
  924, 264, 627, 33, 660, 759, 792, 858, 330, 891, 165, 957, 1, 804, 775, 635, 304, 592, 754, 90,
  153, 32, 883, 248, 530, 521, 834, 599, 911, 547, 138, 689, 703, 921, 708, 154, 113, 508, 565, 324,
  828, 1013, 836, 150, 100, 802, 903, 1020, 874, 807, 734, 253, 403, 1010, 691, 646, 853, 237, 189,
  788, 252, 927, 131, 89, 982, 935, 347, 249, 629, 212, 620, 607, 933, 664, 698, 423, 364, 476, 871,
  144, 687, 998, 115, 928, 513, 453, 94, 176, 667, 168, 353, 955, 517, 962, 174, 48, 893, 43, 261,
  884, 516, 251, 910, 395, 29, 611, 223, 501, 199, 58, 901, 11, 1002, 446, 96, 348, 973, 351, 906,
  3, 833, 230, 352, 188, 502, 9, 86, 763, 790, 797, 745, 522, 952, 728, 336, 311, 288, 719, 887,
  706, 727, 879, 614, 839, 758, 507, 211, 250, 864, 268, 478, 586, 27, 392, 974, 338, 224, 295, 716,
  624, 7, 233, 406, 531, 876, 880, 302, 816, 411, 539, 457, 537, 463, 992, 575, 142, 970, 360, 243,
  983, 786, 616, 74, 38, 214, 273, 4, 147, 612, 128, 552, 710, 193, 322, 275, 600, 766, 615, 267,
  350, 452, 1009, 31, 494, 133, 122, 821, 966, 731, 270, 960, 936, 968, 767, 653, 20, 679, 662, 907,
  282, 30, 285, 886, 456, 697, 222, 164, 835, 380, 840, 245, 724, 436, 640, 286, 1015, 298, 889,
  157, 896, 1000, 844, 110, 621, 78, 601, 545, 108, 195, 185, 447, 862, 49, 387, 450, 818, 1005,
  986, 102, 805, 932, 28, 329, 827, 451, 435, 287, 410, 496, 743, 180, 485, 64, 306, 161, 608, 355,
  276, 300, 649, 71, 799, 1003, 633, 175, 645, 247, 527, 19, 37, 585, 2, 308, 393, 648, 107, 819,
  383, 1016, 226, 826, 106, 978, 332, 713, 505, 938, 630, 857, 323, 606, 394, 310, 815, 349, 723,
  963, 510, 367, 638, 577, 556, 685, 636, 126, 975, 491, 979, 50, 401, 437, 915, 529, 560, 666, 852,
  26, 832, 678, 213, 70, 194, 681, 309, 682, 341, 97, 35, 518, 208, 104, 259, 416, 13, 280, 776,
  618, 339, 426, 333, 388, 140, 641, 52, 562, 292, 68, 421, 674, 374, 241, 699, 46, 711, 459, 227,
  342, 651, 59, 809, 885, 551, 715, 85, 173, 130, 137, 593, 313, 865, 372, 714, 103, 366, 246, 449,
  694, 498, 217, 191, 941, 847, 235, 424, 378, 553, 783, 1017, 683, 474, 200, 581, 262, 178, 373,
  846, 504, 831, 843, 305, 359, 269, 445, 506, 806, 997, 725, 591, 232, 796, 221, 321, 920, 263, 42,
  934, 830, 129, 369, 384, 36, 985, 12, 555, 44, 535, 866, 739, 752, 385, 119, 91, 778, 479, 761,
  939, 1006, 344, 381, 823, 67, 216, 220, 219, 156, 179, 977, 665, 900, 613, 574, 820, 98, 774, 902,
  870, 894, 701, 314, 769, 390, 370, 596, 755, 204, 587, 658, 631, 987, 949, 841, 56, 397, 81, 988,
  62, 256, 201, 995, 904, 76, 148, 943, 486, 209, 549, 720, 917, 177, 550, 700, 534, 644, 386, 207,
  509, 294, 8, 284, 127, 546, 428, 961, 926, 430, 567, 950, 579, 994, 582, 583, 1021, 419, 5, 317,
  181, 519, 327, 289, 542, 95, 210, 242, 959, 461, 753, 733, 114, 240, 234, 41, 976, 109, 160, 937,
  677, 595, 118, 842, 136, 279, 684, 584, 101, 163, 274, 405, 744, 260, 346, 707, 626, 454, 918,
  375, 482, 399, 92, 748, 325, 170, 407, 898, 492, 79, 747, 732, 206, 991, 121, 57, 878, 801, 475,
  1022, 803, 795, 215, 291, 497, 105, 559, 888, 742, 514, 721, 675, 771, 117, 120, 80, 566, 488,
  532, 850, 980, 602, 670, 271, 656, 925, 676, 205, 655, 54, 784, 431, 735, 812, 39, 604, 609, 14,
  466, 729, 737, 956, 149, 422, 500, 705, 536, 493, 1014, 409, 225, 914, 51, 448, 590, 822, 55, 265,
  772, 588, 16, 414, 1018, 568, 254, 418, 75, 794, 162, 417, 811, 953, 124, 354, 77, 69, 856, 377,
  45, 899, 829, 152, 296, 512, 402, 863, 972, 967, 785, 628, 515, 659, 112, 765, 379, 951, 875, 125,
  617, 931, 307, 777, 203, 312, 358, 169, 487, 293, 239, 780, 740, 408, 151, 781, 717, 440, 438,
  196, 525, 134, 432, 34, 722, 632, 861, 869, 554, 580, 808, 954, 787, 598, 65, 281, 146, 337, 187,
  668, 944, 563, 183, 23, 867, 171, 837, 741, 625, 541, 916, 186, 357, 123, 736, 661, 272, 391, 229,
  167, 236, 520, 692, 773, 984, 473, 650, 340, 814, 798, 184, 145, 202, 810, 465, 558, 345, 326,
  548, 441, 412, 750, 964, 158, 471, 908, 813, 760, 657, 371, 444, 490, 425, 328, 647, 266, 244,
  335, 301, 619, 909, 791, 564, 872, 257, 60, 570, 572, 1007, 749, 912, 439, 540, 913, 511, 897,
  849, 283, 40, 793, 603, 597, 930, 316, 942, 290, 404, 17, 361, 946, 277, 334, 472, 523, 945, 477,
  905, 652, 73, 882, 824, 93, 690, 782, 458, 573, 368, 299, 544, 680, 605, 859, 671, 756, 83, 470,
  848, 543, 1011, 589, 971, 524, 356, 427, 159, 746, 669, 365, 996, 343, 948, 434, 382, 400, 139,
  718, 538, 1008, 639, 890, 1012, 663, 610, 331, 851, 895, 484, 320, 218, 420, 190, 1019, 143, 362,
  634, 141, 965, 10, 838, 929, 82, 228, 443, 468, 480, 483, 922, 135, 877, 61, 578, 111, 860, 654,
  15, 892, 981, 702, 923, 696, 192, 6, 789, 415, 576, 18, 1004, 389, 751, 503, 172, 116, 398, 460,
  643, 22, 779, 376, 704, 433, 881, 571, 557, 622, 672, 21, 467, 166, 489, 315, 469, 319, 695, 318,
  854, 255, 993, 278, 800, 53, 413, 764, 868, 999, 63, 712, 25, 673, 940, 919, 155, 197, 303, 873,
  686, 1001, 757, 969, 730, 958, 533, 770, 481, 855, 499, 182, 238, 569, 464, 947, 72, 642, 442, 87,
  24, 688, 989, 47, 88, 623, 762, 455, 709, 526, 817, 258, 637, 845, 84, 768, 738,
];
/** syndrome() constants for residue bits 5..29, in order. */
const SYNDROME_K = [
  0x3d0195bd, 0x2a932b53, 0x072653af, 0x0cdc067e, 0x19ac89f5, 0x15922369, 0x29b443f2, 0x03f826ed,
  0x0574c8fa, 0x087935dd, 0x2c6dcf4f, 0x0acfbfbe, 0x158bfa75, 0x2993d5e3, 0x03b70fc6, 0x051e8fd6,
  0x08b99aa5, 0x1167b06a, 0x205f60d4, 0x12aae581, 0x04296874, 0x0846f4c1, 0x108d4d82, 0x210ebf04,
  0x1299fb28,
];

function syndrome(residue: number): number {
  const low = residue & 0x1f;
  let syn = low ^ (low << 10) ^ (low << 20);
  for (let i = 0; i < SYNDROME_K.length; i++) if ((residue >> (i + 5)) & 1) syn ^= SYNDROME_K[i];
  return syn;
}

/**
 * bech32_ecc.js locate_errors(): positions counted from the END of the data
 * part (0 = last checksum character); [] when nothing can be located.
 */
export function locateErrors(residue: number, length: number): number[] {
  if (residue === 0) return [];
  const syn = syndrome(residue);
  const s0 = syn & 0x3ff;
  const s1 = (syn >> 10) & 0x3ff;
  const s2 = syn >> 20;
  const l_s0 = GF1024_LOG[s0];
  const l_s1 = GF1024_LOG[s1];
  const l_s2 = GF1024_LOG[s2];
  if (l_s0 !== -1 && l_s1 !== -1 && l_s2 !== -1 && (2 * l_s1 - l_s2 - l_s0 + 2046) % 1023 === 0) {
    const p1 = (l_s1 - l_s0 + 1023) % 1023;
    if (p1 >= length) return [];
    const l_e1 = l_s0 + (1023 - 997) * p1;
    if (l_e1 % 33) return [];
    return [p1];
  }
  for (let p1 = 0; p1 < length; p1++) {
    const s2_s1p1 = s2 ^ (s1 === 0 ? 0 : GF1024_EXP[(l_s1 + p1) % 1023]);
    if (s2_s1p1 === 0) continue;
    const s1_s0p1 = s1 ^ (s0 === 0 ? 0 : GF1024_EXP[(l_s0 + p1) % 1023]);
    if (s1_s0p1 === 0) continue;
    const l_s1_s0p1 = GF1024_LOG[s1_s0p1];
    const p2 = (GF1024_LOG[s2_s1p1] - l_s1_s0p1 + 1023) % 1023;
    if (p2 >= length || p1 === p2) continue;
    const s1_s0p2 = s1 ^ (s0 === 0 ? 0 : GF1024_EXP[(l_s0 + p2) % 1023]);
    if (s1_s0p2 === 0) continue;
    const inv_p1_p2 = 1023 - GF1024_LOG[GF1024_EXP[p1] ^ GF1024_EXP[p2]];
    const l_e2 = l_s1_s0p1 + inv_p1_p2 + (1023 - 997) * p2;
    if (l_e2 % 33) continue;
    const l_e1 = GF1024_LOG[s1_s0p2] + inv_p1_p2 + (1023 - 997) * p1;
    if (l_e1 % 33) continue;
    return p1 < p2 ? [p1, p2] : [p2, p1];
  }
  return [];
}

/**
 * segwit_addr_ecc.js check(), checksum branch. `data` is the 5-bit data part
 * including the checksum, `pm` its polymod (matching neither constant).
 * Returns 0-based indexes into the address string, or [] when no single
 * candidate wins.
 */
export function locateSegwitErrors(addrLength: number, data: number[], pm: number): number[] {
  const eposs: number[][] = [];
  for (const enc of ['bech32', 'bech32m'] as const) {
    const residue = pm ^ BECH32_CONST[enc];
    if (residue === 0) continue;
    const epos = locateErrors(residue, data.length);
    if (epos.length === 0) continue; // data_pattern: null
    const pattern = data.map((v, pos) => (epos.includes(data.length - 1 - pos) ? -1 : v));
    const numbytes = ((pattern.length - 6 - 1) * 5) >> 3;
    if (pattern.length - 6 - 1 !== (((numbytes * 8 + 4) / 5) | 0)) continue;
    if (pattern[0] === 0 && enc !== 'bech32') continue;
    if (pattern[0] > 0 && pattern[0] <= 16 && enc !== 'bech32m') continue;
    if (pattern[0] > 16) continue;
    if (pattern[0] === 0 && numbytes !== 20 && numbytes !== 32) continue;
    const found: number[] = [];
    for (let i = 0; i < pattern.length; i++)
      if (pattern[i] === -1) found.push(addrLength - pattern.length + i);
    eposs.push(found);
  }
  if (eposs.length === 1) return eposs[0];
  if (eposs.length > 1) {
    eposs.sort((a, b) => a.length - b.length);
    if (eposs[0].length < eposs[1].length) return eposs[0];
  }
  return [];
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
          : /^t?sp$/.test(hrp)
            ? '這是 BIP 352 靜默支付地址：裡面是掃描公鑰與花費公鑰，付款方每次會算出不同的 Taproot 輸出，所以它不對應單一的鏈上腳本。'
            : '';
    return {
      ok: false,
      kind: 'format',
      error: `這是 bech32 格式的字串，但前綴「${hrp}」不是比特幣地址的前綴（主網 bc、測試網路 tb、regtest bcrt）。${hint}`,
    };
  }
  if (!r.ok) {
    if (r.checksum)
      return {
        ok: false,
        kind: 'checksum',
        error: r.error,
        diagnosis: { input: s, positions: [], cause: 'base58-checksum' },
      };
    const bad = s.split('').flatMap((c, i) => (B58_ALPHABET.includes(c) ? [] : [i]));
    // Only point at characters when it looks like a Base58 address at all;
    // a pasted txid or sentence keeps the plain first-character message.
    if (bad.length && /^[13mn2]/.test(s) && s.length >= 25 && s.length <= 35)
      return {
        ok: false,
        kind: 'format',
        error: `${listPositions(s, bad)}不是 Base58 字元（Base58 不含 0、O、I、l）。${RECOPY_ADVICE}。`,
        diagnosis: { input: s, positions: bad, cause: 'invalid-char' },
      };
    return { ok: false, kind: 'format', error: r.error };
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
      error: `Base58Check 檢查碼正確，但版本位元組 0x${version.toString(16).padStart(2, '0')} 不是比特幣地址的版本（主網 0x00 / 0x05，測試網路 0x6f / 0xc4）。`,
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

/** 「第 3、17 個字元（「x」、「y」）」 — 1-based, as in the other messages. */
function listPositions(s: string, pos: number[]): string {
  const nums = pos.map((p) => p + 1).join('、');
  const chars = pos.map((p) => `「${visible(s[p])}」`).join('、');
  return `第 ${nums} 個字元（${chars}）`;
}

function decodeSegwitAddress(s: string): AddressResult {
  // looksSegwit() guarantees one of these prefixes; take the HRP from it, not
  // from lastIndexOf('1'), so a stray 1 in the data part is an invalid char.
  const hrp = s.match(/^(bc|tb|bcrt)1/i)![1].toLowerCase();
  const fail = (
    kind: 'checksum' | 'format',
    error: string,
    cause: AddressDiagnosis['cause'],
    positions: number[] = []
  ): AddressResult => ({ ok: false, kind, error, diagnosis: { input: s, positions, cause } });

  const nonAscii = s.split('').flatMap((c, i) => {
    const n = c.charCodeAt(0);
    return n < 33 || n > 126 ? [i] : [];
  });
  if (nonAscii.length)
    return fail(
      'format',
      `${listPositions(s, nonAscii)}是空白、控制字元或非 ASCII 字元，地址裡不會出現。${RECOPY_ADVICE}。`,
      'invalid-char',
      nonAscii
    );

  const lowerAt = s.split('').flatMap((c, i) => (c >= 'a' && c <= 'z' ? [i] : []));
  const upperAt = s.split('').flatMap((c, i) => (c >= 'A' && c <= 'Z' ? [i] : []));
  if (lowerAt.length && upperAt.length) {
    // Point at the minority case (uppercase on a tie).
    const odd = upperAt.length <= lowerAt.length ? upperAt : lowerAt;
    return fail(
      'format',
      `大小寫混用：Bech32 / Bech32m 地址必須全部小寫或全部大寫，${listPositions(s, odd)}和其他字元的大小寫不同。${RECOPY_ADVICE}。`,
      'mixed-case',
      odd
    );
  }

  const lower = s.toLowerCase();
  const dataAt = hrp.length + 1;
  const badChar = lower
    .split('')
    .map((c, i) => [c, i] as const)
    .filter(([c, i]) => i >= dataAt && !BECH32_CHARSET.includes(c))
    .map(([, i]) => i);
  if (badChar.length)
    return fail(
      'format',
      `${listPositions(s, badChar)}不在 Bech32 字元集內：分隔符「1」之後不會出現 1、b、i、o。${RECOPY_ADVICE}。`,
      'invalid-char',
      badChar
    );

  // HRP + "1" + version (1) + program 2–40 bytes (4–64 chars) + checksum (6).
  const minLen = hrp.length + 12;
  const maxLen = hrp.length + 72;
  if (s.length < minLen || s.length > maxLen)
    return fail(
      'format',
      `長度無效：${hrp} 開頭的地址應該有 ${minLen}–${maxLen} 個字元，這裡有 ${s.length} 個。可能少打或多打了字元；請回到原始來源重新複製。`,
      'length'
    );

  const r = decodeSegwit(s, '350', ['bc', 'tb', 'bcrt']);
  if (!r.ok) {
    if ((r.rule === '350:56–57' || r.rule === '173:148–149') && r.d && r.d.enc === null) {
      const pos = locateSegwitErrors(s.length, r.d.data, r.d.pm);
      if (pos.length)
        return fail(
          'checksum',
          `檢查碼錯誤：${listPositions(s, pos)}對不上。${RECOPY_ADVICE}。`,
          'checksum',
          pos
        );
      return fail(
        'checksum',
        '檢查碼錯誤：可能打錯字，但找不出是哪幾個位置（可能錯了 3 個以上的字元，或是少打、多打了字元）。請回到原始來源重新複製，不要自己猜著改。',
        'checksum'
      );
    }
    if (r.rule === '350:115' && r.d) {
      const v = r.d.data[0];
      const name = (e: string | null) => (e === 'bech32' ? 'Bech32' : 'Bech32m');
      return {
        ok: false,
        kind: 'checksum',
        error: `見證版本 ${v} 必須用 ${v === 0 ? 'Bech32' : 'Bech32m'}，這個地址的檢查碼卻是 ${name(r.d.enc)}（BIP 350：見證版本 0 用 Bech32，版本 1 以上用 Bech32m）。`,
      };
    }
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
  if (type === 'witness-unknown' && version === 2 && program.length === 32)
    notes.push(
      'BIP-360（P2MR，草案）提議把見證版本 2、32 位元組的程式定義為腳本樹的 Merkle 根，主網地址以 bc1z 開頭；這個提案尚未啟用。'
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
      doc:
        type === 'witness-unknown' && version === 2 && program.length === 32
          ? { href: '/bips/bip-0360/', label: 'BIP-360（P2MR）' }
          : TYPE_DOC[type],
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
