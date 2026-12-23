---
term: Coinbase 交易
termEn: Coinbase Transaction
short: Coinbase 交易是每個區塊的第一筆交易，由礦工領取區塊補貼加手續費，它只有一個不花費任何 UTXO 的特殊輸入。
aliases: [區塊獎勵交易, 礦工獎勵]
category: mining
difficulty: intermediate
relatedTerms: [mining, block, halving, fee, block-subsidy]
---

新的比特幣只會從 coinbase 交易產生。它的唯一輸入指向一個「空」的前序輸出（txid 全為 0、索引 0xffffffff），所以不花費任何既有的 UTXO；輸出總額不得超過區塊補貼加上區塊內所有手續費。

幾條規則：輸入腳本必須以區塊高度開頭（BIP 34，高度 227,931 起）；剩餘空間讓礦工放 extraNonce 與礦池標記；產生的幣要等 100 個區塊後才能花費。自高度 840,000（2024 年 4 月）起補貼為 3.125 BTC，下一次減半在高度 1,050,000。

## 實例

[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 的 coinbase 輸入腳本以 `0340d10c` 開頭：`03` 表示接下來 3 個位元組是資料，`40d10c` 以小端序讀成 0x0cd140，正是 840,000。它的輸出裡還有一個以 `6a24aa21a9ed` 開頭的 OP_RETURN，存放所有見證資料的承諾，SegWit 區塊靠它把見證綁進區塊頭。

## 常見誤解

「coinbase 就是那家交易所」：這裡的 coinbase 是協定用語，指區塊的第一筆交易，2009 年的第一個區塊就有，和同名的交易所無關。

## 規格與原始碼

高度規則見 [BIP 34](https://github.com/bitcoin/bips/blob/master/bip-0034.mediawiki)，見證承諾見 [BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)。輸入腳本長度限 2 至 100 位元組（[`src/consensus/tx_check.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/tx_check.cpp)），100 個區塊的成熟期是 [`src/consensus/consensus.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/consensus.h) 的 `COINBASE_MATURITY`。

## 深入閱讀

- [Coinbase 交易逐欄拆解](/tech/bitcoin-core/coinbase-transaction/)
- [區塊補貼與減半](/tech/bitcoin-core/block-subsidy/)
- [挖礦](/learn/intermediate/mining/)
