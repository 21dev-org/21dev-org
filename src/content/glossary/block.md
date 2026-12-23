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

## 常見誤解

「每 10 分鐘準時出一個區塊」：10 分鐘是平均值。出塊是機率事件，相隔一兩分鐘或超過一小時都很常見，難度每 2016 個區塊調整一次，讓長期平均回到 10 分鐘。

## 深入閱讀

- [區塊結構](/tech/bitcoin-core/block-structure/)
- [區塊頭逐欄拆解](/tech/bitcoin-core/block-header/)
- [區塊重量與 vbyte](/tech/bitcoin-core/block-weight/)
