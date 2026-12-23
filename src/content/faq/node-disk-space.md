---
question: '架一個比特幣全節點需要多少硬碟空間？'
short: '截至 2026 年 12 月 23 日，原始區塊資料約 792 GB，每年約增加 84 GB，再加上還原資料與十 GB 量級的 UTXO 資料庫；歸檔節點建議 2 TB SSD，空間不夠就開修剪，可壓到十幾 GB。'
category: technical
order: 4
tags: [節點, 硬碟, 修剪]
---

截至 2026 年 12 月 23 日（高度約 981,300），區塊鏈的原始區塊資料約 **792 GB**（Blockchair 統計）。Bitcoin Core 另存還原資料（rev 檔）與約十 GB 量級的 UTXO 資料庫，實際占用更多，1 TB 硬碟已所剩不多。**保留完整歷史建議用 2 TB SSD**；空間有限就開修剪模式。

**成長速度**

過去一年平均每個區塊約 1.6 MB（mempool.space 統計）、共約 52,000 個區塊，等於每年增加約 84 GB。依這個速度，2 TB SSD 大約能用十年左右。若開啟 txindex 等索引，要再多預留數十 GB。

**修剪節點：同樣完整驗證，只是不留舊區塊**

在設定檔加 prune=（單位 MiB），節點驗證完就刪掉舊區塊檔：

- 最小目標 550 MiB，並永遠保留最近 288 個區塊（約兩天）。
- 實際用量是目標值加上 UTXO 資料庫，常見設定下十幾 GB 就夠。
- 一樣能替自己的錢包收發款、一樣拒絕無效區塊。
- 代價：無法把舊區塊提供給其他節點、不能啟用 txindex；錢包若要掃描已刪掉的歷史，得重新下載。

**為什麼建議 SSD**

初次同步（IBD）要驗證從創世區塊以來的每一筆交易，對 UTXO 資料庫做大量隨機讀寫。傳統硬碟會讓同步慢上許多倍。記憶體較多時，調高 dbcache 也能加快同步。

延伸閱讀：[為什麼要跑節點（含磁碟估算圖）](/learn/basics/running-node/)、[修剪模式](/tech/bitcoin-core/pruning/)、[資料目錄](/tech/bitcoin-core/data-directory/)、[初始區塊下載](/tech/bitcoin-core/ibd/)、[dbcache](/tech/bitcoin-core/dbcache/)。

原始資料：[Blockchair 統計 API（blockchain_size 欄位）](https://api.blockchair.com/bitcoin/stats)、[mempool.space 區塊大小統計](https://mempool.space/graphs/mining/block-sizes-weights)、[Bitcoin Core -prune 選項說明（init.cpp）](https://github.com/bitcoin/bitcoin/blob/master/src/init.cpp)、[MIN_BLOCKS_TO_KEEP = 288（validation.h）](https://github.com/bitcoin/bitcoin/blob/master/src/validation.h)、[Bitcoin Core 資料目錄檔案說明](https://github.com/bitcoin/bitcoin/blob/master/doc/files.md)。
