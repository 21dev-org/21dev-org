---
term: 輸入
termEn: Input
short: 輸入是交易中指向一筆既有 UTXO、並附上解鎖資料來證明有權花費它的部分，一筆交易可以有一個或多個輸入。
aliases: [交易輸入]
category: transaction
difficulty: beginner
relatedTerms: [utxo, transaction, output, script, signature]
---

每個輸入包含三樣東西：要花的前一筆輸出（txid 加上輸出編號，稱為 outpoint）、解鎖資料（舊式交易放在 scriptSig，SegWit 與 Taproot 放在 witness），以及 nSequence 欄位（用於相對時間鎖）。

輸入本身不寫金額，金額來自它指向的那筆 UTXO。節點驗證時查出那筆輸出的金額與鎖定腳本，再用輸入提供的簽名等資料執行腳本，結果成立才算有效。所有輸入的金額加總減去所有輸出，差額就是手續費。

## 常見誤解

「輸入越多代表轉的錢越多」：輸入數量取決於錢包要湊幾個 UTXO，和金額沒有直接關係。輸入是交易中最佔空間的部分，零碎的 UTXO 越多，手續費通常越高。

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [UTXO 模型](/learn/intermediate/utxo-model/)
- [nSequence](/tech/bitcoin-core/nsequence/)
