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

取捨：修剪節點只能提供最近的區塊，無法把舊區塊提供給其他節點下載，也不能開啟 txindex。匯入舊錢包或掃描已刪除範圍內的歷史交易時，必須重新下載區塊。

## 實例

550 MiB 這個下限是推算出來的。Bitcoin Core 原始碼的註解以每個區塊 1 MB 計算：288 個區塊 288 MB，加 15% 的撤銷資料成為 331 MB，再加 20% 的過時區塊成為 397 MB，最後加上一個 128 MB 的區塊檔與它的撤銷資料（147 MB），約 545 MB。

現在的區塊比 1 MB 大。區塊 981,026 到 981,313 這 288 個（2026-12-21 至 23 日）合計 483,642,325 位元組，約 461 MiB，還沒算撤銷資料；最近 288 個區塊不會被刪，所以設成 `prune=550` 時，實際用量可能超過 550 MiB。相較之下，Bitcoin Core 32.1 的程式碼預估完整區塊鏈需要 897 GB，UTXO 集合另需 14 GB。

## 常見誤解

「修剪節點等於輕節點」：輕節點（SPV）只驗證區塊頭，修剪節點則驗證全部的交易與規則，兩者的信任模型完全不同。

## 規格與原始碼

[`src/validation.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.h)（`MIN_BLOCKS_TO_KEEP` 與 550 MiB 的推算）、[`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp)（磁碟空間預估）、[`src/init.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp)（與修剪不相容的選項）、[BIP 159](https://github.com/bitcoin/bips/blob/master/bip-0159.mediawiki)（`NODE_NETWORK_LIMITED` 表示能提供最近 288 個區塊）。

## 深入閱讀

- [修剪模式](/tech/bitcoin-core/pruning/)
- [自己架一個節點](/learn/basics/running-node/)
