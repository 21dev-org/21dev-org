---
term: 選幣
termEn: Coin Selection
short: 選幣是錢包決定一筆付款要花哪些 UTXO 的過程，選法會影響手續費、要不要產生找零輸出，以及哪些地址會在鏈上被關聯在一起。
aliases: [Coin Selection, 幣選擇, 選幣演算法, Branch and Bound]
category: wallet
difficulty: intermediate
relatedTerms: [utxo, fee-rate, wallet, address-reuse, input]
---

輸入越多，交易越大、手續費越高；找零輸出也有成本，現在要付它的手續費，日後花它時還要再付一次。Bitcoin Core 同時執行數種演算法，包括 Branch and Bound（尋找剛好不需找零的組合）、CoinGrinder、Knapsack 與 Single Random Draw，再以「浪費」指標比較各結果，選出成本最低的一組。

選幣也牽涉隱私：同一筆交易的所有輸入，通常會被推定屬於同一人。錢包可以把同一地址收到的 UTXO 一起花掉，避免分次花費暴露更多關聯；需要精確控制時，可以用 coin control 手動指定輸入。

## 深入閱讀

- [選幣策略](/learn/intermediate/coin-selection/)
- [選幣演算法](/tech/bitcoin-core/coin-selection/)
- [Coin Control](/tech/bitcoin-core/coin-control/)
