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

比特幣到處用到雜湊：區塊頭和交易 ID 是做兩次 SHA-256 的結果；挖礦就是不斷改變區塊頭，找出不大於目標值的雜湊；舊式地址用 HASH160（先 SHA-256 再 RIPEMD-160）縮短公鑰；Taproot 則使用加上用途標籤的 tagged hash，避免不同用途的雜湊互相混用。

## 實例

`bitcoin` 與 `Bitcoin` 只差 1 個位元（小寫 b 與大寫 B），SHA-256 的結果卻完全不同，256 個位元中有 138 個不一樣：

```text
SHA-256("bitcoin") = 6b88c087247aa2f07ee1c5956b8e1a9f4c7f892a70e324f1bb3d161e05ca107b
SHA-256("Bitcoin") = b4056df6691f8dc72e56302ddad345d65fead3ead9299609a826e2344eb63aa4
```

在 macOS 終端機輸入 `printf bitcoin | shasum -a 256` 就能自己驗證，Linux 改用 `sha256sum`。

## 為什麼重要

雜湊讓節點用 32 位元組就能代表任意大的資料。區塊裡不論有幾千筆交易，區塊頭只放 32 位元組的 Merkle 根；改動任何一筆交易，Merkle 根和區塊雜湊都會跟著變，後面的區塊也就接不上了。

## 常見誤解

「雜湊是一種加密」：加密可以用金鑰解回原文，雜湊沒有金鑰，也沒有「解密」這回事。比特幣的安全性靠的是簽章與雜湊，鏈上資料本身並沒有加密。

## 規格與原始碼

SHA-256 的標準是 NIST 的 [FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)；Bitcoin Core 的雙重 SHA-256（`CHash256`）與 HASH160（`CHash160`）在 [`src/hash.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/hash.h)；tagged hash 定義於 [BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)。

## 深入閱讀

- [Tagged hash](/tech/bitcoin-core/tagged-hashes/)
- [Merkle 樹](/tech/bitcoin-core/merkle-tree/)
- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
