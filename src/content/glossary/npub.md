---
term: npub
termEn: npub
short: npub 是 Nostr 公鑰給人閱讀的編碼格式，由 NIP-19 定義，把 32 位元組的公鑰以 bech32 編碼成 npub1 開頭的字串，可以放心公開分享給任何人。
aliases: [Nostr 公鑰]
category: cryptography
difficulty: beginner
relatedTerms: [nostr, public-key, private-key, address, nip-05]
---

Nostr 協定內部一律用 64 個十六進位字元表示公鑰，但公鑰、私鑰、事件 ID 都是 32 位元組，混在一起很容易貼錯。NIP-19 因此加上不同的 bech32 前綴：公鑰是 npub、私鑰是 nsec、事件是 note，並附帶檢查碼，打錯一個字就會被發現。

npub 就像你的帳號，可以印在名片、貼在個人頁。nsec 則等同密碼加身分證，任何人拿到它就能以你的名義發文，而且無法更換或撤銷，只能換一組新金鑰重新開始。

## 實例

NIP-19 的範例，同一把公鑰的兩種寫法：

```text
7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e
npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg
```

32 位元組共 256 位元，每 5 個位元編成一個字元，需要 52 個字元；加上開頭的 `npub1` 與 6 個字元的檢查碼，總長固定是 63 個字元。

## 為什麼重要

npub 只給人看、複製和輸入。寫進事件，或放進 NIP-05 的 `nostr.json` 時，規格要求一律用十六進位，不能放 npub。NIP-05 驗證失敗時，可以先檢查這一點。

## 常見誤解

「把 nsec 貼進網頁 App 登入很正常」：每多一個 App 經手私鑰，就多一分外洩風險。比較安全的做法是用瀏覽器擴充（NIP-07）或遠端簽署器（NIP-46），讓 App 請求簽章，私鑰留在原地。

## 規格與原始碼

各種前綴與範例見 [NIP-19](https://github.com/nostr-protocol/nips/blob/master/19.md)，編碼方式是 [BIP 173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki) 的 bech32（不是 bech32m），`nostr.json` 的格式見 [NIP-05](https://github.com/nostr-protocol/nips/blob/master/05.md)。

## 深入閱讀

- [NIP-19：bech32 編碼的實體](/tech/nostr/nip-19/)
- [Nostr 的金鑰](/tech/nostr/keys/)
