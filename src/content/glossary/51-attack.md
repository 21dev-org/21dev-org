---
term: 51% 攻擊
termEn: 51% Attack
short: 51% 攻擊指掌握過半全網算力的一方，能比其他礦工更快延長自己的私有鏈，藉由重組推翻自己付過的交易或拒絕打包特定交易。
aliases: [多數算力攻擊, Majority Attack]
category: security
difficulty: intermediate
relatedTerms: [double-spend, hashrate, proof-of-work, confirmation, reorg]
---

攻擊者先付款給商家，同時私下挖一條不含這筆付款的鏈；等商家出貨後公開私有鏈，因為累積工作量更多，全網節點會重組到這條鏈上，原本的付款就消失了。算力過半時這件事遲早會成功；算力不到一半也有機會，只是成功率隨確認數快速下降。

它做不到的事：偷走別人的幣（沒有私鑰就簽不出合法交易）、憑空增發、改變共識規則，這些都會被全節點拒絕。

## 實例

白皮書第 11 節把攻擊者與誠實礦工的競賽算成機率。攻擊者占全網算力 10%，付款所在區塊後面又接了 6 個區塊時，最終追上的機率約 0.024%；占 30% 時，同樣等 6 個區塊仍有約 13.2%。要把機率壓到 0.1% 以下，10% 的攻擊者需要等 5 個區塊，30% 要 24 個，45% 要 340 個。

## 常見誤解

「算力沒過半就攻擊不了」：50% 是「遲早一定成功」的分界，不是「能不能攻擊」的分界。不到一半時，成功率取決於算力占比與收款方等了多久，所以大額收款要多等幾個確認。

## 規格與原始碼

機率公式與數值表在 [比特幣白皮書](https://bitcoin.org/bitcoin.pdf) 第 11 節。Bitcoin Core 以累積工作量 `nChainWork` 比較分支，排序邏輯是 [`src/node/blockstorage.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/node/blockstorage.cpp) 的 `CBlockIndexWorkComparator`。

## 深入閱讀

- [51% 攻擊與確認數機率](/tech/bitcoin-core/51-attack/)
- [自私挖礦](/tech/bitcoin-core/selfish-mining/)
