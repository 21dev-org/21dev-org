---
term: PSBT
termEn: Partially Signed Bitcoin Transaction
short: PSBT 是 BIP 174 定義的交易交換格式，讓尚未簽完的交易在錢包、硬體錢包與多簽參與者之間傳遞，各自加上簽章後再合併廣播。
aliases: [部分簽名交易]
category: transaction
difficulty: advanced
relatedTerms: [transaction, multisig, wallet, cold-storage, signature]
---

一筆交易要簽章，簽章的一方需要知道每個輸入花的是多少錢、用什麼腳本、對應哪條金鑰推導路徑，這些資訊不在原始交易裡。PSBT 把它們和交易打包在一起：一個全域區段，加上每個輸入、每個輸出各一個區段，以 key-value 格式儲存。Base64 編碼後一律以 cHNidP8 開頭。

典型流程：線上的錢包建立並補齊資訊，送到離線的硬體錢包簽署，再帶回來完成並廣播；多簽時則把同一份 PSBT 交給各個簽署者，最後合併。BIP 370 定義的第 2 版允許之後再新增輸入與輸出。

## 深入閱讀

- [PSBT 入門](/learn/intermediate/psbt/)
- [BIP 174 導讀](/bips/bip-0174/)
- [Bitcoin Core 的 PSBT 指令](/tech/bitcoin-core/psbt/)
