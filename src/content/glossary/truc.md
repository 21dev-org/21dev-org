---
term: TRUC 交易
termEn: Topologically Restricted Until Confirmation
short: TRUC 交易是 BIP 431 定義、版本號設為 3 的交易，確認之前只能有一層父子關係且子交易大小受限，讓費用追加不容易被對手釘住。
aliases: [TRUC, v3 交易, v3 Transactions, BIP-431]
category: transaction
difficulty: advanced
relatedTerms: [transaction-pinning, package-relay, anchor-output, rbf, cpfp]
---

把交易的 nVersion 設為 3 即選用 TRUC 政策。主要規則：TRUC 交易一律可被替換，不論是否發出 BIP 125 訊號；未確認的 TRUC 交易最多一個未確認的祖先、一個未確認的後代；自身虛擬大小不得超過 10,000 vB，若有未確認的 TRUC 父交易，則不得超過 1,000 vB。

這些限制針對的是交易釘住：對手無法在共用的交易後面接上龐大的低費率子交易，讓替換或 CPFP 變得昂貴。Bitcoin Core 28.0 起把 v3 交易視為標準，並配合交易包中繼與 P2A 錨定輸出，供閃電網路等預先簽好交易的協定使用。

## 深入閱讀

- [TRUC 交易（v3 Transactions）](/tech/bitcoin-core/v3-transactions/)
- [交易釘住攻擊](/tech/bitcoin-core/transaction-pinning/)
