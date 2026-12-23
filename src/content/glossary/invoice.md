---
term: 發票
termEn: Invoice
short: 閃電發票是收款方產生的付款請求字串，主網以 lnbc 開頭，內含付款雜湊、到期時間、可選的金額與收款節點的簽章，只能付一次。
aliases: [閃電發票, Lightning Invoice, BOLT11]
category: lightning
difficulty: beginner
relatedTerms: [lightning-network, channel, htlc, lightning-address, bolt12, preimage]
---

最常見的格式是 BOLT 11：一段 bech32 編碼的字串，前綴標示網路（主網 lnbc、testnet lntb、signet lntbs、regtest lnbcrt），後面可帶金額。內容包括付款雜湊、付款秘密值、描述、到期時間（預設 3600 秒），以及可選的路由提示，最後由收款節點簽章。不帶金額的發票由付款方自行決定金額。

每張發票對應一個付款雜湊，付過一次就不該再付。需要重複收款時，可以改用 BOLT 12 offer，或是 Lightning Address 這類每次自動產生新發票的服務。

## 實例

BOLT 11 的範例「付 3 美元買一杯咖啡，一分鐘內有效」以 `lnbc2500u1…` 開頭：`lnbc` 是主網，`2500u` 是 2500 微比特幣（`u` 代表乘以 0.000001），也就是 0.0025 BTC、250,000 聰；`1` 是 bech32 的分隔符，後面的資料區中到期時間欄位設為 60 秒。

## 常見誤解

「發票就像地址，可以一直收款」：發票會過期，而且只能付一次；把舊發票存起來重複使用，付款通常會失敗。

## 規格與原始碼

[BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)（欄位定義與範例發票，含預設到期 3600 秒、`min_final_cltv_expiry_delta` 預設 18）。

## 深入閱讀

- [閃電發票入門](/learn/lightning/invoices/)
- [BOLT 11 欄位拆解](/tech/lightning/bolt-invoice/)
- [BOLT 12 Offers](/tech/lightning/bolt12-offers/)
