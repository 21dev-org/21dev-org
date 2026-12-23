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

## 實例

你開一條 1,000,000 聰的通道，資金全在你這側，這時能收的是 0。付出 300,000 聰後，對方那側有了 300,000 聰，你才有東西可收；但還要扣掉通道準備金，BOLT 2 建議的數字是通道總額的 1%，也就是 10,000 聰。所以這條通道這時最多能收 290,000 聰。

## 常見誤解

「開得出發票就收得到錢」：發票只是一張收款要求，錢包不檢查入站流動性也能產生。真的付款時，通道對面的節點因為自己那側餘額不夠，會以 `temporary_channel_failure` 退回，付款就失敗。收款前要看的是「可收款上限」，不是通道總容量。

## 規格與原始碼

準備金欄位 `channel_reserve_satoshis` 與 1% 的建議見 [BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)，轉送失敗的代碼見 [BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md)。

## 深入閱讀

- [Inbound Liquidity 入站容量](/tech/lightning/inbound-liquidity/)
- [流動性管理](/tech/lightning/liquidity/)
- [LSP 入門](/learn/lightning/lsp/)
