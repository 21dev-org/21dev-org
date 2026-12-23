---
term: 修剪節點
termEn: Pruned Node
short: 修剪節點是開啟修剪模式的全節點，仍完整驗證每一個區塊，只是驗證後刪除較舊的區塊檔，最少只需 550 MiB 的區塊儲存空間。
aliases: [修剪模式, Pruning]
category: protocol
difficulty: intermediate
relatedTerms: [node, blockchain, spv, utxo]
---

在 Bitcoin Core 設定 prune=N（單位 MiB，最小 550），節點同步時照樣下載並驗證所有區塊、建立完整的 UTXO 集合，然後從最舊的區塊檔開始刪除，永遠保留最近 288 個區塊，以便處理重組。它的安全性與一般全節點相同，只是省下數百 GB 的空間。

取捨：修剪節點無法把舊區塊提供給其他節點下載，也不能開啟 txindex。匯入舊錢包或掃描已刪除範圍內的歷史交易時，必須重新下載區塊。

## 常見誤解

「修剪節點等於輕節點」：輕節點（SPV）只驗證區塊頭，修剪節點則驗證全部的交易與規則，兩者的信任模型完全不同。

## 深入閱讀

- [修剪模式](/tech/bitcoin-core/pruning/)
- [自己架一個節點](/learn/basics/running-node/)
