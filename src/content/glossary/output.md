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

## 深入閱讀

- [交易結構](/learn/intermediate/transaction-structure/)
- [輸出腳本類型](/tech/bitcoin-core/scriptpubkey-types/)
- [OP_RETURN](/tech/bitcoin-core/op-return/)
