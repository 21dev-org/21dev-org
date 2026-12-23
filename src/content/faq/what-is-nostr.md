---
question: 'Nostr 是什麼？跟比特幣有什麼關係？'
short: 'Nostr 是一個開放的社交與訊息協定：你的身分是一對金鑰，貼文是用私鑰簽過的事件，送到你選的中繼器保存。它不是區塊鏈、沒有代幣，但用的是和比特幣相同的 secp256k1 與 BIP-340 簽章，並常與閃電支付結合。'
category: technical
order: 5
tags: [Nostr, 協定, 社交]
---

Nostr（Notes and Other Stuff Transmitted by Relays）是一個開放協定，用來發布與傳遞貼文、私訊等資料。它沒有公司、沒有帳號系統，**你的身分就是一對金鑰**，任何相容的客戶端都能用同一組金鑰登入。

**四個組成部分**

- **金鑰**：每個使用者有一對 secp256k1 金鑰，簽章照 BIP-340，和比特幣的 Schnorr 簽章相同。公鑰常以 npub 開頭顯示，私鑰以 nsec 開頭。
- **事件**：協定裡唯一的資料格式，包含 id、pubkey、created_at、kind、tags、content、sig。id 是把 pubkey、created_at、kind、tags、content 依固定格式序列化後算出的 SHA-256，sig 是對 id 的簽章，誰收到都能驗證真偽。
- **中繼器（relay）**：收下、保存並轉送事件的 WebSocket 伺服器，誰都能架。
- **客戶端**：使用者用的 App，自己決定連哪些中繼器、發布到哪裡、從哪裡讀。

**為什麼難以封鎖**

一個中繼器拒絕你，可以換別的；貼文同時存在多個中繼器上。因為每則內容都有簽章，中繼器無法偽造你的貼文，只能選擇不保存或不轉送。

**和比特幣的關係**

Nostr 不是區塊鏈，也沒有代幣。它與比特幣的連結在於共用密碼學，以及 NIP-57 定義的「Zap」：透過閃電網路付款打賞貼文，付款收據也以事件形式公開。NIP-47 則讓 App 連到你的閃電錢包代為付款。

**要注意的地方**

私鑰遺失或外流就無法撤換，身分跟著沒了，備份方式和助記詞一樣嚴謹。不要把 nsec 貼進來路不明的網頁；可以用 NIP-46 遠端簽章或 NIP-07 瀏覽器擴充保管。

延伸閱讀：[Nostr 技術文件總覽](/tech/nostr/)、[Nostr 協定](/tech/nostr/protocol/)、[NIP-01](/tech/nostr/nip-01/)、[NIP-57 Zaps](/tech/nostr/nip-57/)、[金鑰](/tech/nostr/keys/)。

原始資料：[NIP-01 基本協定](https://github.com/nostr-protocol/nips/blob/master/01.md)、[NIPs 儲存庫](https://github.com/nostr-protocol/nips)。
