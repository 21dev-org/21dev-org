---
term: 中繼器
termEn: Relay
short: 中繼器是 Nostr 中負責接收、儲存與轉送事件的伺服器，客戶端透過 WebSocket 連線發布與訂閱，使用者可以同時使用多個中繼器。
aliases: [Relay, Nostr Relay, 中繼站]
category: protocol
difficulty: beginner
relatedTerms: [nostr, nostr-event, nip, npub]
---

NIP-01 定義了雙方的訊息：客戶端用 EVENT 發布事件、REQ 依條件訂閱、CLOSE 結束訂閱；中繼器以 EVENT 回傳符合的事件，以 EOSE 表示已送完儲存的事件，以 OK 回覆發布是否被接受，另有 CLOSED 與 NOTICE。NIP-01 不要求中繼器之間互相同步，資料要存在哪裡，主要由使用者自己選擇的中繼器組合決定；選用的 NIP-77 另外定義了比對差異的同步方式，客戶端與中繼器、中繼器與中繼器之間都能使用。

事件都有作者的簽章，中繼器無法偽造或竄改內容，但可以拒收、刪除或不轉發。所以同時使用多個中繼器很重要，某一個封鎖你，追蹤者仍能從其他中繼器讀到你的貼文。中繼器也可以要求付費、身分驗證，或只服務特定社群。

## 實例

訂閱某個作者最近 20 則短文，客戶端與中繼器之間往來的訊息依序是：

```text
客戶端 → ["REQ","feed",{"authors":["<公鑰>"],"kinds":[1],"limit":20}]
中繼器 → ["EVENT","feed",{…事件…}]
中繼器 → ["EOSE","feed"]
客戶端 → ["CLOSE","feed"]
```

`EOSE` 之後訂閱仍然有效，新事件會繼續送來，直到客戶端送出 `CLOSE`。發布被拒時，原因寫在 `OK` 訊息裡，NIP-01 的範例是 `["OK","b1a649ebe8...",false,"pow: difficulty 26 is less than 30"]`：這個中繼器要求 30 位元的工作量證明，事件只有 26。

## 規格與原始碼

[NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md)（訊息格式與篩選條件）、[NIP-11](https://github.com/nostr-protocol/nips/blob/master/11.md)（中繼器公布自己的限制與費用）、[NIP-42](https://github.com/nostr-protocol/nips/blob/master/42.md)（身分驗證）、[NIP-65](https://github.com/nostr-protocol/nips/blob/master/65.md)（使用者公布自己的讀寫中繼器）、[NIP-77](https://github.com/nostr-protocol/nips/blob/master/77.md)（差異同步）。

## 深入閱讀

- [中繼器](/tech/nostr/relays/)
- [架設中繼器](/tech/nostr/relay-setup/)
