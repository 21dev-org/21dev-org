---
term: 51% 攻擊
termEn: 51% Attack
short: 51% 攻擊指掌握過半全網算力的一方，能比其他礦工更快延長自己的私有鏈，藉由重組推翻自己付過的交易或拒絕打包特定交易。
aliases: [多數算力攻擊, Majority Attack]
category: security
difficulty: intermediate
relatedTerms: [double-spend, hashrate, proof-of-work, confirmation, reorg]
---

攻擊者先付款給商家，同時私下挖一條不含這筆付款的鏈；等商家出貨後公開私有鏈，因為累積工作量更多，全網節點會重組到這條鏈上，原本的付款就消失了。算力過半時這件事遲早會成功；算力不到一半也有機會，只是成功率隨確認數快速下降。

它做不到的事：偷走別人的幣（沒有私鑰就簽不出合法交易）、憑空增發、改變共識規則，這些都會被全節點拒絕。比特幣主網至今沒有發生過成功的 51% 攻擊，但 Ethereum Classic、Bitcoin Gold 等算力較小的鏈曾遭受造成交易所損失的深度重組。

## 深入閱讀

- [51% 攻擊與確認數機率](/tech/bitcoin-core/51-attack/)
- [自私挖礦](/tech/bitcoin-core/selfish-mining/)
