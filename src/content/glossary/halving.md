---
term: 減半
termEn: Halving
short: 減半是區塊補貼每 210,000 個區塊（約四年）降為一半的共識規則，補貼從 50 BTC 起算，2024 年 4 月第四次減半之後為每個區塊 3.125 BTC。
aliases: [Halvening, 區塊獎勵減半]
category: mining
difficulty: beginner
relatedTerms: [mining, block, coinbase, bitcoin, block-subsidy]
---

新幣只能經由每個區塊的 coinbase 交易發行，每塊能領多少寫死在共識規則裡，只由區塊高度決定，和算力、價格都無關。因為以區塊數而不是日期計算，實際的減半日期會隨出塊速度略有前後：

| 次數    | 高度      | 日期       | 補貼       |
| ------- | --------- | ---------- | ---------- |
| 第 1 次 | 210,000   | 2012-11-28 | 25 BTC     |
| 第 2 次 | 420,000   | 2016-07-09 | 12.5 BTC   |
| 第 3 次 | 630,000   | 2020-05-11 | 6.25 BTC   |
| 第 4 次 | 840,000   | 2024-04-20 | 3.125 BTC  |
| 第 5 次 | 1,050,000 | 約 2028 年 | 1.5625 BTC |

補貼以聰為單位做整數右移，小數被捨去，所以總量收斂到 20,999,999.9769 BTC，約在 2140 年發完。

## 實例

補貼的計算是 50 BTC（5,000,000,000 聰）右移減半次數位元。右移 32 次得到 1 聰，第 33 次之後為 0，所以從高度 33 × 210,000 = 6,930,000 起補貼歸零；程式另外規定減半 64 次以上直接回傳 0，避免未定義的位移。

## 常見誤解

「減半後礦工收入少一半」：減半只影響區塊補貼，交易手續費不受影響。補貼趨近於零之後，礦工收入將主要來自手續費。

## 規格與原始碼

`GetBlockSubsidy()` 在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/validation.cpp)，`nSubsidyHalvingInterval = 210000` 在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/chainparams.cpp)。

## 深入閱讀

- [區塊補貼與累計發行量](/tech/bitcoin-core/block-subsidy/)
- [比特幣大事記](/timeline/)
