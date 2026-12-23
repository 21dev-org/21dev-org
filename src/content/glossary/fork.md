---
term: 分叉
termEn: Fork
short: 分叉有兩種意思，一是區塊鏈暫時分成兩條分支，由累積工作量決定去留；二是協定規則的變更，分為軟分叉與硬分叉。
aliases: [分岔]
category: protocol
difficulty: intermediate
relatedTerms: [consensus, blockchain, block, soft-fork, reorg, hard-fork]
---

鏈的分叉：兩位礦工幾乎同時挖到同高度的區塊，網路暫時出現兩條分支。下一個區塊接在哪條後面，哪條就累積較多工作量，另一條上的區塊成為過時區塊（stale block），其中的交易回到記憶池。這種情況偶爾發生，通常一兩個區塊內就收斂。

規則的分叉：軟分叉收緊規則，舊節點仍接受新區塊，例如 SegWit（2017）與 Taproot（2021）；硬分叉放寬或改變規則，舊節點會拒絕新區塊，若雙方都不讓步就會永久分裂，例如 2017 年 8 月分出的 Bitcoin Cash。

## 實例

Bitcoin Cash 與比特幣共用到高度 478,558 為止的所有區塊，2017 年 8 月 1 日從下一個區塊起各走各的。2013 年 3 月的分裂則是意外：高度 225,430 的大區塊超出舊版資料庫的鎖數量上限，部分舊節點拒絕、0.8 版接受。礦池降版後，全網回到同一條鏈，沒有產生新的幣。

## 常見誤解

「分叉會讓幣變兩倍」：只有出現永久分裂的硬分叉，分叉前的餘額才會在兩條鏈上各有一份，而且新鏈的幣價值由市場決定。暫時的鏈分叉不會產生任何新幣。

## 規格與原始碼

2013 年事件的報告是 [BIP 50](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)，各次軟分叉的啟用高度在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp)（SegWit 為 481,824）。Bitcoin Cash 的分叉高度見 [Bitcoin ABC 原始碼](https://github.com/Bitcoin-ABC/bitcoin-abc/blob/master/src/kernel/chainparams.cpp) 的 `uahfHeight`。

## 深入閱讀

- [軟分叉的啟用方式](/tech/bitcoin-core/softforks/)
- [孤塊與過時區塊](/tech/bitcoin-core/orphan-blocks/)
- [共識規則](/tech/bitcoin-core/consensus/)
