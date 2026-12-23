---
term: 助記詞
termEn: Seed Phrase
short: 助記詞是依 BIP 39 從 2048 個單字的詞表中選出的 12、15、18、21 或 24 個字（最常見的是 12 與 24 字），用來備份錢包的種子，憑它就能在任何相容錢包還原全部的金鑰。
aliases: [種子詞, 恢復詞組, Mnemonic, Recovery Phrase]
category: wallet
difficulty: beginner
relatedTerms: [private-key, wallet, bip, cold-storage, passphrase, hd-wallet]
---

錢包先產生一段隨機熵（128 到 256 位元、每多 32 位元多 3 個字：12 字對應 128 位元，24 字對應 256 位元），加上檢查碼後切成每 11 位元一組，對應到詞表中的字。這串字經過 PBKDF2 運算得到種子，再依 BIP 32 推導出所有私鑰與地址。

BIP 39 可以額外設定一組密語（passphrase，常被稱為「第 25 個字」）。同一組助記詞配上不同密語，會得到完全不同的錢包；忘了密語，助記詞也救不回來。

保管原則：抄在紙上或刻在金屬板上、離線存放，不拍照、不存雲端、不輸入任何網站，並實際演練一次還原。

## 常見誤解

「助記詞就是私鑰」：它是產生種子的備份格式，一組助記詞能推導出無數把私鑰。也不是所有錢包都通用：有些錢包使用自己的格式，換錢包前要確認相容。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [BIP 39 導讀](/bips/bip-0039/)
- [HD 錢包](/learn/intermediate/hd-wallets/)
