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

在權重計算中，見證資料每位元組算 1 個權重單位，其他資料算 4 個，所以同樣大小的簽章放在見證裡，占用的權重只有放在 scriptSig 時的四分之一。區塊透過 coinbase 交易裡的見證承諾，綁定區塊中所有交易的見證。Taproot 的花費也把簽章、腳本與控制區塊放在見證裡。

## 實例

交易 [`37777def…35c8`](https://mempool.space/tx/37777defed8717c581b4c0509329550e344bdc14ac38f71fc050096887e535c8)（區塊 709,635）同時示範 Taproot 的兩種花費方式：

| 輸入 | 花費方式 | 見證內容                                        |
| ---- | -------- | ----------------------------------------------- |
| 0    | 金鑰路徑 | 64 位元組簽章                                   |
| 1    | 腳本路徑 | 64 位元組簽章、34 位元組腳本、65 位元組控制區塊 |

控制區塊由 1 位元組版本（`c0`）、32 位元組內部金鑰和 32 位元組的 Merkle 路徑組成。整筆交易 358 位元組，權重 727，計費大小 182 vB，少掉的部分就是見證折扣。以整個區塊來看，區塊 840,000 的 2,325,617 位元組中，見證佔了 1,769,729 位元組，約 76%。

## 規格與原始碼

[BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)（見證結構、權重與承諾）、[BIP 144](https://github.com/bitcoin/bips/blob/master/bip-0144.mediawiki)（序列化格式）、[BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)（Taproot 的見證與控制區塊）。

## 深入閱讀

- [隔離見證（SegWit）](/tech/bitcoin-core/segwit/)
- [見證程式](/tech/bitcoin-core/witness-program/)
- [見證承諾](/tech/bitcoin-core/witness-commitment/)
