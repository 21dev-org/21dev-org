---
term: 多路徑支付
termEn: Multi-Path Payment
short: 多路徑支付是把一筆閃電付款拆成多個部分、分別走不同路徑送達的方式，收款方等所有部分到齊才一起收下，不再受單一通道餘額的限制。
aliases: [MPP, Multi-Part Payment, basic_mpp, 多部分付款]
category: lightning
difficulty: intermediate
relatedTerms: [routing, htlc, invoice, preimage, lightning-network]
---

每個部分都是一筆獨立的 HTLC，使用相同的付款雜湊，並在洋蔥封包中附上付款秘密與總金額。收款方收到的部分加總達到總金額之前，先不釋放原像；到齊後一次全部收下，付款因此仍是全有或全無。BOLT 4 建議，收款方從第一個部分抵達起至少等待 60 秒，逾時仍未到齊就以 `mpp_timeout` 退回全部。

公開資訊只有通道容量，大額付款常找不到一條餘額足夠的路徑；拆成小額後，每個部分更容易找到能走的路，成功率隨之提高。代價是每個部分各付一次轉送費中的基本費，部分越多，總手續費也可能越高。

## 深入閱讀

- [Multi-Path Payments 多路徑支付](/tech/lightning/mpp/)
- [MPP 拆分策略](/tech/lightning/mpp-splitting/)
