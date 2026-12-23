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

## 深入閱讀

- [NIP 規範概覽](/tech/nostr/nips-overview/)
- [NIP-01 基本協定](/tech/nostr/nip-01/)
