---
term: 選幣
termEn: Coin Selection
short: 選幣是錢包決定一筆付款要花哪些 UTXO 的過程，選法會影響手續費、要不要產生找零輸出，以及哪些地址會在鏈上被關聯在一起。
aliases: [Coin Selection, 幣選擇, 選幣演算法, Branch and Bound]
category: wallet
difficulty: intermediate
relatedTerms: [utxo, fee-rate, wallet, address-reuse, input]
---

輸入越多，交易越大、手續費越高；找零輸出也有成本，現在要付它的手續費，日後花它時還要再付一次。Bitcoin Core 會執行數種演算法：Branch and Bound（尋找剛好不需找零的組合）、Knapsack 與 Single Random Draw；費率高於長期費率的 3 倍時（預設即高於 30 sat/vB）再加上 CoinGrinder，尋找重量最小的組合。最後以「浪費」指標比較各結果，選出最低的一組。

選幣也牽涉隱私：同一筆交易的所有輸入，通常會被推定屬於同一人。錢包可以把同一地址收到的 UTXO 一起花掉，避免分次花費暴露更多關聯；需要精確控制時，可以用 coin control 手動指定輸入。

## 實例

「浪費」= 每個輸入現在花與以後花的手續費差額，加上找零的成本；沒有找零時，則加上多付給礦工的零頭。假設現在 20 sat/vB、長期費率 10 sat/vB，每個 P2WPKH 輸入約 68 vB，差額是 680 sat；產生 31 vB 的找零要 620 sat，日後以 10 sat/vB 花掉它再加 680 sat。用一個輸入並找零，浪費是 680 + 620 + 680 = 1,980；用兩個輸入、不找零、多付 300 sat，浪費是 1,360 + 300 = 1,660，後者勝出。

## 規格與原始碼

演算法與浪費的計算在 [`src/wallet/coinselection.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/coinselection.cpp)，選擇流程是 [`src/wallet/spend.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/spend.cpp) 的 `ChooseSelectionResult`；長期費率的預設值 `DEFAULT_CONSOLIDATE_FEERATE` 在 [`src/wallet/wallet.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/wallet.h)。

## 深入閱讀

- [選幣策略](/learn/intermediate/coin-selection/)
- [選幣演算法](/tech/bitcoin-core/coin-selection/)
- [Coin Control](/tech/bitcoin-core/coin-control/)
