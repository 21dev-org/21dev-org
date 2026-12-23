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

## 常見誤解

「閃電網路是另一種幣」：通道裡流動的就是比特幣，只是暫時不上鏈。它也有取捨：收款需要入站流動性，自己架節點要維持上線與備份通道狀態。

## 深入閱讀

- [閃電網路基礎](/learn/lightning/basics/)
- [BOLT 規格總覽](/tech/lightning/bolt-overview/)
- [BOLT 規格原文](https://github.com/lightning/bolts)
