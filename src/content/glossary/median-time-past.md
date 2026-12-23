---
term: 過去中位時間
termEn: Median Time Past
short: 過去中位時間（MTP）是前 11 個區塊時間戳的中位數；新區塊的時間戳必須大於它，以時間為準的時間鎖也依它判斷，而不是依區塊自己的時間。
aliases: [MTP, BIP-113, Median Time Past]
category: protocol
difficulty: advanced
relatedTerms: [timelock, block-header, block, mining]
---

礦工可以在一定範圍內自訂區塊時間戳，單一區塊的時間並不可靠。取前 11 個區塊的中位數，單一礦工就很難大幅操控它，而且它只會往前、不會倒退。共識規則要求每個新區塊的時間戳大於 MTP。另外，節點會先拒絕時間戳比自己的系統時鐘快兩小時以上的區塊，等時間到了再收到就能接受；Bitcoin Core 27.0 起比對的是本機時鐘，不再參考其他節點回報的時間。

BIP 113 規定 nLockTime 與 CLTV 的時間型鎖定都和 MTP 比較。在這之前，礦工可以把區塊時間戳調快，提早收錄尚未到期的時間鎖交易來賺手續費；改用 MTP 後就沒有這個誘因。代價是 MTP 通常比實際時間晚大約一小時，時間鎖的實際解鎖時間也會跟著晚一些。

## 實例

驗證[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 的區塊時，取 839,989 到 839,999 這 11 個區塊的時間戳，由小到大排在第 6 的是 2024 年 4 月 19 日 23:16:34（UTC），這就是當時的 MTP。區塊 840,000 自己標的時間是 20 日 00:09:27，比 MTP 晚 52 分 53 秒。

所以一筆鎖定到 19 日 23:30 的交易，在區塊標示的時間早已到期，卻還不能放進 840,000；要等 840,000 計入後 MTP 前進到 23:43:28，最早在 840,001 才能收錄。

區塊時間也真的會倒退：高度 839,972 標的時間比前一個區塊還早 99 秒，MTP 則沒有跟著後退。

## 規格與原始碼

[BIP 113](https://github.com/bitcoin/bips/blob/master/bip-0113.mediawiki)；計算在 [`src/chain.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/chain.h) 的 `GetMedianTimePast`，時間戳的上下限檢查在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `ContextualCheckBlockHeader`。

## 深入閱讀

- [過去中位時間（MTP）](/tech/bitcoin-core/median-time-past/)
- [時間鎖技術細節](/tech/bitcoin-core/timelock/)
