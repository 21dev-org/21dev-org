---
term: 交易
termEn: Transaction
short: 交易是把既有 UTXO 的價值轉移到新輸出的已簽署資料結構，由輸入、輸出、版本與鎖定時間組成，被打包進區塊後才算確認。
aliases: [TX, 轉帳]
category: transaction
difficulty: beginner
relatedTerms: [utxo, fee, confirmation, input, output]
---

一筆交易包含：版本號、輸入清單（各自指向要花的 UTXO 並附上解鎖資料）、輸出清單（金額與鎖定腳本）、鎖定時間，以及 SegWit 之後另外存放的見證資料。輸入總額減去輸出總額就是手續費。

交易 ID（txid）是交易不含見證資料部分的雙重 SHA-256；含見證的雜湊稱為 wtxid。交易建立並簽署後廣播到網路，先進各節點的記憶池，被礦工打包進區塊就有了第一個確認。

可以把任何一筆原始交易貼進[交易解碼工具](/tools/tx-decoder/)，看看它的輸入與輸出。

## 實例

著名的披薩交易 [`a1075db5…d48d`](https://mempool.space/tx/a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d)（區塊 57,043，2010 年 5 月 22 日）就是一筆普通的交易：

| 欄位     | 內容                                       |
| -------- | ------------------------------------------ |
| 版本     | 1                                          |
| 輸入     | 131 個，都來自同一個地址，共 10,000.99 BTC |
| 輸出     | 1 個，10,000 BTC                           |
| 鎖定時間 | 0                                          |
| 大小     | 23,620 位元組                              |

手續費沒有自己的欄位，是輸入減輸出得到的：10,000.99 − 10,000 = 0.99 BTC。每個輸入都要附上自己的簽章，131 個輸入讓它的體積遠大於一般付款；大小取決於輸入與輸出的數量，和金額無關。

## 常見誤解

「交易可以撤銷」：已確認的交易無法由任何人撤回。未確認時可以用 RBF 以新交易取代，但那是另一筆交易，不是撤銷。

## 規格與原始碼

[`src/primitives/transaction.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/transaction.h)（`CTransaction` 的欄位與序列化）、[`src/consensus/tx_verify.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/tx_verify.cpp)（輸入總額不得小於輸出總額）、[BIP 144](https://github.com/bitcoin/bips/blob/master/bip-0144.mediawiki)（含見證的序列化格式）。

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [交易技術細節](/tech/bitcoin-core/transaction/)
- [交易如何廣播](/tech/bitcoin-core/transaction-broadcast/)
