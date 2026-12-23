---
term: 強制關閉
termEn: Force Close
short: 強制關閉是閃電通道的一方不經對方配合，直接廣播最新承諾交易來關閉通道，廣播方自己的資金必須等一段相對時間鎖到期後才能取回。
aliases: [Force Close, 單方關閉, Unilateral Close]
category: lightning
difficulty: intermediate
relatedTerms: [channel, commitment-tx, revocation, anchor-output, timelock]
---

廣播方在承諾交易中屬於自己的輸出，受 `to_self_delay` 的 CSV 時間鎖限制，這段等待期是留給對方檢查的：如果廣播的其實是已撤銷的舊狀態，對方可以在期限內用懲罰交易拿走全部資金。對方自己的餘額則沒有這段延遲，採用錨定輸出時只需等 1 個確認。尚未結算的 HTLC 也必須在鏈上個別處理，可能還要再等時間鎖。

常見的原因包括對方長時間離線、有 HTLC 快要到期而對方不回應，或雙方的通道狀態出現協定錯誤。相較於雙方協商的合作關閉，強制關閉要多付鏈上手續費、資金要等比較久才能動用，所以通常是最後手段。

## 實例

高度 920,000 的[這筆承諾交易](https://mempool.space/tx/8a052260b35b97dee7c9eeaf6492d6aa947a3ebe055804304ea7f1d9a9740b34) 關閉了一條 500,000 sat 的通道，手續費 305 sat。對方的 34,364 sat 在下一個區塊就花掉了；廣播方的 464,671 sat 受 144 個區塊的時間鎖限制，到高度 920,144 才動用，前後約一天。

## 常見誤解

「資料遺失時，還原舊備份再強制關閉就好」：舊備份裡的狀態可能已經撤銷，廣播出去會被當成作弊，失去全部餘額。BOLT 5 要求節點在知道或懷疑自己的狀態過時時，不得廣播手上的承諾交易。應使用軟體提供的通道備份還原流程，請對方以最新狀態關閉。

## 規格與原始碼

三種關閉方式與後續處理見 [BOLT 5](https://github.com/lightning/bolts/blob/master/05-onchain.md)，`to_self_delay` 由對方在開通道時指定，見 [BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)。

## 深入閱讀

- [Force Close 強制關閉](/tech/lightning/force-close/)
- [Cooperative Close 協商關閉](/tech/lightning/cooperative-close/)
