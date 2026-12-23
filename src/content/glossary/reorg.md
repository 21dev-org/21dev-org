---
term: 區塊重組
termEn: Chain Reorganization
short: 區塊重組是節點發現另一條累積工作量更多的分支後，撤銷目前鏈尾的區塊、改接到新分支上的過程，被撤銷區塊中的交易會回到記憶池。
aliases: [重組, Reorg, Reorganization]
category: protocol
difficulty: intermediate
relatedTerms: [fork, block, confirmation, double-spend, 51-attack]
---

兩位礦工幾乎同時挖到區塊時，網路暫時分成兩條分支；下一個區塊接在其中一條後，另一條的節點就會重組：撤銷原本的鏈尾區塊（利用撤銷資料把 UTXO 集合倒回去），再套用新分支的區塊。一個區塊深度的重組偶爾就會發生。

被撤銷的交易若沒有和新分支裡的交易衝突，會回到記憶池，之後多半會再被打包（被撤銷區塊的 coinbase 交易例外，它和花費它的交易都會消失）；若有衝突（例如被雙花），原交易就永遠失效。這就是 1 個確認仍有風險、大額交易要多等幾個確認的原因。

## 實例

2026 年 3 月 23 日發生過兩個區塊深的重組。兩條分支都從區塊 941,880 之後開始（時間是區塊頭裡的時間戳，UTC）：

| 高度    | 被淘汰的區塊                | 留在主鏈的區塊              |
| ------- | --------------------------- | --------------------------- |
| 941,881 | `…9f219eb2d9f3`（15:49:35） | `…1abdc1ec0cc6`（15:49:47） |
| 941,882 | `…746cf9687b2e`（15:51:19） | `…eb2723ccadd2`（15:51:25） |
| 941,883 | （無）                      | `…d81d1ef3aa8e`（15:54:49） |

高度 941,882 時兩邊的累積工作量相同，節點會留在自己先收到的那一條；[區塊 941,883](https://mempool.space/block/000000000000000000009c9acd0bc3207fa181f79f8573bf27d8a81d1ef3aa8e) 接上其中一條後，另一邊的節點就撤銷兩個區塊並切換過去。只在被淘汰分支裡的交易，原本顯示有 1 到 2 個確認，會回到未確認。

## 規格與原始碼

[`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp)（`ActivateBestChain`、`DisconnectTip`，以及把交易放回記憶池的 `MaybeUpdateMempoolForReorg`）、[過時區塊資料集](https://github.com/bitcoin-data/stale-blocks)、[BIP 50](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)（2013 年 3 月 0.7 與 0.8 版分裂的事後報告）。

## 深入閱讀

- [孤塊與過時區塊](/tech/bitcoin-core/orphan-blocks/)
- [共識規則](/tech/bitcoin-core/consensus/)
- [撤銷資料](/tech/bitcoin-core/undo-data/)
