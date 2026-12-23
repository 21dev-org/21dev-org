---
term: 挖礦
termEn: Mining
short: 挖礦是礦工反覆雜湊區塊頭、直到結果低於目標值以產生新區塊的過程，成功者領取區塊補貼與手續費，同時為交易排定順序。
aliases: [採礦, 比特幣挖礦]
category: mining
difficulty: beginner
relatedTerms: [proof-of-work, hash, block, difficulty, nonce, hashrate, mining-pool]
---

礦工從記憶池挑選交易組成候選區塊，然後不斷改變 80 位元組區塊頭裡的 nonce、時間戳等欄位，計算兩次 SHA-256，直到雜湊值小於目標值。找到的人把區塊廣播出去，其他節點只要做一次雜湊就能驗證。

獎勵寫在區塊的 coinbase 交易：目前的區塊補貼是 3.125 BTC（2024 年 4 月起），加上區塊內所有交易的手續費。今天的挖礦幾乎全由專用晶片（ASIC）完成，多數礦工加入礦池以穩定收入。全網算力與礦池分布可看 [mempool.space](https://mempool.space/mining)。

## 常見誤解

「挖礦是在解複雜的數學題」：其實是大量的猜測，沒有捷徑可走，只能比誰試得快。礦工也不能決定規則：違反共識的區塊會被所有全節點拒絕，花再多電也沒用。

## 深入閱讀

- [挖礦](/learn/intermediate/mining/)
- [挖礦技術細節](/tech/bitcoin-core/mining/)
- [Stratum V2 礦池協議](/tech/bitcoin-core/stratum-v2/)
