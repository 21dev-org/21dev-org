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

## 實例

同一組助記詞（11 個 abandon 加 about，BIP 39 的測試向量），只換密語：

| 密語     | 種子的開頭         | BIP 84 的第一個收款地址                      |
| -------- | ------------------ | -------------------------------------------- |
| （空）   | `5eb00bbddcf06908` | `bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu` |
| `TREZOR` | `c55257c360c07c72` | `bc1qv5rmq0kt9yz3pm36wvzct7p3x6mtgehjul0feu` |
| `trezor` | `f5057546039282b5` | `bc1q5x3xamec0z42e5g4zzan5h3ya6d6z4t39vgpsd` |

大小寫不同就是另一個錢包，從地址也看不出三者來自同一組助記詞。這組助記詞是公開的，切勿拿來收款。

## 為什麼重要

密語擋得住多久，要看它有多長。BIP 39 只做 2,048 輪 PBKDF2，算一次很快。假設一個執行緒算一次要 0.5 毫秒，6 個小寫英文字母的 26^6 ≈ 3.09 億種組合不到 2 天就能全部算完，多用幾個核心或顯示卡會更快。助記詞一旦外洩，應該盡快把資金移走，不要指望密語一直擋下去。

## 常見誤解

「密語就是錢包 App 的解鎖密碼」：App 或硬體錢包的 PIN 只保護那台裝置，換裝置還原時用不到；密語則是還原資金的必要條件，忘了就永遠拿不回來。密語要和助記詞分開備份，但兩者都要保存好。

## 規格與原始碼

[BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)：助記詞當作密碼、`mnemonic` 加上密語當作鹽，兩者先做 NFKD 正規化，再以 HMAC-SHA512 做 2,048 輪 PBKDF2，得到 64 位元組的種子。表中第一列的地址是 [BIP 84](https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki) 的範例。

## 深入閱讀

- [BIP 39 導讀](/bips/bip-0039/)
- [安全基礎](/learn/basics/security-basics/)
