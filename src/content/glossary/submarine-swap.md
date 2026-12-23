---
term: 潛艇交換
termEn: Submarine Swap
short: 潛艇交換是讓鏈上比特幣與閃電網路付款互相交換的原子交換，兩邊以同一個付款雜湊鎖定，一方取款時公開原像，另一方就能取回對應的資金。
aliases: [Submarine Swap, Loop In, Loop Out, Reverse Swap, 反向交換]
category: lightning
difficulty: advanced
relatedTerms: [htlc, preimage, inbound-liquidity, timelock, lightning-network]
---

以鏈上換閃電為例：使用者把幣存進一個鏈上 HTLC 輸出，條件是「出示原像即可取走，否則逾時後退還使用者」；交換服務先在閃電網路上付款給使用者的發票，取得原像，再用它取走鏈上的幣。任一方中途停止，資金都能靠時間鎖退回，不需要信任對方。

反方向（閃電換鏈上，也稱 Loop Out 或反向交換）常用來取得入站流動性：把閃電通道的餘額付出去，換回鏈上的幣，通道對側就多出可收款的空間。鏈上那一步要付手續費，也要等確認，適合不急的金額調整。

## 深入閱讀

- [潛艇交換（Submarine Swaps）](/tech/lightning/submarine-swaps/)
- [Lightning Loop](/tech/lightning/lightning-loop/)
