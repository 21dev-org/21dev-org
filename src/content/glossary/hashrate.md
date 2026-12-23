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

## 實例

[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 的難度是 86,388,558,925,171，代入上面的公式約為 618 EH/s。Bitcoin Core 的 `getnetworkhashps` 改用最近一段區塊的累積工作量除以實際花費的時間；照同樣的公式計算，結果會隨取樣範圍變動：

| 取樣的區塊                       | 推估算力    |
| -------------------------------- | ----------- |
| 到 840,000 為止的 120 個（預設） | 約 627 EH/s |
| 到 840,000 為止的 24 個          | 約 733 EH/s |
| 到 839,940 為止的 24 個          | 約 447 EH/s |

這三個數字都來自不到一天之內、難度完全相同的區塊。

## 常見誤解

「算力越高，交易確認越快」：難度會跟著算力調整，長期平均仍是約 10 分鐘一個區塊。算力影響的是安全性，不是速度。

「估計算力幾小時內掉了三成，代表礦工大量關機」：先看估算用了多長的區間。只取 24 個區塊（約 4 小時）時，光是出塊運氣的標準差就約 20%（1 ÷ √24）；取一天約 144 個區塊還有約 8%，取一週約 1,008 個才降到約 3%。

## 規格與原始碼

估算方式是 [`src/rpc/mining.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/rpc/mining.cpp) 的 `GetNetworkHashPS`：分子是區間內增加的累積工作量，分母是區間內最早與最晚時間戳的差。

## 深入閱讀

- [挖礦](/learn/intermediate/mining/)
- [難度調整](/tech/bitcoin-core/difficulty/)
