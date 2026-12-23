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
    date: '2026-12-24',
    page: '/tech/lightning/submarine-swaps/',
    pageTitle: '潛艇交換（Submarine Swaps）',
    before: '時間鎖說明寫「先鎖錢、後拿 preimage 的那一方」逾時要較長，套不到任何一方。',
    after:
      '改為：先用 preimage 領錢的那筆 HTLC 逾時較早，要等 preimage 公開後才能領的那筆逾時較晚。',
    source: {
      label: 'BOLT 2（cltv_expiry_delta，同一原理）',
      url: 'https://github.com/lightning/bolts/blob/master/02-peer-protocol.md',
    },
  },
  {
    date: '2026-12-24',
    page: '/blog/bitcoin-node-2026/',
    pageTitle: '2026 年架設比特幣全節點指南',
    before: '完整節點需要 800 GB 以上。',
    after: '約 910 GB：區塊 897 GB 加鏈狀態 14 GB（Bitcoin Core 32.1 的估計值）。',
    source: {
      label: 'Bitcoin Core 32.1 chainparams.cpp',
      url: 'https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp#L155-L156',
    },
  },
  {
    date: '2026-12-24',
    page: '/blog/bitcoin-core-32-1-node-operators/',
    pageTitle: 'Bitcoin Core 32.1 發布：節點營運者要注意的變更',
    before: 'CVE-2025-62861 的修正版本只列 30.0。',
    after: '補上舊分支的修正版本 29.2 與 28.3。',
    source: {
      label: 'Bitcoin Core CVE-2025-62861 公告',
      url: 'https://bitcoincore.org/en/2026/11/10/disclose-cve-2025-62861/',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/tor/',
    pageTitle: 'Tor 網路整合',
    before: '「只經 Tor」的設定範例沒有 bind，節點的 8333 埠其實仍對所有網路介面開放。',
    after: '範例加上 bind=127.0.0.1:8334=onion。照舊範例設定過的人，請檢查自己的 bitcoin.conf。',
    source: {
      label: 'Bitcoin Core 32.1 doc/tor.md',
      url: 'https://github.com/bitcoin/bitcoin/blob/v32.1/doc/tor.md',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/coin-control/',
    pageTitle: '手動選幣（Coin Control）',
    before: '開啟 avoid_reuse 後，自動選幣不會使用已用過地址上的幣。',
    after: '只有 sendtoaddress 預設會避開；send 與 walletcreatefundedpsbt 不會，要自己指定輸入。',
    source: {
      label: 'Bitcoin Core 32.1 src/wallet/rpc/spend.cpp',
      url: 'https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/rpc/spend.cpp',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/coinjoin/',
    pageTitle: '混幣（CoinJoin）',
    before: 'JoinMarket 截至 2026 年 12 月仍在運作。',
    after:
      '主要程式庫 joinmarket-clientserver 已封存，README 警告有不會修補的漏洞、不要再使用；其中 v0.7.0–v0.9.12 傳送 PayJoin 付款可能損失所花的全部資金。',
    source: {
      label: 'joinmarket-clientserver README',
      url: 'https://github.com/JoinMarket-Org/joinmarket-clientserver',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/wallet-backup/',
    pageTitle: '錢包備份（Wallet Backup）',
    before: '含私鑰的描述符範例寫成 wpkh([d34db33f/84h/0h/0h]xprv…/0/*)。',
    after: '改為 Bitcoin Core 實際輸出的 wpkh(xprv…/84h/0h/0h/0/*)；匯入範例一併修正。',
    source: {
      label: 'Bitcoin Core 32.1 wallet_listdescriptors.py',
      url: 'https://github.com/bitcoin/bitcoin/blob/v32.1/test/functional/wallet_listdescriptors.py',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/schnorr/',
    pageTitle: 'Schnorr 簽章',
    before: 'Schnorr 簽章的專利到 2008 年到期。',
    after: '美國專利 4,995,082 到 2010 年 2 月才到期，比特幣 2009 年上線時仍有效。',
    source: {
      label: 'US 4,995,082（Google Patents）',
      url: 'https://patents.google.com/patent/US4995082A/en',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/pay-to-anchor/',
    pageTitle: '支付到錨點（P2A）',
    before: '建立 P2A 輸出從 SegWit 啟用起就是標準的。',
    after: '從 Bitcoin Core 0.19 起才是標準的；先前版本會拒絕未知版本的見證輸出。',
    source: {
      label: 'Bitcoin Core 0.19.0.1 發布說明',
      url: 'https://github.com/bitcoin/bitcoin/blob/v32.1/doc/release-notes/release-notes-0.19.0.1.md',
    },
  },
  {
    date: '2026-12-24',
    page: '/tech/bitcoin-core/compact-block-filters/',
    pageTitle: '緊湊區塊過濾器（BIP 157/158）',
    before: '過濾器索引約佔數 GB。',
    after: '十幾 GB（2026 年 12 月抽樣估算約 13.3 GB）。',
    source: { label: 'block-dn.org', url: 'https://block-dn.org/' },
  },
  {
    date: '2026-12-24',
    page: '/tech/nostr/nip-57/',
    pageTitle: 'NIP-57：Zaps 閃電打賞',
    before: 'zap 可定址事件時，改用 a 標籤寫事件座標。',
    after: 'a 標籤是另外加上的；zap 事件時 e 標籤仍是必須。',
    source: { label: 'NIP-57', url: 'https://github.com/nostr-protocol/nips/blob/master/57.md' },
  },
  {
    date: '2026-12-24',
    page: '/tech/lightning/async-payments/',
    pageTitle: '非同步支付（Async Payments）',
    before: 'Phoenix、Breez 等行動錢包主要靠推播通知喚醒 App 來收款。',
    after: '只保留查得到出處的 Phoenix。',
    source: {
      label: 'Phoenix iOS 推播擴充說明',
      url: 'https://github.com/ACINQ/phoenix/blob/master/phoenix-ios/phoenix-notifySrvExt/readme.md',
    },
  },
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
