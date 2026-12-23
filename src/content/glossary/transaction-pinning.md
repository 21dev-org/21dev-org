---
term: 交易釘住
termEn: Transaction Pinning
short: 交易釘住是利用記憶池替換與後代限制的規則，讓對手難以用 RBF 或 CPFP 加速交易的攻擊手法，對有截止時間的閃電網路交易威脅最大。
aliases: [Pinning, 釘住攻擊, Transaction Pinning]
category: security
difficulty: advanced
relatedTerms: [rbf, cpfp, truc, htlc, mempool]
---

典型手法有兩種。一是在雙方都能花費的交易後面接上一筆很大、費率很低的子交易：依 BIP 125 規則，替換時必須付出比被替換的所有交易更高的總手續費，誠實的一方得多付很多錢才能替換。二是用自己的子交易占滿記憶池對相連交易的數量或大小限制（Bitcoin Core 31.0 之前是後代限制，之後是叢集限制），讓對方無法再接上 CPFP 子交易。

在閃電網路中，HTLC 必須在時間鎖到期前於鏈上結算，交易被釘住拖過期限，就可能損失資金。相關的緩解措施包括 TRUC 交易的拓撲限制、P2A 錨定輸出、交易包中繼，以及叢集記憶池改寫後的替換規則。

## 深入閱讀

- [交易釘住攻擊](/tech/bitcoin-core/transaction-pinning/)
- [TRUC 交易（v3 Transactions）](/tech/bitcoin-core/v3-transactions/)
