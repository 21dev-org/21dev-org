---
term: 通道容量
termEn: Channel Capacity
short: 通道容量是一條閃電通道的注資交易鎖定的總金額；雙方的餘額加上進行中的 HTLC、承諾交易手續費與錨定輸出（若有），合計就等於這個容量。
aliases: [Channel Capacity, 容量]
category: lightning
difficulty: beginner
relatedTerms: [channel, inbound-liquidity, lightning-network, splicing, htlc]
---

容量由注資輸出的金額決定，關閉或拼接之前都不會變；每次付款只改變雙方怎麼分配這筆錢。通道公告指出注資輸出在鏈上的位置，其他節點據此從鏈上讀出容量；雙方各自的餘額則不公開，這也是路由時要猜測餘額的原因。每一方的餘額中還有一小部分是通道預留金，不能全部花光，確保作弊時有東西可以被懲罰。

BOLT 2 原本規定注資金額必須小於 2²⁴ sat（約 0.168 BTC），雙方都支援 `option_support_large_channel` 時才能開更大的通道，俗稱 wumbo 通道。

## 深入閱讀

- [Channel Capacity 通道容量](/tech/lightning/channel-capacity/)
- [Wumbo 大額通道](/tech/lightning/wumbo-channels/)
