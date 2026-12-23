---
term: Nostr
termEn: Notes and Other Stuff Transmitted by Relays
short: Nostr 是一個開放的社群通訊協定，使用者以一對 secp256k1 金鑰作為身分，簽好的事件交給多個中繼器轉送，不依賴任何單一平台。
aliases: [Nostr 協定, Nostr 協議]
category: protocol
difficulty: beginner
relatedTerms: [npub, public-key, private-key, schnorr, lightning-network, relay, nip, nostr-event]
---

Nostr 的基本單位是「事件」：一段帶有作者公鑰、時間、類型與內容的 JSON，用私鑰以 BIP 340 Schnorr 簽章。客戶端把事件送到使用者選擇的多個中繼器（relay），其他人的客戶端再從中繼器讀取並驗證簽章。中繼器只負責存放與轉送，無法偽造你的貼文；某個中繼器封鎖你，換一個就好，追蹤者與身分都跟著金鑰走。

協定由一系列 NIP 文件定義，NIP-01 規範事件格式。Nostr 和比特幣社群關係密切，常見的「zap」打賞就是附在事件上的閃電網路付款（NIP-57）。

## 實例

事件的 `id` 是對這個 JSON 陣列序列化後取 SHA-256：

```
[0, <pubkey>, <created_at>, <kind>, <tags>, <content>]
```

`id` 與 `pubkey` 都是 32 位元組、以小寫十六進位表示，`sig` 是 64 位元組的 Schnorr 簽章。`kind` 是 0 到 65535 的整數，例如 0 是使用者資料（名稱、簡介、頭像）。序列化規則寫得很細（空白、跳脫字元），實作稍有不同就會算出不同的 id，簽章也就驗不過。

## 常見誤解

「Nostr 是一個 App」：它是協定，Damus、Primal、Amethyst 等都是採用它的客戶端，同一組金鑰可以在不同 App 間通用。

## 規格與原始碼

[NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md)（事件格式、序列化與中繼器協定）、[NIP-19](https://github.com/nostr-protocol/nips/blob/master/19.md)（npub 等顯示用編碼）、[NIP-57](https://github.com/nostr-protocol/nips/blob/master/57.md)（zap）。

## 深入閱讀

- [Nostr 協定總覽](/tech/nostr/protocol/)
- [NIP-01：基本事件格式](/tech/nostr/nip-01/)
- [中繼器](/tech/nostr/relays/)
