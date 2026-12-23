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

## 常見誤解

這裡的 coinbase 是協定用語，和同名的交易所無關；交易所的名字正是取自這個術語。

## 深入閱讀

- [Coinbase 交易逐欄拆解](/tech/bitcoin-core/coinbase-transaction/)
- [區塊補貼與減半](/tech/bitcoin-core/block-subsidy/)
- [挖礦](/learn/intermediate/mining/)
