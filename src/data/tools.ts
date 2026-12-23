export type ToolGroup = 'inspect' | 'convert' | 'encode';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  group: ToolGroup;
  /** what it accepts in ?q= */
  accepts: string;
  doc: { href: string; label: string };
}

export const toolGroups: { key: ToolGroup; label: string; blurb: string }[] = [
  {
    key: 'inspect',
    label: '拆開來看',
    blurb: '手上有一串地址、交易或腳本，想知道它是什麼、每個位元組代表什麼。',
  },
  { key: 'convert', label: '換算', blurb: '金額單位、區塊高度與補貼。' },
  {
    key: 'encode',
    label: '雜湊與編碼',
    blurb: '自己動手算 SHA-256、HASH160，或在 hex 與 Base58 之間轉換。',
  },
];

export const tools: Tool[] = [
  {
    id: 'unit-converter',
    name: '單位換算器',
    description: 'BTC、聰（sats）、mBTC、bits（μBTC）互相換算。',
    group: 'convert',
    accepts: '數字，可帶單位：0.5、0.5 BTC、50000 sats',
    doc: { href: '/glossary/satoshi/', label: '聰（satoshi）' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
  },
  {
    id: 'address-parser',
    name: '地址解析器',
    description:
      '驗證 Base58Check / Bech32 / Bech32m 檢查碼，顯示網路、類型、見證版本與 scriptPubKey。',
    group: 'inspect',
    accepts: '任何比特幣地址',
    doc: { href: '/tech/bitcoin-core/addresses/', label: '地址格式' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
  },
  {
    id: 'tx-decoder',
    name: '交易解碼器',
    description:
      '原始交易 hex 拆成輸入、輸出、nSequence、nLockTime 與見證，算出 txid、wtxid、weight 與 vsize。',
    group: 'inspect',
    accepts: '原始交易 hex',
    doc: { href: '/tech/bitcoin-core/transaction/', label: '交易結構' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
  },
  {
    id: 'hash-calculator',
    name: '雜湊計算器',
    description: '對文字或 hex 計算 SHA-256、SHA256d、RIPEMD-160 與 HASH160。',
    group: 'encode',
    accepts: '文字；加 &in=hex 視為十六進位',
    doc: { href: '/learn/intermediate/keys-and-addresses/', label: '金鑰與地址' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>`,
  },
  {
    id: 'encoding-converter',
    name: '編碼轉換器',
    description: 'Hex、Base58、Base64 與十進位互轉。',
    group: 'encode',
    accepts: 'hex、Base58、Base64 或十進位；可加 &from=',
    doc: { href: '/tech/bitcoin-core/base58/', label: 'Base58Check' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>`,
  },
  {
    id: 'invoice-decoder',
    name: '閃電發票解碼器',
    description:
      'BOLT 11 發票逐段拆解：網路、金額、建立與到期時間、付款雜湊、描述、路由提示與簽章，驗證 bech32 檢查碼，並從簽章還原收款節點公鑰。',
    group: 'inspect',
    accepts: 'lnbc / lntb 開頭的閃電發票',
    doc: { href: '/tech/lightning/invoice-encoding/', label: '發票逐段解碼' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
  },
  {
    id: 'block-reward',
    name: '區塊獎勵計算器',
    description: '任意區塊高度的區塊補貼、所在減半紀元與距下次減半的區塊數。',
    group: 'convert',
    accepts: '區塊高度',
    doc: { href: '/tech/bitcoin-core/block-subsidy/', label: '區塊補貼' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
  },
  {
    id: 'script-decoder',
    name: 'Script 腳本解碼器',
    description: '把腳本 hex 拆成操作碼與資料推送，辨識 P2PKH、P2WPKH、P2TR、多簽等範本。',
    group: 'inspect',
    accepts: '腳本 hex',
    doc: { href: '/tech/bitcoin-core/script/', label: 'Script 腳本' },
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
  },
];
