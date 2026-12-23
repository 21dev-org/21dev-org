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

## 實例

NIP-05 的範例：`bob@example.com` 查詢 `https://example.com/.well-known/nostr.json?name=bob`，回應

```json
{
  "names": {
    "bob": "b0635d6a9851d3aed0cd6c495b282167acf761729078d975fc341b22650b07b9"
  }
}
```

名稱只能使用 `a-z0-9-_.` 這些字元。

## 常見誤解

「nostr.json 裡填 npub 就好」：規格要求公鑰以小寫十六進位回傳，npub（NIP-19）只用於介面顯示。另外兩個常見的設定錯誤：端點不能回傳 HTTP 轉址（客戶端必須忽略），以及沒加 `Access-Control-Allow-Origin: *`，瀏覽器裡的網頁客戶端就無法驗證。

## 規格與原始碼

[NIP-05](https://github.com/nostr-protocol/nips/blob/master/05.md)。

## 深入閱讀

- [NIP-05 DNS 識別碼](/tech/nostr/nip-05/)
