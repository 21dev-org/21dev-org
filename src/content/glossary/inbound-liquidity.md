---
term: 入站流動性
termEn: Inbound Liquidity
short: 入站流動性是閃電通道中對方那一側的餘額，決定你最多能透過該通道收多少錢；單方注資的新通道資金都在開通者這側，所以一開始只能付不能收。
aliases: [Inbound Liquidity, 入站容量, Inbound Capacity, 收款容量]
category: lightning
difficulty: intermediate
relatedTerms: [channel, channel-capacity, lsp, submarine-swap, splicing]
---

付款把餘額從付款方這側移到對方那側，所以要收款，對方那側得先有錢。你自己開的通道，資金全在你這側，屬於出站流動性；要能收款，得有人向你開通道、你把錢付出去，或用其他方式把餘額換到對側。

取得入站流動性的常見方式包括：請 LSP 向你開通道，或在第一筆款項抵達時才開的 JIT 通道；透過流動性市集購買；用潛艇交換把閃電餘額換回鏈上，同時騰出收款空間。對經常收款的商家來說，這是經營閃電節點最主要的成本之一。

## 深入閱讀

- [Inbound Liquidity 入站容量](/tech/lightning/inbound-liquidity/)
- [流動性管理](/tech/lightning/liquidity/)
- [LSP 入門](/learn/lightning/lsp/)
