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

## 實例

第一種手法的成本可以算出來。替換交易付出的總手續費，不能低於它擠掉的所有交易的總和。對手在共用交易後面接上子交易，費率都是 1 sat/vB：

| 子交易大小              | 替換時要多付 |
| ----------------------- | ------------ |
| 100,000 vB（一般交易）  | 100,000 聰   |
| 1,000 vB（TRUC 的上限） | 1,000 聰     |

TRUC 把子交易限制在 1,000 vB，誠實一方最多要多付的金額就降為百分之一。這是費率 1 sat/vB 的情況；費率提高時，兩邊的金額等比例增加。

## 規格與原始碼

[`doc/policy/mempool-replacements.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/mempool-replacements.md)（替換規則）、[BIP 431](https://github.com/bitcoin/bips/blob/master/bip-0431.mediawiki)（釘住手法的分類與 TRUC 的理由）、[BIP 125](https://github.com/bitcoin/bips/blob/master/bip-0125.mediawiki)、[31.0 版發布說明](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/release-notes/release-notes-31.0.md)（叢集限制取代後代限制）。

## 深入閱讀

- [交易釘住攻擊](/tech/bitcoin-core/transaction-pinning/)
- [TRUC 交易（v3 Transactions）](/tech/bitcoin-core/v3-transactions/)
