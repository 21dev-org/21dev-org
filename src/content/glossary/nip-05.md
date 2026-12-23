---
term: NIP-05
termEn: NIP-05 DNS Identifier
short: NIP-05 是把 Nostr 公鑰對應到 name@domain 形式識別碼的規格，客戶端向該網域的 /.well-known/nostr.json 查詢，確認回傳的公鑰相符。
aliases: [Nostr 識別碼, DNS 識別碼, Internet Identifier]
category: protocol
difficulty: beginner
relatedTerms: [npub, nostr, lightning-address]
---

使用者在個人資料中填入 `bob@example.com`，客戶端就向 `https://example.com/.well-known/nostr.json?name=bob` 發出請求，如果回應中 bob 對應的公鑰與這位使用者相同，就顯示這個識別碼。名稱是底線 `_` 時代表網域本身，客戶端可以只顯示網域。回應中也可以附上這把公鑰常用的中繼器。

NIP-05 證明的是「這個網域的管理者認可這把公鑰」，不是真實身分驗證。網域易主或伺服器設定改變，對應就可能消失或改變；身分的根基始終是金鑰本身。

## 深入閱讀

- [NIP-05 DNS 識別碼](/tech/nostr/nip-05/)
