---
term: 區塊重組
termEn: Chain Reorganization
short: 區塊重組是節點發現另一條累積工作量更多的分支後，撤銷目前鏈尾的區塊、改接到新分支上的過程，被撤銷區塊中的交易會回到記憶池。
aliases: [重組, Reorg, Reorganization]
category: protocol
difficulty: intermediate
relatedTerms: [fork, block, confirmation, double-spend, 51-attack]
---

兩位礦工幾乎同時挖到區塊時，網路暫時分成兩條分支；下一個區塊接在其中一條後，另一條的節點就會重組：撤銷原本的鏈尾區塊（利用撤銷資料把 UTXO 集合倒回去），再套用新分支的區塊。一個區塊深度的重組偶爾就會發生，通常在數秒內完成。

被撤銷的交易若沒有和新分支裡的交易衝突，會回到記憶池，之後多半會再被打包；若有衝突（例如被雙花），原交易就永遠失效。這就是 1 個確認仍有風險、大額交易要多等幾個確認的原因。

## 深入閱讀

- [孤塊與過時區塊](/tech/bitcoin-core/orphan-blocks/)
- [共識規則](/tech/bitcoin-core/consensus/)
- [撤銷資料](/tech/bitcoin-core/undo-data/)
