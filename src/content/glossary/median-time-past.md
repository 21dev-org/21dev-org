---
term: 過去中位時間
termEn: Median Time Past
short: 過去中位時間（MTP）是前 11 個區塊時間戳的中位數；新區塊的時間戳必須大於它，以時間為準的時間鎖也依它判斷，而不是依區塊自己的時間。
aliases: [MTP, BIP-113, Median Time Past]
category: protocol
difficulty: advanced
relatedTerms: [timelock, block-header, block, mining]
---

礦工可以在一定範圍內自訂區塊時間戳，單一區塊的時間並不可靠。取前 11 個區塊的中位數，單一礦工就很難大幅操控它，而且它只會往前、不會倒退。共識規則要求每個新區塊的時間戳大於 MTP，同時不得超過節點本地網路時間兩小時以上。

BIP 113 規定 nLockTime 與 CLTV 的時間型鎖定都和 MTP 比較。在這之前，礦工可以把區塊時間戳調快，提早收錄尚未到期的時間鎖交易來賺手續費；改用 MTP 後就沒有這個誘因。代價是 MTP 通常比實際時間晚大約一小時，時間鎖的實際解鎖時間也會跟著晚一些。

## 深入閱讀

- [過去中位時間（MTP）](/tech/bitcoin-core/median-time-past/)
- [時間鎖技術細節](/tech/bitcoin-core/timelock/)
