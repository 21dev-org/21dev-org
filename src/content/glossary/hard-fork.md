---
term: 硬分叉
termEn: Hard Fork
short: 硬分叉是放寬或改變共識規則的協定變更，按新規則產生的區塊會被未升級的節點拒絕，如果有人始終不升級，鏈就會永久分成兩條。
aliases: [Hard Fork, 不相容升級]
category: protocol
difficulty: intermediate
relatedTerms: [fork, soft-fork, consensus, node]
---

軟分叉只收緊規則，新區塊在舊節點看來仍然有效；硬分叉則讓過去無效的東西變得有效，例如提高區塊大小上限或改變發行量。舊節點會把這些區塊當成違規而拒絕，繼續沿著舊規則的鏈前進，新舊節點從此看到兩條不同的鏈。

因此硬分叉需要幾乎所有節點都升級，才不會造成分裂。比特幣的協定升級大多以軟分叉進行；2017 年 8 月的 Bitcoin Cash 則是以硬分叉分出的另一條鏈，分叉前的餘額在兩條鏈上各有一份。

## 深入閱讀

- [軟分叉啟用](/tech/bitcoin-core/softforks/)
- [共識規則](/tech/bitcoin-core/consensus/)
