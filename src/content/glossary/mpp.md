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

## 實例

要付 1,000,000 聰，三條通道的可用餘額分別是 400,000、350,000、300,000 聰，沒有一條夠用。拆成 390,000、340,000、270,000 聰三個部分就付得出去：三個 HTLC 用同一個付款雜湊，洋蔥裡的 `total_msat` 都寫 1,000,000,000（毫聰）。

費用方面，假設每條路徑都收基本費 1 聰加百萬分之 100：一次付清是 1 + 100 = 101 聰，拆成 10 個部分是 10 × 1 + 100 = 110 聰。

## 為什麼重要

收款方不能提早收下先到的部分。所有部分共用同一個原像，只要釋放一次，路徑上的節點就能拿它領走其他還沒送達的部分，所以 BOLT 4 規定總額到齊前一個都不能收。

## 規格與原始碼

[BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md) 的 Basic Multi-Part Payments 一節；功能位元 `basic_mpp`（16/17）定義在 [BOLT 9](https://github.com/lightning/bolts/blob/master/09-features.md)。

## 深入閱讀

- [Multi-Path Payments 多路徑支付](/tech/lightning/mpp/)
- [MPP 拆分策略](/tech/lightning/mpp-splitting/)
