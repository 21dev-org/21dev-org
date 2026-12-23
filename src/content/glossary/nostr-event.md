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

## 實例

NIP-13 附的一則真實事件：

```json
{
  "id": "000006d8c378af1779d2feebc7603a125d99eca0ccf1085959b307f64e5dd358",
  "pubkey": "a48380f4cfcc1ad5378294fcac36439770f9c878dd880ffa94bb74ea54a6f243",
  "created_at": 1651794653,
  "kind": 1,
  "tags": [["nonce", "776797", "20"]],
  "content": "It's just me mining my own business",
  "sig": "284622fc0a3f4f1303455d5175f7ba962a3300d136085b9566801bc2e0699de0c7e31e44c81fb40ad9049173742e904713c3594a1da0fc5d2382a25c11aba977"
}
```

把 `[0,"a48380f4…a6f243",1651794653,1,[["nonce","776797","20"]],"It's just me mining my own business"]`（公鑰要填完整的 64 個字元）不加多餘空白，做一次 SHA-256，結果就是 id；再用公鑰驗證 sig，也確實成立。這則短文還附了工作量證明：id 開頭有 21 個 0 位元，達到它承諾的 20 個。

## 常見誤解

「貼文刪掉就消失了」：NIP-09 的刪除是再發一則 kind 5 的「刪除請求」，中繼器應該配合，但沒有人能保證。規格也說明，要從所有中繼器與客戶端刪除事件是不可能的，公開發布前就要當作收不回來。

## 規格與原始碼

事件格式、序列化規則與 kind 的分段見 [NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md)，工作量證明見 [NIP-13](https://github.com/nostr-protocol/nips/blob/master/13.md)，刪除請求見 [NIP-09](https://github.com/nostr-protocol/nips/blob/master/09.md)。

## 深入閱讀

- [事件](/tech/nostr/events/)
- [NIP-01 基本協定](/tech/nostr/nip-01/)
