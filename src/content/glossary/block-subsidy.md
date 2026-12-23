---
term: 區塊補貼
termEn: Block Subsidy
short: 區塊補貼是礦工每挖出一個區塊可憑空領取的新比特幣，金額只由區塊高度決定，自 2024 年 4 月起為 3.125 BTC，每 210,000 個區塊減半一次。
aliases: [新幣發行, Subsidy]
category: mining
difficulty: beginner
relatedTerms: [halving, coinbase, mining, fee, bitcoin]
---

礦工的收入有兩部分：區塊補貼加上區塊內所有交易的手續費，兩者合稱區塊獎勵，一起寫在區塊的 coinbase 交易裡。補貼是比特幣唯一的發行管道，從 2009 年的 50 BTC 開始，2024 年 4 月（高度 840,000）起為 3.125 BTC，下一次減半預計在 2028 年的高度 1,050,000，屆時降為 1.5625 BTC。

補貼以聰為單位計算，每次減半時捨去小數，所以總量最後是 20,999,999.9769 BTC，略少於 2,100 萬。礦工可以少領，不能多領：coinbase 輸出若超過補貼加手續費，整個區塊無效。

## 實例

高度 840,000（第四次減半的第一個區塊）的 coinbase 交易 `a0db149ace545beabbd87a8d6b20ffd6aa3b5a50e58add49a3d435f898c272cf` 輸出合計 40.75061499 BTC：3.125 BTC 是補貼，區塊內交易手續費合計 37.62561499 BTC，是補貼的十倍以上。

另一條相關的共識規則：coinbase 的輸出要再等 100 個區塊之後才能花費（`COINBASE_MATURITY`）。

## 規格與原始碼

補貼公式 `GetBlockSubsidy()` 與 coinbase 金額檢查（`bad-cb-amount`）在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/validation.cpp)；`nSubsidyHalvingInterval = 210000` 在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/chainparams.cpp)；`COINBASE_MATURITY = 100` 在 [`src/consensus/consensus.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/consensus/consensus.h)。

## 深入閱讀

- [區塊補貼與累計發行量](/tech/bitcoin-core/block-subsidy/)
- [區塊獎勵計算工具](/tools/block-reward/)
