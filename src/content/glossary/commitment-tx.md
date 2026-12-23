---
term: 承諾交易
termEn: Commitment Transaction
short: 承諾交易是閃電通道雙方各自持有、已預先簽好但不廣播的交易，記錄目前的雙方餘額與進行中的 HTLC，任一方隨時能廣播它來關閉通道。
aliases: [Commitment Transaction, Commitment Tx]
category: lightning
difficulty: advanced
relatedTerms: [channel, revocation, force-close, htlc, anchor-output]
---

承諾交易花費通道的 2-of-2 注資輸出，輸出包括雙方各自的餘額、每一筆尚未結算的 HTLC，在採用錨定輸出的通道中還有錨定輸出。雙方手上的版本並不對稱：在自己持有的版本裡，屬於自己的輸出要等一段時間鎖才能花，期間對方若持有撤銷秘密就能拿走；對方的輸出沒有這段延遲，只是採用錨定輸出的通道會要求先等 1 個確認。

每次付款或 HTLC 增減，雙方都簽署一對新的承諾交易，並交出上一版的撤銷秘密，讓舊版本不能再安全地廣播。正常情況下承諾交易從不上鏈，只有強制關閉時才會被廣播。

## 實例

BOLT 3 附錄 C 的測試向量：通道容量 10,000,000 sat，一方 7,000,000、另一方 3,000,000，沒有未結算的 HTLC，費率為每 1,000 WU 15,000 sat。這種未採用錨定輸出、沒有 HTLC 的承諾交易以 724 WU 計，手續費 724 × 15 = 10,860 sat，由開通道的一方負擔，所以兩個輸出是 6,989,140 與 3,000,000 sat。前者要等 144 個區塊才能花。

## 規格與原始碼

輸出腳本、手續費算法與測試向量都在 [BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)，更新與撤銷的訊息流程（`commitment_signed`、`revoke_and_ack`）在 [BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)。

## 深入閱讀

- [承諾交易](/tech/lightning/commitment-tx/)
- [Revocation 撤銷機制](/tech/lightning/revocation/)
