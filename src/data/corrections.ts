/**
 * Public log of factual corrections: what a page said, what it says now and
 * the primary source that settled it. Typos, wording and layout changes are
 * not listed; they show up in /updates/.
 */
export interface Correction {
  date: string;
  page: string;
  pageTitle: string;
  before: string;
  after: string;
  source: { label: string; url: string };
}

export const corrections: Correction[] = [
  {
    date: '2026-12-23',
    page: '/learn/intermediate/blockchain/',
    pageTitle: '區塊與區塊鏈',
    before: '區塊時間戳不得超前「節點的網路調整時間」2 小時以上。',
    after:
      '改為不得超過節點自己的時鐘 2 小時以上；Bitcoin Core 27.0 起，共識程式碼不再使用網路調整時間。',
    source: {
      label:
        'Bitcoin Core 27.0 發布說明（Network-adjusted time has been removed from consensus code）',
      url: 'https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-27.0.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/tech/lightning/htlc-limits/',
    pageTitle: 'HTLC 限制（HTLC Limits）',
    before: '協定硬上限是每方向 483 個 HTLC。',
    after: '483 個適用於一般通道；zero_fee_commitments 通道的上限是 114 個。',
    source: {
      label: 'BOLT 2（max_accepted_htlcs）',
      url: 'https://github.com/lightning/bolts/blob/master/02-peer-protocol.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/glossary/seed-phrase/',
    pageTitle: '助記詞',
    before: '助記詞是從詞表中選出的 12 或 24 個字。',
    after: 'BIP 39 允許 12、15、18、21 或 24 個字，最常見的是 12 與 24。',
    source: {
      label: 'BIP 39',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki',
    },
  },
  {
    date: '2026-12-23',
    page: '/glossary/hd-wallet/',
    pageTitle: 'HD 錢包',
    before: '同一組助記詞永遠推出同樣的地址。',
    after: '同一顆種子沿同一條衍生路徑才會推出同樣的金鑰；還原時路徑也要相同。',
    source: {
      label: 'BIP 32',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki',
    },
  },
  {
    date: '2026-12-23',
    page: '/glossary/invoice/',
    pageTitle: '發票',
    before: '把金額列為閃電發票的固定內容。',
    after: '金額是可選的；沒有寫金額的發票由付款方決定付多少。',
    source: {
      label: 'BOLT 11（amount: optional number in that currency）',
      url: 'https://github.com/lightning/bolts/blob/master/11-payment-encoding.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/notable-figures/antoine-poinsot/',
    pageTitle: 'Antoine Poinsot',
    before: 'BIP 54 只列 Antoine Poinsot 一位作者。',
    after: 'BIP 54 由 Antoine Poinsot 與 Matt Corallo 共同撰寫。',
    source: {
      label: 'BIP 54 檔頭的 Authors 欄位',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0054.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/tech/nostr/nips-overview/',
    pageTitle: 'NIP 總覽',
    before: '官方 README 目前列出 96 個 NIP，並附一張 kind 對照表。',
    after:
      'README（commit 521ec773，2026-12-22）列出 97 個 NIP，新增 NIP-82；kind 對照表 2026-12-13 起移出 README，改指向 registry-of-kinds。',
    source: {
      label: 'nostr-protocol/nips README',
      url: 'https://github.com/nostr-protocol/nips/blob/master/README.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/glossary/activation/',
    pageTitle: '軟分叉啟用機制',
    before: 'BIP 9 在一個難度週期內達到門檻即鎖定並啟用。',
    after: '達到門檻先鎖定（LOCKED_IN），再過一個週期（2016 個區塊）才啟用。',
    source: {
      label: 'BIP 9：After a retarget period of LOCKED_IN, we automatically transition to ACTIVE',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0009.mediawiki',
    },
  },
  {
    date: '2026-12-23',
    page: '/tech/lightning/dust-limits/',
    pageTitle: '粉塵限制',
    before: '比特幣節點不轉發含粉塵輸出的交易。',
    after:
      '預設不轉發；Bitcoin Core 29.0 起，零手續費交易可帶一個暫時粉塵輸出，須由子交易一併花掉。',
    source: {
      label: 'Bitcoin Core 29.0 發布說明（Ephemeral dust）',
      url: 'https://bitcoincore.org/en/releases/29.0/',
    },
  },
  {
    date: '2026-12-23',
    page: '/tools/script-decoder/',
    pageTitle: '腳本解碼器',
    before:
      '「2-of-2 多簽」範例以 OP_1 開頭、公鑰長度不對；OP_RETURN 範例宣告推入 36 位元組，後面只有 32。',
    after: '多簽範例改為格式正確的 2-of-2；OP_RETURN 範例改用區塊 840,000 實際的見證承諾。',
    source: {
      label: 'Bitcoin Core script.h 與區塊 840,000 的 coinbase 交易',
      url: 'https://github.com/bitcoin/bitcoin/blob/master/src/script/script.h',
    },
  },
  {
    date: '2026-12-23',
    page: '/tools/encoding-converter/',
    pageTitle: '編碼轉換器',
    before: 'Base58 的「1」解成 0000；說明寫可轉換 Bech32。',
    after: '「1」解成 00（一個前導零位元組）；說明只列實際支援的 Hex、Base58、Base64、十進位。',
    source: {
      label: 'Bitcoin Core base58.cpp（每個前導「1」對應一個零位元組）',
      url: 'https://github.com/bitcoin/bitcoin/blob/master/src/base58.cpp',
    },
  },
  {
    date: '2026-12-23',
    page: '/tools/address-parser/',
    pageTitle: '地址解析器',
    before: '範例標成「P2PKH（創世區塊）」。',
    after: '標成「創世區塊公鑰」：創世區塊的輸出是 P2PK，這裡示範的是同一把公鑰的 P2PKH 地址。',
    source: {
      label: 'Bitcoin Core chainparams.cpp（創世區塊輸出腳本）',
      url: 'https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp',
    },
  },
  {
    date: '2026-12-23',
    page: '/tools/invoice-decoder/',
    pageTitle: '閃電發票解碼器',
    before: '發票最後 104 個字元是簽章。',
    after: '最後 6 個字元是 Bech32 檢查碼，簽章是它前面的 104 個字元。',
    source: {
      label: 'BOLT 11',
      url: 'https://github.com/lightning/bolts/blob/master/11-payment-encoding.md',
    },
  },
  {
    date: '2026-12-23',
    page: '/tools/block-reward/',
    pageTitle: '區塊獎勵計算機',
    before: '「目前高度」按鈕填入 878,000，比實際高度落後約 10 萬個區塊。',
    after: '改為標明日期的 2026-12-23 實際高度；自動填入的值標明是估計值。',
    source: { label: 'mempool.space', url: 'https://mempool.space/' },
  },
  {
    date: '2026-12-23',
    page: '/blog/bitcoin-node-2026/',
    pageTitle: '2026 年架設比特幣全節點指南',
    before: '安裝步驟只複製 bin/。',
    after: '同時複製 bin/ 與 libexec/。',
    source: {
      label: 'Bitcoin Core 32.1 發布說明（copy over … bin/ and libexec/）',
      url: 'https://bitcoincore.org/en/releases/32.1/',
    },
  },
  {
    date: '2026-12-23',
    page: '/quantum/migration/',
    pageTitle: '量子遷移時間表',
    before: '第二階段的描述還是 2026-04-17 修改前的草案內容。',
    after: '依修改後的草案：第二階段的舊簽章花費必須附上後量子安全的救援協定才有效。',
    source: {
      label: 'bitcoin/bips 2026-04-17：Corrections to BIP-0361 on rescue protocols',
      url: 'https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki',
    },
  },
  {
    date: '2026-12-09',
    page: '/notable-figures/joseph-poon/',
    pageTitle: 'Joseph Poon',
    before: '論文作者身分引用另一份 BIP 的參考文獻列表。',
    after: '改為引用論文本身（2016-01-14 草稿）。',
    source: {
      label: 'The Bitcoin Lightning Network（論文 PDF）',
      url: 'https://lightning.network/lightning-network-paper.pdf',
    },
  },
];
