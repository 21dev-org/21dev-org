---
term: 難度
termEn: Difficulty
short: 難度表示目前找到有效區塊比最低難度時難多少倍，每 2016 個區塊依實際耗時調整一次，讓出塊時間維持在約 10 分鐘。
aliases: [挖礦難度, Mining Difficulty]
category: mining
difficulty: intermediate
relatedTerms: [mining, hash, block, proof-of-work, nonce, hashrate]
---

區塊雜湊必須小於一個目標值（target）才有效；target 越小越難。難度是給人看的比值：難度 1 的 target 除以目前的 target。

每 2016 個區塊（預期 14 天），節點計算這段期間的實際耗時：新 target = 舊 target × 實際耗時 ÷ 14 天，單次最多調整 4 倍。若算力增加導致出塊變快，下一期難度就上調，反之下調。目前的難度與下次調整的預估可在 [mempool.space 的難度圖表](https://mempool.space/graphs/mining/hashrate-difficulty)查看。

## 實例

區塊頭以 4 位元組的 `bits` 欄位壓縮表示 target。創世區塊的 `bits` 是 `0x1d00ffff`，就是難度 1；高度 840,000 的 `bits` 是 `0x17034219`，換算的難度約 86.39 兆（86,388,558,925,171）。

計算實際耗時時，Bitcoin Core 取的是這一期第一個與最後一個區塊的時間差，只涵蓋 2015 個間隔，而不是 2016 個。這個差一屬於共識規則，要修正就得改共識。

## 常見誤解

「難度每個區塊都在變」：主網只在每 2016 個區塊的邊界調整，兩次之間固定不變。測試網路另有特例規則，不能直接類比主網。

## 規格與原始碼

調整邏輯 `GetNextWorkRequired()` 與 `CalculateNextWorkRequired()` 在 [`src/pow.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/pow.cpp)；`nPowTargetTimespan`（兩週）與 `nPowTargetSpacing`（10 分鐘）在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/chainparams.cpp)。

## 深入閱讀

- [難度調整與 time warp](/tech/bitcoin-core/difficulty/)
- [挖礦](/learn/intermediate/mining/)
