---
term: TRUC 交易
termEn: Topologically Restricted Until Confirmation
short: TRUC 交易是 BIP 431 定義、版本號設為 3 的交易，確認之前只能有一層父子關係且子交易大小受限，讓費用追加不容易被對手釘住。
aliases: [TRUC, v3 交易, v3 Transactions, BIP-431]
category: transaction
difficulty: advanced
relatedTerms: [transaction-pinning, package-relay, anchor-output, rbf, cpfp]
---

把交易的 nVersion 設為 3 即選用 TRUC 政策。主要規則：TRUC 交易一律可被替換，不論是否發出 BIP 125 訊號；未確認的 TRUC 交易最多一個未確認的祖先、一個未確認的後代，而且這些相連的未確認交易也必須都是 TRUC；自身虛擬大小不得超過 10,000 vB，若有未確認的 TRUC 父交易，則不得超過 1,000 vB。

這些限制針對的是交易釘住：對手無法在共用的交易後面接上龐大的低費率子交易，讓替換或 CPFP 變得昂貴。Bitcoin Core 28.0 起把 v3 交易視為標準，並配合交易包中繼與 P2A 錨定輸出，供閃電網路等預先簽好交易的協定使用。

## 實例

區塊 981,274 裡的一對真實交易，兩筆的版本欄位都是 3：

| 交易                                                                                                            | 大小   | 手續費 |
| --------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| 父 [`91b3857e…2599`](https://mempool.space/tx/91b3857e92041741ed37f28de2cfd6511d85d79afc79eccb1c92b205f9152599) | 155 vB | 0 聰   |
| 子 [`7135876b…aef7`](https://mempool.space/tx/7135876b8f2fde401c1c8d7210c24136ad95f84746c1e91570794b4e17bdaef7) | 382 vB | 537 聰 |

父交易完全不付手續費，單獨廣播達不到最低轉發費率；和子交易組成交易包後，合計 537 聰 ÷ 537 vB，剛好 1 sat/vB。子交易 382 vB，也在 1,000 vB 的上限之內。

## 為什麼重要

預先簽好的交易很難猜中日後需要的費率。TRUC 允許父交易的費率低於最低轉發費率（甚至是 0），只要在交易包裡由子交易補足，手續費就可以等到廣播時再決定。BOLT 3 的 `zero_fee_commitments` 通道就採用這個做法：承諾交易使用版本 3，費率設為 0（被修剪的 HTLC 等餘額先計入共用錨定輸出，超過 240 聰的部分才會成為手續費），再由花費共用錨定輸出的子交易付費。

## 規格與原始碼

[`src/policy/truc_policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/truc_policy.h)（所有規則與常數）、[BIP 431](https://github.com/bitcoin/bips/blob/master/bip-0431.mediawiki)、[28.0 版發布說明](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/release-notes/release-notes-28.0.md)、[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)。

## 深入閱讀

- [TRUC 交易（v3 Transactions）](/tech/bitcoin-core/v3-transactions/)
- [交易釘住攻擊](/tech/bitcoin-core/transaction-pinning/)
