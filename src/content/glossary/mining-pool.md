---
term: 礦池
termEn: Mining Pool
short: 礦池是把許多礦工的算力集合起來一起挖礦、再依各自貢獻分配獎勵的服務，讓小礦工的收入從偶爾一次變成穩定的小額入帳。
aliases: [挖礦池]
category: mining
difficulty: beginner
relatedTerms: [mining, hashrate, block-subsidy, coinbase, difficulty]
---

只有一兩台礦機的礦工，算力佔全網比例極小，靠自己平均要等上數十年才挖得到一個區塊。加入礦池後，礦池發給每台礦機難度較低的工作，礦機回報達標的部分解答（share），礦池據此估算每位礦工的貢獻；只要礦池中任何一台礦機挖到區塊，獎勵就依規則（例如 FPPS、PPLNS）分給所有人。

傳統上，區塊要放哪些交易由礦池決定，少數大礦池因此掌握很大的交易選擇權。Stratum V2 的 Job Declaration 讓礦工可以用自己節點產生的區塊模板，把這個權力交還給礦工。各礦池的出塊比例可在 [mempool.space](https://mempool.space/mining) 查看。

## 實例

以高度 981,312 的難度計算，平均要做 5.78 × 10^23 次雜湊才會出一個區塊。一台 200 TH/s 的礦機單獨挖，平均要等約 92 年；加入礦池後，同一台機器每天約可分到 9,300 聰（只算 3.125 BTC 的補貼，未計手續費與礦池抽成）。長期的期望值差不多，差別在收入是等一次大獎，還是每天入帳。

集中的程度也看得到：高度 839,881 到 840,000 這 120 個區塊，依 mempool.space 的歸類，Foundry USA 挖到 33 個、AntPool 28 個、F2Pool 20 個，三家合計 81 個，佔 67.5%。

## 常見誤解

「礦池是一個超大的礦工，能控制網路」：礦池背後是許多獨立礦工，算力可以隨時轉到別的礦池；但若礦工不在意，礦池確實能審查交易，這正是 Stratum V2 想改善的問題。

## 規格與原始碼

由礦工自選區塊模板的做法見 [Stratum V2 規格第 6 章](https://github.com/stratum-mining/sv2-spec/blob/main/06-Job-Declaration-Protocol.md)（Job Declaration Protocol）。

## 深入閱讀

- [Stratum V2](/tech/bitcoin-core/stratum-v2/)
- [挖礦技術細節](/tech/bitcoin-core/mining/)
