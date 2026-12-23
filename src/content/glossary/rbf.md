---
term: RBF
termEn: Replace-By-Fee
short: RBF 是用一筆花費相同輸入、手續費更高的新交易取代記憶池中未確認舊交易的做法，常用來加速卡住的交易或改寫收款對象。
aliases: [費用替換]
category: transaction
difficulty: intermediate
relatedTerms: [transaction, fee, mempool, cpfp, double-spend, transaction-pinning, truc]
---

新交易與舊交易花同一個輸入，就互相衝突，節點只會保留一筆。替換要成立，新交易的總手續費不得低於被取代的交易（連同其後代），多出的部分還要付得起自己的轉發頻寬（預設 0.1 sat/vB），例如 500 vB 的替換交易至少要多付 50 聰。31.0 起採用叢集記憶池，替換還必須讓整體費率排序變得更好。

演變：BIP 125 原本要求交易自己標示可替換；Bitcoin Core 28.0 起預設 full-RBF，不看標示，29.0 移除這個選項；30.0 起錢包的 bumpfee 也不再要求原交易帶標示。

## 常見誤解

「沒標 RBF 的交易就不會被替換」：在 full-RBF 成為預設之後，任何未確認交易都可能被取代，收款方不應把 0 確認當成已收到。

## 規格與原始碼

[BIP 125](https://github.com/bitcoin/bips/blob/master/bip-0125.mediawiki)（原始的選擇性替換規則）；轉發頻寬費率的預設值 `DEFAULT_INCREMENTAL_RELAY_FEE{100}`（單位 sat/kvB，即 0.1 sat/vB）在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/policy/policy.h)；叢集記憶池下的替換規則見 [31.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)。

## 深入閱讀

- [RBF 與 CPFP](/learn/intermediate/rbf-cpfp/)
- [RBF 替換規則](/tech/bitcoin-core/rbf/)
- [Full-RBF 的演變](/tech/bitcoin-core/full-rbf/)
