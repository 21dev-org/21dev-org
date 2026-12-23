---
term: 節點
termEn: Node
short: 節點是執行比特幣軟體並與其他節點交換區塊和交易的電腦，全節點會獨立驗證每一個區塊，不必信任任何人告訴它的餘額。
aliases: [全節點, Full Node]
category: protocol
difficulty: beginner
relatedTerms: [blockchain, mining, consensus, spv, mempool, pruned-node, bitcoin-core, ibd]
---

全節點從創世區塊開始下載並驗證所有區塊（初次同步稱為 IBD），維護目前的 UTXO 集合，並拒絕任何違反共識規則的資料。最常見的軟體是 Bitcoin Core（截至 2026 年 12 月最新版本為 32.1）。

完整的區塊資料有數百 GB，而且持續增加。空間不夠時可以開啟修剪模式：仍然完整驗證每個區塊，只是驗證後刪除舊的區塊檔，最少只需保留 550 MiB。輕錢包（SPV）則只下載區塊頭，安全性取決於它連上的節點。

把自己的錢包接到自己的節點，查餘額與廣播交易都不必透露給第三方伺服器。

## 常見誤解

「跑節點可以賺比特幣」：節點不挖礦，沒有獎勵。它的價值在於自己驗證規則、保護隱私，以及讓網路多一個獨立的驗證者。

## 深入閱讀

- [自己架一個節點](/learn/basics/running-node/)
- [修剪模式](/tech/bitcoin-core/pruning/)
- [初次區塊下載](/tech/bitcoin-core/ibd/)
