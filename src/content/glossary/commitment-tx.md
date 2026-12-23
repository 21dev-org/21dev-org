---
term: 承諾交易
termEn: Commitment Transaction
short: 承諾交易是閃電通道雙方各自持有、已預先簽好但不廣播的交易，記錄目前的雙方餘額與進行中的 HTLC，任一方隨時能廣播它來關閉通道。
aliases: [Commitment Transaction, Commitment Tx]
category: lightning
difficulty: advanced
relatedTerms: [channel, revocation, force-close, htlc, anchor-output]
---

承諾交易花費通道的 2-of-2 注資輸出，輸出包括雙方各自的餘額、每一筆尚未結算的 HTLC，在採用錨定輸出的通道中還有錨定輸出。雙方手上的版本並不對稱：在自己持有的版本裡，屬於自己的輸出要等一段時間鎖才能花，期間對方若持有撤銷秘密就能拿走；對方的輸出則可以直接取用。

每次付款或 HTLC 增減，雙方都簽署一對新的承諾交易，並交出上一版的撤銷秘密，讓舊版本不能再安全地廣播。正常情況下承諾交易從不上鏈，只有強制關閉時才會被廣播。

## 深入閱讀

- [承諾交易](/tech/lightning/commitment-tx/)
- [Revocation 撤銷機制](/tech/lightning/revocation/)
