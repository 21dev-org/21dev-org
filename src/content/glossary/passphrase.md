---
term: 密語
termEn: Passphrase
short: 密語是 BIP 39 允許在助記詞之外額外設定的一段文字，常被稱為第 25 個字，同一組助記詞配上不同密語會產生完全不同的錢包。
aliases: [BIP-39 Passphrase, 第 25 個字, 助記詞密碼]
category: wallet
difficulty: intermediate
relatedTerms: [seed-phrase, hd-wallet, cold-storage, hardware-wallet]
---

助記詞轉成種子時，BIP 39 會把密語一起放進 PBKDF2 運算。沒有設定時密語等於空字串；設定之後，只拿到助記詞的人只能打開一個空錢包，看不到真正的資金。這讓助記詞即使被偷看或被搜到，也多一道防線。

密語區分大小寫與空白，多打一個空格就是另一個錢包，而且錢包不會告訴你「密語錯了」，只會顯示一個沒有餘額的錢包。

## 常見誤解

「密語就是錢包 App 的解鎖密碼」：App 或硬體錢包的 PIN 只保護那台裝置，換裝置還原時用不到；密語則是還原資金的必要條件，忘了就永遠拿不回來。密語要和助記詞分開備份，但兩者都要保存好。

## 深入閱讀

- [BIP 39 導讀](/bips/bip-0039/)
- [安全基礎](/learn/basics/security-basics/)
