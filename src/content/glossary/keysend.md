---
term: Keysend
termEn: Keysend
short: Keysend 是不需要發票的閃電付款方式，付款方自己產生原像並放進洋蔥封包交給收款方，只要知道對方的節點公鑰就能直接付款。
aliases: [Spontaneous Payment, 自發支付]
category: lightning
difficulty: intermediate
relatedTerms: [invoice, preimage, onion-routing, bolt12, lightning-network]
---

一般付款要先向收款方取得發票，原像由收款方產生。Keysend 把順序倒過來：付款方產生原像，算出付款雜湊，並把原像放在給最後一跳的洋蔥資料中（bLIP 3 指定的 TLV 類型 5482373484），收款方解開後就能收款。適合打賞、串流付款這類收款方不在線上開發票的情境。

代價是失去付款證明：原像原本由收款方掌握，能用來證明「對方確實收到了」；在 Keysend 中付款方自己就知道原像，無法以此證明。它也不在 BOLT 規格內，收款節點必須開啟支援。BOLT 12 Offers 提供了另一種不需事先開發票、又保留付款證明的做法。

## 深入閱讀

- [Keysend 自發支付](/tech/lightning/keysend/)
