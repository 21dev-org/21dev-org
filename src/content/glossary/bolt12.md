---
term: BOLT 12 Offer
termEn: BOLT 12 Offers
short: BOLT 12 Offer 是可重複使用的閃電網路收款碼，付款方掃描後透過洋蔥訊息向收款方索取一次性發票，收款方不必事先為每筆付款產生發票，也可用盲化路徑隱藏自己的節點。
aliases: [Offers, BOLT12, lno]
category: lightning
difficulty: intermediate
relatedTerms: [invoice, lightning-address, onion-routing, bolt, lightning-network]
---

BOLT 11 發票只能付一次，而且必須由收款方即時產生。Offer 是一串以 lno 開頭的靜態字串，可以印在海報或放在個人頁上。付款方的錢包讀取後送出發票請求（invoice_request），收款方回傳真正的發票，再照一般閃電付款完成，整個交換都走洋蔥訊息，不需要網頁伺服器。

Offer 可以只提供盲化路徑，付款方不知道收款節點是誰。BOLT 12 在 2024 年併入規格，各錢包的支援程度不一。

## 實例

BOLT 12 測試向量中最精簡的 offer 只帶一個欄位，型別 22 的 `offer_issuer_id`（33 位元組的節點公鑰）：

```
lno1zcss9mk8y3wkklfvevcrszlmu23kfrxh49px20665dqwmn4p72pksese
```

## 常見誤解

「lno 字串是 bech32m，有檢查碼」：它借用 bech32 的字元集，但規格明說沒有檢查碼；較長的字串可以用 `+` 斷行，解析時會移除。

## 規格與原始碼

[BOLT 12](https://github.com/lightning/bolts/blob/master/12-offer-encoding.md) 與其[測試向量](https://github.com/lightning/bolts/blob/master/bolt12/offers-test.json)；洋蔥訊息見 [BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md)。

## 深入閱讀

- [BOLT 12 Offers：可重複使用的收款碼](/tech/lightning/bolt12-offers/)
- [Onion Messages 洋蔥訊息](/tech/lightning/onion-messages/)
