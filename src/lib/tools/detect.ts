/**
 * "Paste anything" detection for /tools/. Conservative on purpose: every
 * guess carries the reason it was made, and private material (WIF keys,
 * xprv, nsec, seed phrases) is never put into a link.
 */
import { base58CheckDecode, base58Decode, decodeAddress, looksLikeAddress } from './address';
import { classifyScript, cleanHex, decodeTx, SCRIPT_LABEL } from './tx';
import { addressFromScript } from './address';
import { bytesToHex } from '@/lib/sha256';

export type ToolId =
  | 'address-parser'
  | 'tx-decoder'
  | 'script-decoder'
  | 'hash-calculator'
  | 'encoding-converter'
  | 'unit-converter'
  | 'block-reward'
  | 'invoice-decoder'
  | 'psbt-inspector'
  | 'descriptor-checker';

export interface Link {
  href: string;
  label: string;
}
export interface Detection {
  kind: string;
  /** shown after 看起來像： */
  title: string;
  reason: string;
  /** best match first; empty when the site has no tool for it */
  tools: (Link & { tool: ToolId })[];
  docs: Link[];
  warning?: string;
}

export function toolHref(tool: ToolId, q: string, extra: Record<string, string> = {}, hash = true) {
  const p = new URLSearchParams({ q, ...extra }).toString();
  return `/tools/${tool}/${hash ? '#' : '?'}${p}`;
}
const T = (
  tool: ToolId,
  label: string,
  q: string,
  extra?: Record<string, string>,
  hash?: boolean
) => ({
  tool,
  label,
  href: toolHref(tool, q, extra, hash),
});

import { parseAmount } from './amount';
export { parseAmount, type Amount, type Unit } from './amount';

/* ---------------- extended keys (BIP 32 / SLIP 132) ---------------- */

const XKEYS: Record<string, [string, boolean, string]> = {
  '0488b21e': ['xpub', false, '主網，常用於 P2PKH / 描述符'],
  '049d7cb2': ['ypub', false, '主網，BIP 49（P2SH-P2WPKH）'],
  '04b24746': ['zpub', false, '主網，BIP 84（P2WPKH）'],
  '043587cf': ['tpub', false, '測試網路'],
  '044a5262': ['upub', false, '測試網路，BIP 49'],
  '045f1cf6': ['vpub', false, '測試網路，BIP 84'],
  '0488ade4': ['xprv', true, '主網'],
  '049d7878': ['yprv', true, '主網，BIP 49'],
  '04b2430c': ['zprv', true, '主網，BIP 84'],
  '04358394': ['tprv', true, '測試網路'],
  '044a4e28': ['uprv', true, '測試網路，BIP 49'],
  '045f18bc': ['vprv', true, '測試網路，BIP 84'],
};

const DOC = {
  addresses: { href: '/tech/bitcoin-core/addresses/', label: '地址格式' },
  tx: { href: '/tech/bitcoin-core/transaction/', label: '交易結構' },
  script: { href: '/tech/bitcoin-core/scriptpubkey-types/', label: '輸出腳本類型' },
  hd: { href: '/tech/bitcoin-core/hd-wallets/', label: 'HD 錢包' },
  bolt11: { href: '/tech/lightning/invoice-encoding/', label: 'BOLT 11 發票逐段解碼' },
  bolt11b: { href: '/tech/lightning/bolt-invoice/', label: '發票格式' },
  bolt12: { href: '/tech/lightning/bolt12-offers/', label: 'BOLT 12 Offers' },
  lnurl: { href: '/tech/lightning/lnurl/', label: 'LNURL' },
  lnaddr: { href: '/tech/lightning/lightning-address/', label: 'Lightning Address' },
  nip19: { href: '/tech/nostr/nip-19/', label: 'NIP-19：bech32 編碼的實體' },
  backup: { href: '/tech/bitcoin-core/backup-recovery/', label: '備份與復原' },
  wtxid: { href: '/tech/bitcoin-core/wtxid/', label: 'txid 與 wtxid' },
  subsidy: { href: '/tech/bitcoin-core/block-subsidy/', label: '區塊補貼' },
  psbt: { href: '/tech/bitcoin-core/psbt/', label: 'PSBT' },
  descriptors: { href: '/tech/bitcoin-core/descriptors/', label: '輸出描述符' },
  hash: { href: '/learn/intermediate/keys-and-addresses/', label: '金鑰與地址：雜湊怎麼用' },
};

const PRIVATE =
  '這是私密資料：持有它的人可以花掉你的幣。不要貼到任何網站（包括這裡），也不要傳給任何人。本頁沒有把它送出，也不會產生含有它的連結。';

/** Today's height, estimated from block 981,291 (2026-12-23 08:46 UTC, mempool.space) at 10 min each. */
export function estimateHeight(now = Date.now()) {
  return 981_291 + Math.max(0, Math.floor((now - Date.UTC(2026, 11, 23, 8, 46)) / 600_000));
}

/** The last block with a subsidy (halving 33 starts at 6,930,000 and pays 0). */
const LAST_SUBSIDY_HEIGHT = 6_929_999;

export function detect(raw: string): Detection | null {
  let s = raw.trim();
  if (!s) return null;

  /* BIP 21 URI */
  const uri = s.match(/^bitcoin:([^?]+)(\?.*)?$/i);
  if (uri) {
    const addr = uri[1];
    const params = new URLSearchParams(uri[2]?.slice(1) ?? '');
    const amt = params.get('amount');
    const d = detect(addr);
    const extra = amt ? `，金額 ${amt} BTC` : '';
    const tools = d?.tools ?? [];
    if (amt && parseAmount(amt)) tools.push(T('unit-converter', `換算 ${amt} BTC`, `${amt} BTC`));
    return {
      kind: 'bip21',
      title: '付款 URI（BIP 21）',
      reason: `以 bitcoin: 開頭，地址是 ${addr}${extra}。${d ? d.reason : ''}`,
      tools,
      docs: d?.docs ?? [DOC.addresses],
      warning: d?.warning,
    };
  }

  /* PSBT (BIP 174 / 370): magic bytes "psbt" 0xff, in Base64 or hex */
  const packed = s.replace(/\s+/g, '');
  if (/^cHNidP[89+/][A-Za-z0-9+/]+={0,2}$/.test(packed) || /^70736274ff[0-9a-f]+$/i.test(packed))
    return {
      kind: 'psbt',
      title: '部分簽章交易（PSBT）',
      reason: `開頭是 PSBT 的識別位元組 70736274ff（${/^7073/.test(packed) ? '十六進位' : 'Base64 編碼'}）。檢視器會列出每個輸入、輸出與已有的簽章。`,
      tools: [T('psbt-inspector', '用 PSBT 檢視器拆開', packed)],
      docs: [DOC.psbt],
    };

  /* Output descriptor (BIP 380) */
  if (
    /^(pk|pkh|wpkh|sh|wsh|tr|rawtr|combo|multi|sortedmulti|addr|raw)\(.+\)(#[a-z0-9]{8})?$/.test(s)
  ) {
    // xprv/tprv or a WIF key as one of the key expressions
    const priv =
      /[xt]prv[1-9A-HJ-NP-Za-km-z]{20,}|[(,\]{][5KL9c][1-9A-HJ-NP-Za-km-z]{50,51}(?=[),}])/.test(s);
    return {
      kind: 'descriptor',
      title: priv ? '含私鑰的輸出描述符' : '輸出描述符（descriptor）',
      reason: `形如 ${s.slice(0, s.indexOf('('))}(…)：BIP 380 的輸出描述符${/#[a-z0-9]{8}$/.test(s) ? '，結尾附 8 個字元的檢查碼' : '，沒有附檢查碼'}。`,
      tools: priv ? [] : [T('descriptor-checker', '用描述符檢查器驗證', s)],
      docs: [DOC.descriptors],
      warning: priv ? PRIVATE : undefined,
    };
  }

  const lower = s.toLowerCase();

  /* Lightning */
  const ln = lower.replace(/^lightning:/, '');
  if (/^ln(bc|tb|tbs|bcrt|sb)[0-9a-z]*1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{20,}$/.test(ln))
    return {
      kind: 'bolt11',
      title: '閃電網路發票（BOLT 11）',
      reason: `以 ${ln.match(/^ln[a-z]+/)![0]} 開頭、bech32 字元集：這是 BOLT 11 發票。解碼器會拆出金額、到期時間、付款雜湊與每一段欄位。`,
      tools: [T('invoice-decoder', '閃電發票解碼器', ln)],
      docs: [DOC.bolt11, DOC.bolt11b],
    };
  if (/^lno1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/.test(ln))
    return {
      kind: 'bolt12',
      title: '閃電網路 Offer（BOLT 12）',
      reason: '以 lno1 開頭：BOLT 12 offer。本站沒有對應的解碼工具。',
      tools: [],
      docs: [DOC.bolt12],
    };
  if (/^lnurl1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/.test(ln))
    return {
      kind: 'lnurl',
      title: 'LNURL',
      reason: '以 lnurl1 開頭：bech32 編碼的網址。本站沒有對應的解碼工具。',
      tools: [],
      docs: [DOC.lnurl],
    };
  if (/^[a-z0-9._-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(lower))
    return {
      kind: 'lightning-address',
      title: 'Lightning Address 或電子郵件',
      reason: '形如 名稱@網域：可能是 Lightning Address（背後是 LNURL-pay）。本站沒有對應的工具。',
      tools: [],
      docs: [DOC.lnaddr],
    };

  /* Nostr NIP-19 */
  const nostr = lower
    .replace(/^nostr:/, '')
    .match(/^(npub|nsec|note|nprofile|nevent|naddr|nrelay)1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/);
  if (nostr) {
    const priv = nostr[1] === 'nsec';
    return {
      kind: 'nip19',
      title: priv ? 'Nostr 私鑰（nsec）' : `Nostr 識別碼（${nostr[1]}）`,
      reason: `以 ${nostr[1]}1 開頭：NIP-19 的 bech32 編碼。本站沒有 Nostr 解碼工具。`,
      tools: [],
      docs: [DOC.nip19],
      warning: priv ? PRIVATE : undefined,
    };
  }

  /* SegWit addresses */
  if (/^(bc|tb|bcrt)1/.test(lower)) {
    const r = decodeAddress(s);
    if (r.ok)
      return {
        kind: 'address',
        title: `${r.info.typeLabel} 地址`,
        reason: `前綴 ${lower.slice(0, lower.lastIndexOf('1') + 1)}、${r.info.encoding} 檢查碼正確、見證版本 ${r.info.witnessVersion}、程式 ${r.info.programLength} 位元組。`,
        tools: [T('address-parser', '用地址解析器拆開', s)],
        docs: [r.info.doc, DOC.addresses],
      };
    if (looksLikeAddress(s))
      return {
        kind: 'address-bad',
        title: 'SegWit 地址，但無法通過檢查',
        reason: r.error,
        tools: [T('address-parser', '在地址解析器裡看細節', s)],
        docs: [{ href: '/tech/bitcoin-core/bech32/', label: 'Bech32 與 Bech32m' }],
      };
  }

  /* Base58: addresses, WIF, extended keys */
  if (/^[1-9A-HJ-NP-Za-km-z]{25,120}$/.test(s) && !/^[0-9a-f]+$/i.test(s)) {
    const b = base58Decode(s);
    if (b.ok && b.bytes.length === 82) {
      const ver = bytesToHex(b.bytes.slice(0, 4));
      const x = XKEYS[ver];
      const chk = base58CheckDecode(s);
      if (x && chk.ok) {
        const [name, priv, net] = x;
        const depth = b.bytes[4];
        if (priv)
          return {
            kind: 'xprv',
            title: `擴展私鑰（${name}）`,
            reason: `Base58Check、78 位元組、版本 ${ver}（${name}，${net}）。`,
            tools: [],
            docs: [DOC.hd],
            warning: PRIVATE,
          };
        return {
          kind: 'xpub',
          title: `擴展公鑰（${name}）`,
          reason: `Base58Check 檢查碼正確、78 位元組、版本 ${ver}（${name}，${net}），深度 ${depth}。擴展公鑰能推導出這個帳戶的所有地址，分享它等於公開你的交易紀錄。本站沒有推導地址的工具；編碼轉換器可以把它轉成十六進位看各欄位。`,
          tools: [T('encoding-converter', '用編碼轉換器看原始位元組', s, { from: 'base58' }, true)],
          docs: [DOC.hd],
        };
      }
    }
    const chk = base58CheckDecode(s);
    if (
      chk.ok &&
      (chk.version === 0x80 || chk.version === 0xef) &&
      (chk.payload.length === 32 || chk.payload.length === 33)
    )
      return {
        kind: 'wif',
        title: 'WIF 格式私鑰',
        reason: `Base58Check、版本位元組 0x${chk.version.toString(16)}（${chk.version === 0x80 ? '主網' : '測試網路'}私鑰）${chk.payload.length === 33 ? '、帶壓縮公鑰旗標' : ''}。`,
        tools: [],
        docs: [DOC.backup],
        warning: PRIVATE,
      };
    // A private key with a typo is still a secret: warn, link nothing.
    if (
      /^([59][1-9A-HJ-NP-Za-km-z]{50}|[KLc][1-9A-HJ-NP-Za-km-z]{51}|[xyztuv]prv[1-9A-HJ-NP-Za-km-z]{100,110})$/.test(
        s
      )
    )
      return {
        kind: 'private-bad',
        title: '看起來像私鑰，但檢查碼不符',
        reason:
          '長度與開頭符合 WIF 私鑰或擴展私鑰，但無法通過 Base58Check 檢查，可能打錯或漏了字元。',
        tools: [],
        docs: [DOC.backup],
        warning: PRIVATE,
      };
    if (looksLikeAddress(s)) {
      const r = decodeAddress(s);
      if (r.ok)
        return {
          kind: 'address',
          title: `${r.info.typeLabel} 地址`,
          reason: `Base58Check 檢查碼正確，版本位元組 0x${r.info.versionByte!.toString(16).padStart(2, '0')}（${r.info.network === 'mainnet' ? '主網' : '測試網路'}）。`,
          tools: [T('address-parser', '用地址解析器拆開', s)],
          docs: [r.info.doc, DOC.addresses],
        };
      return {
        kind: 'address-bad',
        title: 'Base58 地址，但無法通過檢查',
        reason: r.error,
        tools: [T('address-parser', '在地址解析器裡看細節', s)],
        docs: [{ href: '/tech/bitcoin-core/base58/', label: 'Base58Check' }],
      };
    }
  }

  /* The same length and first letter as a WIF key, but with a character Base58 leaves out */
  if (/^([59][0-9A-Za-z]{50}|[KLc][0-9A-Za-z]{51})$/.test(s) && !/^[0-9a-f]+$/i.test(s))
    return {
      kind: 'private-bad',
      title: '看起來像私鑰，但含有不該出現的字元',
      reason: '長度與開頭符合 WIF 私鑰，但 Base58 不使用 0、O、I、l，可能是打錯或看錯了字元。',
      tools: [],
      docs: [DOC.backup],
      warning: PRIVATE,
    };

  /* Hex */
  const hex = cleanHex(s);
  const isHex =
    /^[0-9a-f]+$/.test(hex) &&
    hex.length % 2 === 0 &&
    (/[a-f]/.test(hex) || /^0x/i.test(s) || hex.length >= 40);
  if (isHex) {
    try {
      const tx = decodeTx(hex);
      return {
        kind: 'tx',
        title: `原始交易（${tx.segwit ? 'SegWit' : 'Legacy'}）`,
        reason: `整段都能照交易格式解析：版本 ${tx.version}、${tx.inputs.length} 個輸入、${tx.outputs.length} 個輸出，沒有多餘的位元組。txid ${tx.txid.slice(0, 16)}…`,
        tools: [T('tx-decoder', '用交易解碼器拆開', hex)],
        docs: [DOC.tx],
      };
    } catch {
      /* not a transaction */
    }
    if (hex.length === 64) {
      const zeros = hex.match(/^0*/)![0].length;
      const block = zeros >= 16;
      return {
        kind: 'hash32',
        title: block ? '區塊雜湊（32 位元組）' : '32 位元組雜湊（txid、區塊雜湊或其他）',
        reason: block
          ? `64 個十六進位字元，開頭有 ${zeros} 個 0：符合工作量證明的區塊雜湊。`
          : '64 個十六進位字元 = 32 位元組，最常見的是 txid。本站工具都在瀏覽器裡執行、不連網，查不到鏈上資料；要看這筆交易，請在區塊瀏覽器搜尋，或把原始交易 hex 貼進來。',
        tools: [T('hash-calculator', '把它當資料再算一次雜湊', hex, { in: 'hex' })],
        docs: [DOC.wtxid],
      };
    }
    if ((hex.length === 66 && /^0[23]/.test(hex)) || (hex.length === 130 && hex.startsWith('04')))
      return {
        kind: 'pubkey',
        title: hex.length === 66 ? '壓縮公鑰（33 位元組）' : '未壓縮公鑰（65 位元組）',
        reason: `${hex.length / 2} 位元組、以 0x${hex.slice(0, 2)} 開頭。它的 HASH160 就是 P2PKH / P2WPKH 地址裡的 20 位元組。`,
        tools: [T('hash-calculator', '算 HASH160', hex, { in: 'hex' })],
        docs: [DOC.addresses],
      };
    const kind = classifyScript(hex);
    if (kind !== 'nonstandard' && kind !== 'op_return' && kind !== 'multisig') {
      const a = addressFromScript(hex);
      return {
        kind: 'script',
        title: `輸出腳本（${SCRIPT_LABEL[kind]}）`,
        reason: `符合 ${SCRIPT_LABEL[kind]} 的 scriptPubKey 範本${a ? `，主網地址是 ${a}` : ''}。`,
        tools: [
          T('script-decoder', '用 Script 解碼器拆開', hex),
          ...(a ? [T('address-parser', '看對應的地址', a)] : []),
        ],
        docs: [DOC.script],
      };
    }
    if (kind === 'op_return' || kind === 'multisig')
      return {
        kind: 'script',
        title: `腳本（${SCRIPT_LABEL[kind]}）`,
        reason: `符合 ${SCRIPT_LABEL[kind]} 的形狀。`,
        tools: [T('script-decoder', '用 Script 解碼器拆開', hex)],
        docs: [DOC.script],
      };
    return {
      kind: 'hex',
      title: `十六進位資料（${hex.length / 2} 位元組）`,
      reason:
        '只含 0–9、a–f 且字元數是偶數，但不是完整交易，也不符合常見的輸出腳本範本。可能是腳本、簽章或其他資料。',
      tools: [
        T('script-decoder', '當成腳本解碼', hex),
        T('hash-calculator', '計算雜湊', hex, { in: 'hex' }),
        T('encoding-converter', '轉成 Base58 / Base64 / 十進位', hex, { from: 'hex' }),
      ],
      docs: [DOC.script],
    };
  }

  /* Numbers */
  const amt = parseAmount(s);
  if (amt) {
    const n = Number(amt.value);
    if (amt.unit) {
      const name = { btc: 'BTC', sats: '聰（sats）', mbtc: 'mBTC', bits: 'bits（μBTC）' }[amt.unit];
      return {
        kind: 'amount',
        title: `金額：${amt.value} ${name}`,
        reason: `數字後面寫了單位「${s.trim().replace(/^[0-9.,_\s]+/, '')}」。`,
        tools: [T('unit-converter', '換算成其他單位', s.trim())],
        docs: [],
      };
    }
    if (amt.value.includes('.'))
      return {
        kind: 'amount',
        title: `金額：${amt.value} BTC`,
        reason: '帶小數點、沒寫單位，最可能是 BTC 金額。',
        tools: [T('unit-converter', '換算成聰與其他單位', `${amt.value} BTC`)],
        docs: [],
      };
    if (Number.isSafeInteger(n) && n <= LAST_SUBSIDY_HEIGHT) {
      const tip = estimateHeight();
      return {
        kind: 'height',
        title:
          n <= tip
            ? `區塊高度 ${n.toLocaleString('en-US')}（或一筆以聰計的金額）`
            : `未來的區塊高度 ${n.toLocaleString('en-US')}（或一筆以聰計的金額）`,
        reason: `沒有小數點、沒有單位，且不超過最後一個有補貼的區塊 ${LAST_SUBSIDY_HEIGHT.toLocaleString('en-US')}。目前高度約 ${tip.toLocaleString('en-US')}。`,
        tools: [
          T('block-reward', '查這個高度的區塊獎勵', amt.value),
          T('unit-converter', `當成 ${amt.value} 聰換算`, `${amt.value} sats`),
        ],
        docs: [DOC.subsidy],
      };
    }
    return {
      kind: 'amount',
      title: `金額：${amt.value} 聰`,
      reason: '沒有小數點、沒有單位，數字太大不像區塊高度，最可能是以聰計的金額。',
      tools: [T('unit-converter', '換算成 BTC', `${amt.value} sats`)],
      docs: [],
    };
  }

  /* Seed phrase */
  const words = lower.split(/\s+/);
  if ([12, 15, 18, 21, 24].includes(words.length) && words.every((w) => /^[a-z]{3,8}$/.test(w)))
    return {
      kind: 'mnemonic',
      title: `助記詞（${words.length} 個英文單字）`,
      reason: `${words.length} 個全小寫英文單字：BIP 39 助記詞的長度。`,
      tools: [],
      docs: [DOC.backup],
      warning: PRIVATE,
    };

  return {
    kind: 'text',
    title: '一般文字',
    reason: '不符合地址、交易、腳本、金鑰或數字的格式，當作要計算雜湊的文字。',
    tools: [T('hash-calculator', '計算 SHA-256 / HASH160', s)],
    docs: [DOC.hash],
  };
}
