---
term: NIP
termEn: Nostr Implementation Possibilities
short: NIP 是 Nostr 協定的規格文件，NIP-01 定義事件格式與客戶端和中繼器之間的基本訊息，其他 NIP 則是可選擇實作的擴充，例如私訊、打賞與身分驗證。
aliases: [NIPs, Nostr 規格]
category: protocol
difficulty: beginner
relatedTerms: [nostr, nostr-event, relay, npub, zap]
---

NIP 以編號區分，集中在一個公開的程式碼庫中維護。只有 NIP-01 是所有實作都必須遵守的基礎；其他像是 NIP-05（DNS 識別碼）、NIP-19（bech32 編碼的 npub 等格式）、NIP-57（閃電打賞），客戶端與中繼器可以自行選擇支援哪些。中繼器能在 NIP-11 的資訊文件中列出自己支援的 NIP。

因為擴充是選用的，不同客戶端呈現的功能可能不一樣：一則長文或一個打賞，在不支援對應 NIP 的客戶端裡可能顯示不出來。

## 實例

想知道中繼器支援哪些 NIP，對它的網址發一個 HTTP 請求就行。NIP-11 收錄的範例：

```text
curl -H "Accept: application/nostr+json" https://nostr.wine

"supported_nips": [ 1, 2, 4, 9, 11, 40, 42, 50, 70, 77 ]
```

其中 40 是事件到期時間，42 是客戶端向中繼器驗證身分，50 是搜尋。

## 常見誤解

「清單上的 NIP 都該實作」：官方 README 寫明這不是檢查表，各軟體只挑用得到的部分。有編號也不代表建議使用，例如 NIP-04 的舊式加密私訊已被標為不建議，由 NIP-17 取代。

## 規格與原始碼

完整清單與收錄標準見 [NIP 的 README](https://github.com/nostr-protocol/nips/blob/master/README.md)：原則上要有至少兩個客戶端與一個中繼器完整實作。編號是兩位十六進位，所以也有 NIP-7D、NIP-C7 這樣的編號。中繼器資訊文件的格式見 [NIP-11](https://github.com/nostr-protocol/nips/blob/master/11.md)。

## 深入閱讀

- [NIP 規範概覽](/tech/nostr/nips-overview/)
- [NIP-01 基本協定](/tech/nostr/nip-01/)
