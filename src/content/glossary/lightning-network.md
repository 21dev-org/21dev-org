---
term: 閃電網路
termEn: Lightning Network
short: 閃電網路是建立在比特幣之上的支付網路，由節點之間的支付通道組成，付款透過多個通道轉發，通常數秒內完成且手續費極低。
aliases: [LN, Layer 2]
category: lightning
difficulty: intermediate
relatedTerms: [channel, htlc, invoice, bitcoin, lsp, routing, bolt]
---

閃電網路把大量小額付款移到鏈下。兩個節點用一筆鏈上交易開通道，之後在通道裡更新餘額不必上鏈；沒有直接通道的雙方，可以經由中間節點轉發，HTLC 確保轉發途中沒有人能拿走錢。協定規格是一組名為 BOLT 的文件，LND、Core Lightning、Eclair、LDK 等實作彼此相容。

轉發節點收取的費用通常由固定費加上按金額比例的費用組成。網路規模（節點數、通道數、總容量）會變動，請看 [mempool.space 的閃電網路統計](https://mempool.space/lightning)。

## 實例

BOLT 7 的範例：節點 A 經由 B 付 4,999,999 毫聰（約 5,000 聰）給 C，B 的費率是基本費 200 毫聰加上百萬分之 2,000。手續費 = 200 + 4,999,999 × 2,000 ÷ 1,000,000 = 10,199 毫聰，約 10 聰。所以 A 送出 5,010,198 毫聰，B 只轉發 4,999,999 毫聰，全程沒有任何一筆鏈上交易。

## 為什麼重要

一條通道通常只需要開啟、關閉兩筆鏈上交易，中間不論更新幾次餘額都不佔區塊空間，小額付款因此不必和別人競標手續費。

## 常見誤解

「閃電網路是另一種幣」：通道裡流動的就是比特幣，只是暫時不上鏈。它也有取捨：收款需要入站流動性，自己架節點要維持上線與備份通道狀態。

「閃電網路的手續費一定比鏈上低」：閃電按金額收費，鏈上按交易大小收費。沿用上例 B 的費率，轉 1 BTC 要付約 200,000 聰；鏈上一筆約 141 vB 的一般付款，費率 10 sat/vB 時是 1,410 聰。金額很大時，走鏈上反而可能便宜。

## 規格與原始碼

費率公式與上面的範例在 [BOLT 7](https://github.com/lightning/bolts/blob/master/07-routing-gossip.md)，通道的建立、更新與關閉在 [BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)，全部規格的索引是 [BOLT 0](https://github.com/lightning/bolts/blob/master/00-introduction.md)。

## 深入閱讀

- [閃電網路基礎](/learn/lightning/basics/)
- [BOLT 規格總覽](/tech/lightning/bolt-overview/)
- [BOLT 規格原文](https://github.com/lightning/bolts)
