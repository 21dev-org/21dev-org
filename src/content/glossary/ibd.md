---
term: 初始區塊下載
termEn: Initial Block Download
short: 初始區塊下載（IBD）是新節點從創世區塊開始下載並驗證整條區塊鏈的過程，完成之前節點會回報自己仍在同步中。
aliases: [IBD, Initial Block Download, 初次同步]
category: development
difficulty: intermediate
relatedTerms: [node, assumevalid, assumeutxo, block-header, pruned-node]
---

Bitcoin Core 採用區塊頭優先：先向對等節點取得整條區塊頭鏈，確認累積工作量最多的是哪一條，再同時向多個節點平行下載區塊並依序驗證、更新 UTXO 集合。速度主要取決於磁碟、網路與 `dbcache` 的大小；預設的 AssumeValid 略過舊區塊的簽章檢查，也大幅縮短時間。

修剪節點同樣要完整走過 IBD，只是驗證後會刪掉舊的區塊檔案。若想更快開始使用，可以改用 AssumeUTXO 先載入快照，完整驗證留在背景進行。

## 實例

鏈頂在高度 981,312 時，共有 981,313 個區塊頭，每個 80 位元組，合計約 78.5 MB；一則 `headers` 訊息最多帶 2,000 個，一輪至少要 491 則。為了避免被低工作量的假鏈塞滿記憶體，新節點會把區塊頭下載兩輪：第一輪只累計工作量並留下少量承諾，第二輪才正式存下。完整區塊就大得多，Bitcoin Core 32.1 的原始碼預估主網需要約 897 GB。

## 為什麼重要

鏈頂的累積工作量達到內建下限、而且鏈頂區塊的時間距今不到 24 小時，Bitcoin Core 才會離開 IBD 狀態，可從 `getblockchaininfo` 的 `initialblockdownload` 欄位查看。在那之前 UTXO 集合還不是最新的，錢包餘額與確認狀態都不能當真，節點也不處理別人傳來的未確認交易。

## 規格與原始碼

離開 IBD 的判斷是 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `UpdateIBDStatus`，區塊頭的兩輪下載見 [`src/headerssync.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/headerssync.h)，內建的工作量下限與磁碟預估值在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp)。

## 深入閱讀

- [初始區塊下載](/tech/bitcoin-core/ibd/)
- [區塊頭優先同步](/tech/bitcoin-core/headers-first/)
- [dbcache 設定](/tech/bitcoin-core/dbcache/)
