---
term: Zap
termEn: Zap
short: Zap 是 NIP-57 定義的 Nostr 閃電打賞，付款方送出 kind 9734 的打賞請求以取得發票，收款方的錢包服務在發票付清後發布 kind 9735 的收據事件。
aliases: [Zaps, 打賞, 閃電打賞, NIP-57]
category: protocol
difficulty: intermediate
relatedTerms: [nostr, lightning-address, invoice, nostr-event]
---

收款方在個人資料中填寫支援 Nostr 的 LNURL 或閃電地址。付款方的客戶端簽一筆打賞請求，但不發布到中繼器，而是送到收款方的 LNURL 服務換取發票；付款完成後，該服務以自己的金鑰簽一份打賞收據，發布到請求中指定的中繼器，其他人就能在貼文下看到打賞紀錄。

NIP-57 明確說明，打賞收據不是付款證明，它只代表某個服務開出了發票，並聲稱發票已付清；實作不誠實時，收據可能是假的。客戶端應確認收據確實由收款方 LNURL 服務公布的公鑰簽署。

## 實例

金額在三個地方出現，單位不同，容易看錯：

- 打賞請求的 `amount` 標籤以千分之一聰（msat）計，`["amount","21000"]` 是 21 聰。
- 發票開頭的 `lnbc10u` 表示 10 微比特幣，也就是 1,000 聰。
- 請求有 `amount` 標籤時，發票金額必須與它相等，客戶端要檢查這一點。

NIP-57 的收據範例附有原像，對它做 SHA-256，結果與範例發票的付款雜湊相同：

```text
原像          5d006d2cf1e73c7148e7519a4c68adc81642ce0e25a432b2434c99f97344c15f
payment_hash  96c772a829fb7c780410f1d85cf12a89e8b3c78c0bac5fb47f62758bf961ec30
```

一則貼文也能把打賞分給多人：`zap` 標籤的權重若是 1、1、2，三人各得 25%、25%、50%。

## 規格與原始碼

[NIP-57](https://github.com/nostr-protocol/nips/blob/master/57.md)（請求、收據、檢查步驟與分帳）、[BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)（發票的金額單位）、[LUD-06](https://github.com/lnurl/luds/blob/luds/06.md)（LNURL-pay）、[LUD-16](https://github.com/lnurl/luds/blob/luds/16.md)（閃電地址）。

## 深入閱讀

- [NIP-57：Zaps 閃電打賞](/tech/nostr/nip-57/)
