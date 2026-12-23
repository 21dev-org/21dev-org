---
term: Nostr 事件
termEn: Nostr Event
short: 事件是 Nostr 唯一的資料單位，一段含作者公鑰、時間、類型、標籤、內容與簽章的 JSON，作者以 Schnorr 簽章，任何人都能驗證。
aliases: [Event, Nostr Event, kind]
category: protocol
difficulty: intermediate
relatedTerms: [nostr, nip, relay, schnorr, npub]
---

id 是把作者公鑰、建立時間、kind、tags 與 content 依固定格式序列化後的 SHA-256 雜湊，sig 則是作者對 id 的 BIP 340 簽章。kind 決定事件的類型與中繼器怎麼保存：例如 0 是個人資料、1 是短文、3 是追蹤清單；10000 到 19999 是可取代事件，只保留同一作者的最新一筆；20000 到 29999 是暫時性事件，中繼器不必保存；30000 到 39999 是可定址事件，以 kind、作者與 d 標籤識別。

貼文、按讚、私訊、個人資料都是事件，差別只在 kind 與內容。因為每筆事件都自帶簽章，它可以從任何中繼器取得、轉存到別處，內容都能被驗證沒有被改過。

## 深入閱讀

- [事件](/tech/nostr/events/)
- [NIP-01 基本協定](/tech/nostr/nip-01/)
