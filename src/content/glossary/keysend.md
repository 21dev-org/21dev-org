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

代價是失去付款證明：原像原本由收款方掌握，能用來證明「對方確實收到了」；在 Keysend 中付款方自己就知道原像，無法以此證明。它也不在 BOLT 規格內，收款節點要願意接受：LND 預設關閉，要設定 `accept-keysend=true`；Core Lightning 內建的 keysend 外掛則直接接受。BOLT 12 Offers 提供了另一種不需事先開發票、又保留付款證明的做法，bLIP 3 也預期 Keysend 日後會被這類方案取代。

## 實例

假設付款方選的原像是 `000102…1e1f` 這 32 個位元組（僅供示範，實際必須是亂數），付款雜湊就是它的 SHA-256：`630dcd2966c4336691125448bbb25b4ff412a49c732db2c8abc1b8581bd710dd`。寫進最後一跳洋蔥資料的記錄共 42 位元組：

```text
ff 0000000146c6616c   類型 5482373484（BigSize 編碼）
20                    長度 32
000102…1e1f           原像
```

收款方對原像做一次 SHA-256，和 HTLC 的付款雜湊相符，就能用它收款。類型編號是偶數，依 BOLT 1 的慣例，看不懂的節點必須拒絕，不會收到一筆解不開的錢。

## 規格與原始碼

[bLIP 3](https://github.com/lightning/blips/blob/master/blip-0003.md) 記錄了各實作通用的做法，TLV 與 BigSize 編碼見 [BOLT 1](https://github.com/lightning/bolts/blob/master/01-messaging.md)；收款端的處理可看 Core Lightning 的 [`plugins/keysend.c`](https://github.com/ElementsProject/lightning/blob/v26.12.1/plugins/keysend.c)。

## 深入閱讀

- [Keysend 自發支付](/tech/lightning/keysend/)
