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

## 深入閱讀

- [BOLT 12 Offers：可重複使用的收款碼](/tech/lightning/bolt12-offers/)
- [Onion Messages 洋蔥訊息](/tech/lightning/onion-messages/)
