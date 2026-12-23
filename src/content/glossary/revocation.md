---
term: 撤銷機制
termEn: Revocation
short: 撤銷機制是閃電通道作廢舊狀態的方法：每次更新時交出舊承諾交易的撤銷秘密，若有人廣播舊狀態，對方可在時間鎖內用它拿走通道內的資金。
aliases: [Revocation, 懲罰交易, Penalty Transaction, Justice Transaction]
category: lightning
difficulty: advanced
relatedTerms: [commitment-tx, watchtower, force-close, channel]
---

鏈上無法判斷哪個承諾交易是最新的，閃電網路改用經濟誘因：每份承諾交易中，廣播方自己的輸出都可以用一把撤銷金鑰立即花費，這把金鑰要結合對方的金鑰與該狀態的撤銷秘密才算得出來。狀態更新時交出舊秘密，等於交出懲罰自己的能力；之後若廣播舊狀態，對方就能在廣播方的時間鎖到期前，以懲罰交易取走這些輸出。

撤銷秘密依特定規則推導，接收方能以很小的空間保存所有歷史秘密。代價是雙方都必須持續監看鏈上，或委託瞭望塔代勞；備份還原到舊狀態後廣播，也會被當成作弊而受罰。

## 深入閱讀

- [Revocation 撤銷機制](/tech/lightning/revocation/)
- [Penalty Transactions 懲罰交易](/tech/lightning/penalty-tx/)
