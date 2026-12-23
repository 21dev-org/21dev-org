---
term: 硬分叉
termEn: Hard Fork
short: 硬分叉是放寬或改變共識規則的協定變更，按新規則產生的區塊會被未升級的節點拒絕，如果有人始終不升級，鏈就會永久分成兩條。
aliases: [Hard Fork, 不相容升級]
category: protocol
difficulty: intermediate
relatedTerms: [fork, soft-fork, consensus, node]
---

軟分叉只收緊規則，新區塊在舊節點看來仍然有效；硬分叉則讓過去無效的東西變得有效，例如提高區塊大小上限或調高發行量（調低則是收緊規則，屬於軟分叉）。舊節點會把這些區塊當成違規而拒絕，繼續沿著舊規則的鏈前進，新舊節點從此看到兩條不同的鏈。

因此硬分叉需要幾乎所有節點都升級，才不會造成分裂。比特幣的協定升級大多以軟分叉進行；2017 年 8 月的 Bitcoin Cash 則是以硬分叉分出的另一條鏈，分叉前的餘額在兩條鏈上各有一份。

## 實例

Bitcoin Cash 的規格訂了兩個條件：鏈頂的過去中位時間（MTP）到達 2017-08-01 12:20:00 UTC 之後，下一個區塊就是分叉區塊，而且必須大於 1,000,000 位元組。[高度 478,558](https://mempool.space/block/0000000000000000011865af4122fe3b144e2cbeea86142e8ff2fb4107352d43) 的 MTP 是 12:37:28，是第一個越過門檻的區塊，兩條鏈因此從 478,559 分開。比特幣這邊的 [478,559](https://mempool.space/block/00000000000000000019f112ec0a9982926f1258cdcc558dd7c3b7e5dc7fa148) 只有 272,502 位元組，在 Bitcoin Cash 那邊無效；大於 1,000,000 位元組的分叉區塊，在比特幣這邊也無效。兩邊互不承認，之後累積再多工作量也不會併回同一條鏈。

## 為什麼重要

沒升級的節點只在自己認為合法的鏈當中挑工作量最多的，新鏈的算力再高也不會跟過去。所以硬分叉能不能成，取決於使用者、商家與節點願不願意換軟體，不是礦工說了算。

## 常見誤解

「比特幣從來沒有硬分叉過」：2013 年 8 月 16 日，主網接受了[區塊 252,451](https://mempool.space/block/0000000000000024b58eeb1134432f00497a6a860412996e7a260f47126eed07)，沒有修補的舊版節點因此脫離網路。0.8 版之前使用的 Berkeley DB 設定了鎖的數量上限，BIP 50 指出這個設定無意間成了一條共識規則；事後放寬它，就符合硬分叉的定義。

## 規格與原始碼

軟分叉與硬分叉的定義見 [BIP 123](https://github.com/bitcoin/bips/blob/master/bip-0123.mediawiki)，Bitcoin Cash 的分叉規則見 [UAHF 規格](https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/uahf-technical-spec.md)，2013 年的事件見 [BIP 50](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)。

## 深入閱讀

- [軟分叉啟用](/tech/bitcoin-core/softforks/)
- [共識規則](/tech/bitcoin-core/consensus/)
