---
term: 確認
termEn: Confirmation
short: 確認數是交易所在區塊加上其後新增的區塊數量，交易剛被打包時為 1，每多一個區塊加 1，數字越大越難被推翻。
aliases: [確認數, Confirmations]
category: transaction
difficulty: beginner
relatedTerms: [block, transaction, mining, double-spend, mempool, reorg]
---

交易廣播後先在記憶池等待，此時是 0 確認。礦工把它放進區塊後變成 1 確認；之後每多一個區塊接在後面，確認數就加 1。想推翻一筆有 z 個確認的交易，攻擊者必須重新挖出至少 z 個區塊並追上整個網路，成功機率隨 z 快速下降。

常見的「6 個確認」是慣例，平均約一小時，不是協定規定。小額付款常接受 1 到 2 個確認，大額或交易所入金可能要求更多。可以在 [mempool.space](https://mempool.space/) 輸入交易 ID 查看目前的確認數。

## 實例

確認數 = 目前鏈頂高度 − 交易所在高度 + 1。交易在高度 840,000，鏈頂是 840,005，就是 6 個確認。「平均一小時」也只是平均：假設算力穩定，等 6 個區塊超過 90 分鐘的機率約 11.6%。

## 常見誤解

「0 確認只要對方沒標 RBF 就安全」：Bitcoin Core 28.0 起，不論原交易有沒有標示 RBF，預設都接受符合手續費規則的替換，未確認交易都可能被取代，0 確認不能當成已收款。

## 規格與原始碼

確認數對應的風險計算見 [比特幣白皮書](https://bitcoin.org/bitcoin.pdf) 第 11 節。白皮書的 z 是付款所在區塊「之後」又接上的區塊數，比錢包顯示的確認數少 1。

## 深入閱讀

- [比特幣如何運作](/learn/basics/how-bitcoin-works/)
- [51% 攻擊與確認數的機率表](/tech/bitcoin-core/51-attack/)
