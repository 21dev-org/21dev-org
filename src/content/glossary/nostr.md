---
term: Nostr
termEn: Notes and Other Stuff Transmitted by Relays
short: Nostr 是一個開放的社群通訊協定，使用者以一對 secp256k1 金鑰作為身分，簽好的事件交給多個中繼器轉送，不依賴任何單一平台。
aliases: [Nostr 協定, Nostr 協議]
category: protocol
difficulty: beginner
relatedTerms: [npub, public-key, private-key, schnorr, lightning-network, relay, nip, nostr-event]
---

Nostr 的基本單位是「事件」：一段帶有作者公鑰、時間、類型與內容的 JSON，用私鑰以 BIP 340 Schnorr 簽章。客戶端把事件送到使用者選擇的多個中繼器（relay），其他人的客戶端再從中繼器讀取並驗證簽名。中繼器只負責存放與轉送，無法偽造你的貼文；某個中繼器封鎖你，換一個就好，追蹤者與身分都跟著金鑰走。

協定由一系列 NIP 文件定義，NIP-01 規範事件格式。Nostr 和比特幣社群關係密切，常見的「zap」打賞就是附在事件上的閃電網路付款（NIP-57）。

## 常見誤解

「Nostr 是一個 App」：它是協定，Damus、Primal、Amethyst 等都是採用它的客戶端，同一組金鑰可以在不同 App 間通用。

## 深入閱讀

- [Nostr 協定總覽](/tech/nostr/protocol/)
- [NIP-01：基本事件格式](/tech/nostr/nip-01/)
- [中繼器](/tech/nostr/relays/)
