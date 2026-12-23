---
term: 雜湊
termEn: Hash
short: 雜湊函數把任意長度的資料轉成固定長度的摘要，同樣輸入一定得到同樣結果，但無法反推輸入，比特幣主要使用 SHA-256。
aliases: [散列, Hash Value]
category: cryptography
difficulty: beginner
relatedTerms: [mining, merkle-tree, proof-of-work, block]
---

好的密碼學雜湊函數有三個性質：給定輸出找不到輸入（抗原像）、找不到兩個不同輸入得到同一輸出（抗碰撞）、輸入改一個位元，輸出就面目全非。

比特幣到處用到雜湊：區塊頭和交易 ID 是做兩次 SHA-256 的結果；挖礦就是不斷改變區塊頭，找出小於目標值的雜湊；舊式地址用 HASH160（先 SHA-256 再 RIPEMD-160）縮短公鑰；Taproot 則使用加上用途標籤的 tagged hash，避免不同用途的雜湊互相混用。

## 常見誤解

「雜湊是一種加密」：加密可以用金鑰解回原文，雜湊沒有金鑰，也沒有「解密」這回事。比特幣的安全性靠的是簽章與雜湊，鏈上資料本身並沒有加密。

## 深入閱讀

- [Tagged hash](/tech/bitcoin-core/tagged-hashes/)
- [Merkle 樹](/tech/bitcoin-core/merkle-tree/)
- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
