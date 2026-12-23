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

## 深入閱讀

- [閃電網路路由入門](/learn/lightning/routing/)
- [路由與尋路](/tech/lightning/routing/)
- [Pathfinding 路徑搜索](/tech/lightning/pathfinding/)
