---
term: 見證
termEn: Witness
short: 見證是 SegWit 交易中與交易主體分開存放的解鎖資料，通常是簽章與公鑰，不計入 txid，在權重計算中每位元組只算 1 單位。
aliases: [Witness, 見證資料, Witness Data]
category: transaction
difficulty: intermediate
relatedTerms: [segwit, weight, txid, malleability, signature]
---

SegWit（BIP 141）之前，簽章與公鑰放在每個輸入的 scriptSig 裡，屬於交易本體。SegWit 把這些解鎖資料移到每個輸入各自的見證欄位，舊節點收到的交易不含見證，仍然認得它，所以這項升級能以軟分叉完成。txid 的計算不涵蓋見證，第三方改動簽章編碼不再會改變 txid；連同見證一起計算的雜湊另稱 wtxid。

在權重計算中，見證資料每位元組算 1 個權重單位，其他資料算 4 個，簽章較多的交易因此較省手續費。區塊透過 coinbase 交易裡的見證承諾，綁定區塊中所有交易的見證。Taproot 的花費也把簽章、腳本與控制區塊放在見證裡。

## 深入閱讀

- [隔離見證（SegWit）](/tech/bitcoin-core/segwit/)
- [見證程式](/tech/bitcoin-core/witness-program/)
- [見證承諾](/tech/bitcoin-core/witness-commitment/)
