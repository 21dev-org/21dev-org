---
term: 區塊
termEn: Block
short: 區塊是比特幣帳本的一頁，由 80 位元組的區塊頭和一批交易組成，礦工以工作量證明產生，平均約每 10 分鐘一個。
aliases: []
category: protocol
difficulty: beginner
relatedTerms: [blockchain, mining, transaction, merkle-tree, coinbase, block-header]
---

每個區塊分成兩部分。區塊頭只有 80 位元組：版本、前一區塊的雜湊、交易的 Merkle 根、時間戳、難度目標（nBits）與 nonce。區塊本體則是交易清單，第一筆必定是礦工領取獎勵的 coinbase 交易。

區塊大小以重量（weight）計算，上限 4,000,000 weight units；見證資料只算四分之一，所以一個裝滿的區塊，位元組數會隨交易組成落在約 1 MB 到接近 4 MB 之間。區塊的高度是它前面有幾個區塊，創世區塊高度為 0。

## 實例

兩個都接近重量上限的區塊，位元組數可以差很多。[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 有 3,050 筆交易，共 2,325,617 位元組、重量 3,993,281；[高度 774,628](https://mempool.space/block-height/774628) 只有 63 筆交易，卻有 3,955,272 位元組，重量 3,992,769。重量 = 非見證資料 × 4 + 見證資料，反推可知前者有 555,888 位元組是非見證資料，後者只有 12,499，其餘幾乎全是見證。

## 常見誤解

「每 10 分鐘準時出一個區塊」：10 分鐘是平均值。出塊是機率事件：若全網算力穩定，約 18% 的間隔不到 2 分鐘，超過一小時的約 0.25%，平均兩三天會遇到一次；難度每 2016 個區塊調整一次，讓長期平均回到 10 分鐘。

## 規格與原始碼

重量的定義見 [BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)，上限 `MAX_BLOCK_WEIGHT` 在 [`src/consensus/consensus.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/consensus.h)；區塊的資料結構是 [`src/primitives/block.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/block.h) 的 `CBlock`。

## 深入閱讀

- [區塊結構](/tech/bitcoin-core/block-structure/)
- [區塊頭逐欄拆解](/tech/bitcoin-core/block-header/)
- [區塊重量與 vbyte](/tech/bitcoin-core/block-weight/)
