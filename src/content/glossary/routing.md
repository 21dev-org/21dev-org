---
term: 路由
termEn: Routing
short: 閃電網路的路由是付款方在通道圖中找出一條通往收款方的路徑，讓付款經過多個中間節點轉送，每一跳以 HTLC 確保整筆付款要嘛全成、要嘛全不成。
aliases: [Lightning Routing, 閃電路由, 尋路, Pathfinding]
category: lightning
difficulty: intermediate
relatedTerms: [lightning-network, htlc, channel, onion-routing, mpp]
---

閃電網路採用來源路由：付款方根據 gossip 收到的通道公告與更新，在自己這端算出完整路徑，再把每一跳的指示放進洋蔥封包。每個轉送節點收取手續費，由基本費加上依金額比例計算的費率組成，也各自要求一段時間鎖差額，路徑越長，總手續費與最長鎖定時間就越高。

困難在於公開的只有通道容量，每條通道兩側的實際餘額並不公開，付款方只能猜測。走不通時，失敗的節點回報錯誤，付款方排除該通道再試；多路徑支付把金額拆小，也能提高成功率。尋路演算法通常同時權衡手續費、時間鎖與過去的成功紀錄。

## 實例

BOLT 7 的範例：A 要經由 B 付 4,999,999 msat 給 C。B 的收費是基本費 200 msat 加上百萬分之 2,000，時間鎖差額 20 個區塊。

```text
手續費 = 200 + 4,999,999 × 2,000 ÷ 1,000,000 = 10,199 msat（捨去小數）
A 送出 = 4,999,999 + 10,199 = 5,010,198 msat
到期高度 = 目前高度 + 20（B）+ 18（C 的最後一跳）+ 42（混淆用的額外緩衝）
```

改走 D（基本費 400、百萬分之 4,000、差額 40）則要送出 5,020,398 msat，鎖定時間也多 20 個區塊。手續費與到期高度都從收款方往回推算，因為每個節點的費用取決於它要轉出的金額。

## 規格與原始碼

[BOLT 7](https://github.com/lightning/bolts/blob/master/07-routing-gossip.md)（通道公告、費用公式與這個範例）、[BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md)（洋蔥封包與失敗訊息）。

## 深入閱讀

- [閃電網路路由入門](/learn/lightning/routing/)
- [路由與尋路](/tech/lightning/routing/)
- [Pathfinding 路徑搜索](/tech/lightning/pathfinding/)
