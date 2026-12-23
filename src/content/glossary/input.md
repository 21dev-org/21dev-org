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

輸入本身不寫金額，金額來自它指向的那筆 UTXO。節點驗證時查出那筆輸出的金額與鎖定腳本，再用輸入提供的簽章等資料執行腳本，結果成立才算有效。所有輸入的金額加總減去所有輸出，差額就是手續費。

## 實例

[區塊 170 的這筆交易](https://mempool.space/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16)只有一個輸入：

| 欄位      | 內容                                                                                                                         |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| outpoint  | [`0437cd7f…a597c9`](https://mempool.space/tx/0437cd7f8525ceed2324359c2d0ba26006d92d856a9c20fa0241106ee5a597c9) 的第 0 個輸出 |
| scriptSig | 72 位元組：1 個推入指令，加上 71 位元組的 ECDSA 簽章（含 1 位元組的 sighash 類型）                                           |
| nSequence | `0xffffffff`                                                                                                                 |

這三個欄位都沒有提到金額。節點要去查 outpoint 指向的輸出，才知道它是區塊 9 的 coinbase，價值 50 BTC。

## 為什麼重要

輸入不寫金額，離線簽署的裝置就得靠軟體告訴它。舊式簽章不涵蓋金額，軟體若謊報，裝置算出的手續費就會是錯的。SegWit v0（BIP 143）讓簽章承諾該輸入的金額，謊報這個金額，該輸入的簽章就無效；但交易有多個輸入時，軟體仍可以在簽某個輸入時謊報其他輸入的金額，那個簽章照樣有效，裝置顯示的手續費卻是錯的。Taproot（BIP 341）的簽章預設承諾所有輸入的金額（使用 `SIGHASH_ANYONECANPAY` 時除外），才堵住這個漏洞。

## 常見誤解

「輸入越多代表轉的錢越多」：輸入數量取決於錢包要湊幾個 UTXO，和金額沒有直接關係。輸入是交易中最佔空間的部分，零碎的 UTXO 越多，手續費通常越高：一個 P2WPKH 輸入約 68 vB，費率 10 sat/vB 時，用 1 個輸入付 680 聰，湊 10 個就是 6,800 聰。

## 規格與原始碼

輸入的結構是 [`src/primitives/transaction.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/transaction.h) 的 `CTxIn` 與 `COutPoint`；金額納入簽章的規則見 [BIP 143](https://github.com/bitcoin/bips/blob/master/bip-0143.mediawiki) 與 [BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)。

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [UTXO 模型](/learn/intermediate/utxo-model/)
- [nSequence](/tech/bitcoin-core/nsequence/)
