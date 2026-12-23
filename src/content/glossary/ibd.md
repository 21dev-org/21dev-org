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

## 深入閱讀

- [初始區塊下載](/tech/bitcoin-core/ibd/)
- [區塊頭優先同步](/tech/bitcoin-core/headers-first/)
- [dbcache 設定](/tech/bitcoin-core/dbcache/)
