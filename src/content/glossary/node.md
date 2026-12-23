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

## 實例

Bitcoin Core 32.1 的原始碼對主網所需空間的預估：

|              | 完整節點         | 修剪節點（`prune=550`） |
| ------------ | ---------------- | ----------------------- |
| 區塊資料     | 約 897 GB        | 約 550 MiB              |
| UTXO 集合    | 約 14 GB         | 約 14 GB                |
| 要下載的區塊 | 從創世區塊起全部 | 從創世區塊起全部        |

修剪省下的是磁碟空間，不是下載流量，驗證的內容也完全相同。

## 常見誤解

「跑節點可以賺比特幣」：節點不挖礦，沒有獎勵。它的價值在於自己驗證規則、保護隱私，以及讓網路多一個獨立的驗證者。

「一定要開放 8333 埠才能跑節點」：Bitcoin Core 預設會主動連出 10 條連線（8 條交換區塊與交易、2 條只交換區塊），不開埠也能完整同步與驗證。開放連入是讓別的節點有地方可連，屬於回饋網路。

## 規格與原始碼

空間預估是 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp) 的 `m_assumed_blockchain_size` 與 `m_assumed_chain_state_size`，連線數的預設值在 [`src/net.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/net.h)；各版本的變更見[發布說明](https://bitcoincore.org/en/releases/)。

## 深入閱讀

- [自己架一個節點](/learn/basics/running-node/)
- [修剪模式](/tech/bitcoin-core/pruning/)
- [初次區塊下載](/tech/bitcoin-core/ibd/)
