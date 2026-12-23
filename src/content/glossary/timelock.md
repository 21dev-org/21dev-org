---
term: 時間鎖
termEn: Timelock
short: 時間鎖是讓一筆交易或輸出在指定的區塊高度、時間點，或經過一段相對時間之前無法被花費的機制，分為絕對與相對兩類。
aliases: [時間鎖定, CLTV, CSV]
category: transaction
difficulty: advanced
relatedTerms: [script, transaction, lightning-network, htlc, input, median-time-past]
---

絕對時間鎖指定「某個高度或時間之後」：交易層級用 nLockTime 欄位，腳本層級用 OP_CHECKLOCKTIMEVERIFY（BIP 65）。數值小於 5 億視為區塊高度，否則視為 Unix 時間；時間以前 11 個區塊的中位數時間（MTP）判斷。

相對時間鎖指定「這筆 UTXO 被確認後再過多久」：交易層級用輸入的 nSequence（BIP 68），腳本層級用 OP_CHECKSEQUENCEVERIFY（BIP 112）。

應用很多：閃電網路的 HTLC 與強制關閉後的等待期都靠時間鎖；繼承規劃可以設計「主金鑰隨時可花，三年後備用金鑰也能花」。

## 常見誤解

「時間鎖可以把幣凍結到某天，連自己都動不了，所以很安全」：鎖定期間確實動不了，但私鑰外洩的話，攻擊者只要等到期就能拿走；時間鎖不能取代金鑰保管。

## 深入閱讀

- [時間鎖入門](/learn/intermediate/timelock/)
- [時間鎖技術細節](/tech/bitcoin-core/timelock/)
- [OP_CSV](/tech/bitcoin-core/op-csv/)
