---
term: 礦池
termEn: Mining Pool
short: 礦池是把許多礦工的算力集合起來一起挖礦、再依各自貢獻分配獎勵的服務，讓小礦工的收入從偶爾一次變成穩定的小額入帳。
aliases: [挖礦池]
category: mining
difficulty: beginner
relatedTerms: [mining, hashrate, block-subsidy, coinbase, difficulty]
---

單一礦工的算力佔全網比例很小，可能好幾年都挖不到一個區塊。加入礦池後，礦池發給每台礦機難度較低的工作，礦機回報達標的部分解答（share），礦池據此估算每位礦工的貢獻；只要礦池中任何一台礦機挖到區塊，獎勵就依規則（例如 FPPS、PPLNS）分給所有人。

傳統上，區塊要放哪些交易由礦池決定，少數大礦池因此掌握很大的交易選擇權。Stratum V2 的 Job Declaration 讓礦工可以用自己節點產生的區塊模板，把這個權力交還給礦工。各礦池的出塊比例可在 [mempool.space](https://mempool.space/mining) 查看。

## 常見誤解

「礦池是一個超大的礦工，能控制網路」：礦池背後是許多獨立礦工，算力可以隨時轉到別的礦池；但若礦工不在意，礦池確實能審查交易，這正是 Stratum V2 想改善的問題。

## 深入閱讀

- [Stratum V2](/tech/bitcoin-core/stratum-v2/)
- [挖礦技術細節](/tech/bitcoin-core/mining/)
