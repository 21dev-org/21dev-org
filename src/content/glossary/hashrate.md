---
term: 算力
termEn: Hashrate
short: 算力是礦工每秒能計算的雜湊次數，全網算力代表整個網路投入工作量證明的總運算量，常以 EH/s（每秒 10 的 18 次方次雜湊）表示。
aliases: [雜湊率, Hash Rate, 全網算力]
category: mining
difficulty: beginner
relatedTerms: [mining, difficulty, proof-of-work, hash, mining-pool]
---

單台礦機的算力以 TH/s（每秒 10 的 12 次方次）計；全網算力則大到要用 EH/s。全網算力無法直接量測，是從出塊速度與難度推算出來的：大約等於「難度 × 2 的 32 次方 ÷ 600 秒」，所以短期估計值會隨出塊的運氣起伏。

算力越高，想用重組推翻交易的攻擊者需要準備的機器與電力就越多。全網算力上升會讓下一次難度調整往上，出塊時間再被拉回約 10 分鐘。目前的全網算力可在 [mempool.space 的算力圖表](https://mempool.space/graphs/mining/hashrate-difficulty)查看，各礦池佔比則在 [mempool.space/mining](https://mempool.space/mining)。

## 常見誤解

「算力越高，交易確認越快」：難度會跟著算力調整，長期平均仍是約 10 分鐘一個區塊。算力影響的是安全性，不是速度。

## 深入閱讀

- [挖礦](/learn/intermediate/mining/)
- [難度調整](/tech/bitcoin-core/difficulty/)
