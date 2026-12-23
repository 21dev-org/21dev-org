---
term: 撤銷機制
termEn: Revocation
short: 撤銷機制是閃電通道作廢舊狀態的方法：每次更新時交出舊承諾交易的撤銷秘密，若有人廣播舊狀態，對方可在時間鎖內用它拿走通道內的資金。
aliases: [Revocation, 懲罰交易, Penalty Transaction, Justice Transaction]
category: lightning
difficulty: advanced
relatedTerms: [commitment-tx, watchtower, force-close, channel]
---

鏈上無法判斷哪個承諾交易是最新的，閃電網路改用經濟誘因：每份承諾交易中，廣播方自己的輸出與尚未結清的 HTLC 輸出，都可以用一把撤銷金鑰立即花費，這把金鑰要結合對方的金鑰與該狀態的撤銷秘密才算得出來。狀態更新時交出舊秘密，等於交出懲罰自己的能力；之後若廣播舊狀態，對方就能在廣播方的時間鎖到期前，以懲罰交易取走這些輸出。

撤銷秘密依特定規則推導，接收方能以很小的空間保存所有歷史秘密。代價是雙方都必須持續監看鏈上，或委託瞭望塔代勞；備份還原到舊狀態後廣播，也會被當成作弊而受罰。

## 實例

一次真實的懲罰。2026 年 7 月 11 日，區塊 957,555 收進一筆舊的承諾交易 [`3e762735…4f64`](https://mempool.space/tx/3e762735dc7eb040ef14685466679155d3eba8a62fed88a18803b698960b4f64)：通道容量 2,108,069 聰，廣播方自己的輸出有 1,275,751 聰，要等 253 個區塊（約 1.8 天）才能動用。

3 個區塊之後，對方的懲罰交易 [`a6020a20…7523`](https://mempool.space/tx/a6020a20305bc2e5e501cae74bb573ea546d29632ad28a044bdb11d7bb977523) 就在區塊 957,558 確認。它花費那個輸出時，見證是 `<撤銷金鑰的簽章> 01 <腳本>`，中間的 `01` 選擇腳本裡的撤銷分支，不必等待時間鎖。連同自己原本的 830,784 聰，對方最後拿回 2,106,272 聰，幾乎是整條通道，手續費 263 聰。

## 規格與原始碼

[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（撤銷金鑰的推導、`to_local` 與 HTLC 腳本；最多 2⁴⁸−1 個秘密只需保存 49 組值）、[BOLT 5](https://github.com/lightning/bolts/blob/master/05-onchain.md)（對手廣播已撤銷承諾交易時的處理）。

## 深入閱讀

- [Revocation 撤銷機制](/tech/lightning/revocation/)
- [Penalty Transactions 懲罰交易](/tech/lightning/penalty-tx/)
