---
term: 閃電地址
termEn: Lightning Address
short: 閃電地址是長得像電子郵件的閃電網路收款識別碼，例如 satoshi@example.com，付款錢包會向該網域查詢並自動取得一張新發票。
aliases: [LN Address, 閃電網路地址]
category: lightning
difficulty: beginner
relatedTerms: [invoice, lightning-network, nostr]
---

閃電發票只能付一次而且會過期，不適合印在名片或個人頁上。閃電地址解決這個問題：錢包把 satoshi@example.com 轉成 https://example.com/.well-known/lnurlp/satoshi，向那台伺服器取得收款資訊與金額範圍，付款人輸入金額後，伺服器再即時產生一張新的發票。底層用的是 LNURL-pay 協定。

它可以重複使用，也常被填進 Nostr 個人檔案，讓別人直接打賞（zap）。

## 實例

向 `satoshi@example.com` 付 21,000 聰，錢包會依序發出兩個請求：

1. `GET https://example.com/.well-known/lnurlp/satoshi`：伺服器回覆 `"tag": "payRequest"`、可付的金額範圍 `minSendable` 與 `maxSendable`，以及 `callback` 網址。
2. `GET <callback>?amount=21000000`：單位是毫聰（21,000 × 1,000），伺服器回覆的 `pr` 欄位就是發票，開頭會是 `lnbc210u`。

`u` 代表百萬分之一 BTC，也就是 100 聰，210 × 100 = 21,000 聰。錢包會先核對發票金額和你輸入的是否相同，再付款。

## 常見誤解

「閃電地址和比特幣地址一樣，不靠任何人」：它依賴網域、HTTPS 與背後的收款服務，服務停止或網域易主，地址就失效或被別人接手。地址也會把收款與你的身分綁在一起，伺服器業者看得到誰在何時付了多少給你。

## 規格與原始碼

地址格式見 [LUD-16](https://github.com/lnurl/luds/blob/luds/16.md)（使用者名稱只能用小寫英文字母、數字與 `-`、`_`、`.`，支援標籤的服務另可用 `+`），請求流程見 [LUD-06](https://github.com/lnurl/luds/blob/luds/06.md)，發票金額的寫法見 [BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)。

## 深入閱讀

- [Lightning Address 運作方式](/tech/lightning/lightning-address/)
- [LNURL](/tech/lightning/lnurl/)
