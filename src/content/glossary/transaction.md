---
term: 交易
termEn: Transaction
short: 交易是把既有 UTXO 的價值轉移到新輸出的已簽名資料結構，由輸入、輸出、版本與鎖定時間組成，被打包進區塊後才算確認。
aliases: [TX, 轉帳]
category: transaction
difficulty: beginner
relatedTerms: [utxo, fee, confirmation, input, output]
---

一筆交易包含：版本號、輸入清單（各自指向要花的 UTXO 並附上解鎖資料）、輸出清單（金額與鎖定腳本）、鎖定時間，以及 SegWit 之後另外存放的見證資料。輸入總額減去輸出總額就是手續費。

交易 ID（txid）是交易不含見證資料部分的雙重 SHA-256；含見證的雜湊稱為 wtxid。交易建立並簽名後廣播到網路，先進各節點的記憶池，被礦工打包進區塊就有了第一個確認。

可以把任何一筆原始交易貼進[交易解碼工具](/tools/tx-decoder/)，看看它的輸入與輸出。

## 常見誤解

「交易可以撤銷」：已確認的交易無法由任何人撤回。未確認時可以用 RBF 以新交易取代，但那是另一筆交易，不是撤銷。

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [交易技術細節](/tech/bitcoin-core/transaction/)
- [交易如何廣播](/tech/bitcoin-core/transaction-broadcast/)
