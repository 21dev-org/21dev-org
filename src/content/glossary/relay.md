---
term: 中繼器
termEn: Relay
short: 中繼器是 Nostr 中負責接收、儲存與轉送事件的伺服器，客戶端透過 WebSocket 連線發布與訂閱，使用者可以同時使用多個中繼器。
aliases: [Relay, Nostr Relay, 中繼站]
category: protocol
difficulty: beginner
relatedTerms: [nostr, nostr-event, nip, npub]
---

NIP-01 定義了雙方的訊息：客戶端用 EVENT 發布事件、REQ 依條件訂閱、CLOSE 結束訂閱；中繼器以 EVENT 回傳符合的事件，以 EOSE 表示已送完儲存的事件，以 OK 回覆發布是否被接受，另有 CLOSED 與 NOTICE。中繼器之間不互相同步，資料要存在哪裡，由使用者自己選擇的中繼器組合決定。

事件都有作者的簽章，中繼器無法偽造或竄改內容，但可以拒收、刪除或不轉發。所以同時使用多個中繼器很重要，某一個封鎖你，追蹤者仍能從其他中繼器讀到你的貼文。中繼器也可以要求付費、身分驗證，或只服務特定社群。

## 深入閱讀

- [中繼器](/tech/nostr/relays/)
- [架設中繼器](/tech/nostr/relay-setup/)
