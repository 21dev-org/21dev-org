---
term: 支付通道
termEn: Payment Channel
short: 支付通道是兩個閃電節點用一筆鏈上 2-of-2 多簽交易鎖定資金，之後在鏈下反覆更新雙方餘額，最後才把結果上鏈。
aliases: [通道, Channel]
category: lightning
difficulty: intermediate
relatedTerms: [lightning-network, htlc, multisig, invoice, lsp, commitment-tx, force-close]
---

開通道時，雙方把資金存進一個需要兩人共同簽章的輸出（funding transaction）。之後每次付款，雙方簽署一份新的承諾交易（commitment transaction），記錄最新的餘額分配，並交出能懲罰舊狀態的撤銷金鑰。這些交易平常都不廣播。

關閉有兩種方式：雙方合作簽一筆關閉交易，或一方單方面廣播最新的承諾交易（強制關閉），這時自己那份資金要等時間鎖到期才能領回。通道總容量由開通時存入的金額決定，雙方的餘額只能在這個總額內移動。

## 實例

BOLT 3 規定的注資輸出是 P2WSH，見證腳本為

```
2 <pubkey1> <pubkey2> 2 OP_CHECKMULTISIG
```

兩把注資公鑰依位元組字典序排列，雙方不必協調就能算出同一個腳本。BOLT 2 規定，除非雙方都宣告 `option_support_large_channel`，注資金額必須小於 2^24 聰（16,777,216 聰，約 0.168 BTC）。

## 常見誤解

「開了通道就能一直免費付款」：通道狀態需要節點持續上線看守。若對方廣播舊狀態，你得在時間鎖內提出懲罰交易，離線太久就要依賴瞭望塔（watchtower）。

## 規格與原始碼

[BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)（開關通道與更新狀態的訊息）、[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（注資、承諾與關閉交易的格式）、[BOLT 5](https://github.com/lightning/bolts/blob/master/05-onchain.md)（鏈上結算）。

## 深入閱讀

- [閃電網路通道](/learn/lightning/channels/)
- [支付通道原理](/tech/lightning/payment-channels/)
- [強制關閉](/tech/lightning/force-close/)
