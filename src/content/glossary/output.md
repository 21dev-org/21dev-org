---
term: 輸出
termEn: Output
short: 輸出是交易中指定一筆金額與其花費條件的部分，由聰為單位的金額和鎖定腳本組成，尚未被花掉的輸出就是 UTXO。
aliases: [交易輸出, TXO]
category: transaction
difficulty: beginner
relatedTerms: [utxo, transaction, input, script, address]
---

每個輸出只有兩個欄位：金額（以聰計）與鎖定腳本（scriptPubKey）。鎖定腳本描述誰能花這筆錢，例如「出示對應這把公鑰的簽章」；錢包顯示的地址就是這段腳本的編碼。

輸出被建立後就是一筆 UTXO，存在每個全節點的 UTXO 集合裡；之後某筆交易的輸入引用它並滿足條件，它就被花掉、從 UTXO 集合移除。輸出不能只花一部分：要付 0.3 BTC 但手上的 UTXO 是 1 BTC，交易會產生一個 0.3 BTC 給對方的輸出，和一個找零回到自己的輸出。

例外是 OP_RETURN 輸出：它不可花費，常用來在鏈上放少量資料，不會進入 UTXO 集合。

## 實例

[區塊 170 的這筆交易](https://mempool.space/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16)花掉一個 50 BTC 的 UTXO，產生兩個輸出：10 BTC 給對方，40 BTC 找零，找零用的公鑰和輸入那筆完全相同。50 − 10 − 40 = 0，所以這筆交易沒有付手續費。現在的錢包會把找零送到新的地址，避免別人一眼看出哪個輸出是找零。

## 為什麼重要

輸出的大小取決於鎖定腳本的類型（金額 8 位元組、腳本長度 1 位元組，再加上腳本）：

| 類型        | 輸出大小  |
| ----------- | --------- |
| P2WPKH      | 31 位元組 |
| P2PKH       | 34 位元組 |
| P2WSH、P2TR | 43 位元組 |

這部分的手續費由付款方負擔；收款方日後花費時，付的是輸入的大小。

## 常見誤解

「交易多出一個不認得的地址，是不是被盜？」多半是錢包自動產生的找零地址。用錢包的交易明細對照，找零的金額仍算在你的餘額裡。

## 規格與原始碼

輸出的結構是 [`src/primitives/transaction.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/transaction.h) 的 `CTxOut`，標準腳本類型的判斷在 [`src/script/solver.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/solver.cpp)。

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [輸出腳本類型](/tech/bitcoin-core/scriptpubkey-types/)
- [OP_RETURN](/tech/bitcoin-core/op-return/)
