---
term: 強制關閉
termEn: Force Close
short: 強制關閉是閃電通道的一方不經對方配合，直接廣播最新承諾交易來關閉通道，廣播方自己的資金必須等一段相對時間鎖到期後才能取回。
aliases: [Force Close, 單方關閉, Unilateral Close]
category: lightning
difficulty: intermediate
relatedTerms: [channel, commitment-tx, revocation, anchor-output, timelock]
---

廣播方在承諾交易中屬於自己的輸出，受 `to_self_delay` 的 CSV 時間鎖限制，這段等待期是留給對方檢查的：如果廣播的其實是已撤銷的舊狀態，對方可以在期限內用懲罰交易拿走全部資金。對方自己的餘額則沒有這段延遲。尚未結算的 HTLC 也必須在鏈上個別處理，可能還要再等時間鎖。

常見的原因包括對方長時間離線、有 HTLC 快要到期而對方不回應，或雙方的通道狀態出現協定錯誤。相較於雙方協商的合作關閉，強制關閉要多付鏈上手續費、資金要等比較久才能動用，所以通常是最後手段。

## 深入閱讀

- [Force Close 強制關閉](/tech/lightning/force-close/)
- [Cooperative Close 協商關閉](/tech/lightning/cooperative-close/)
