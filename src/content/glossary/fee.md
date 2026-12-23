---
term: 手續費
termEn: Transaction Fee
short: 手續費是交易輸入總額減去輸出總額的差額，由打包該交易的礦工收取，競爭看的是每虛擬位元組付多少聰（sat/vB）。
aliases: [礦工費, Fee]
category: transaction
difficulty: beginner
relatedTerms: [transaction, mining, mempool, rbf, cpfp, fee-rate]
---

比特幣交易沒有「手續費」欄位，差額就是手續費。區塊空間有限，礦工通常優先打包費率高的交易，所以費率（sat/vB）比總額重要：同樣付 2,000 聰，140 vB 的交易約 14 sat/vB，280 vB 的只有約 7 sat/vB。交易大小主要取決於輸入和輸出的數量與類型，與轉帳金額無關。

Bitcoin Core 29.1 起預設最低轉發費率是 0.1 sat/vB（之前為 1 sat/vB）。即時的費率行情請看 [mempool.space](https://mempool.space/)，費用付低了可以用 RBF 或 CPFP 加速。

## 常見誤解

「轉越多錢手續費越高」：手續費只和交易的虛擬大小與當下的區塊空間需求有關。把很多小額 UTXO 一起花才會讓交易變大、手續費變高。

## 深入閱讀

- [手續費估算](/learn/intermediate/fee-estimation/)
- [Bitcoin Core 的手續費](/tech/bitcoin-core/fees/)
- [vbyte 是什麼](/tech/bitcoin-core/vbytes/)
