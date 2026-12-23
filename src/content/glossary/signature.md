---
term: 數位簽章
termEn: Digital Signature
short: 數位簽章是用私鑰對一段資料計算出的證明，任何人都能用對應的公鑰驗證它，確認資料確實經私鑰持有者授權且未被改動。
aliases: [數位簽名, 簽名, Signature]
category: cryptography
difficulty: intermediate
relatedTerms: [private-key, public-key, transaction, schnorr, ecdsa, sighash]
---

比特幣交易的每個輸入都要附上簽名。簽名綁定的是交易的特定內容：sighash 旗標決定涵蓋哪些部分，最常見的 SIGHASH_ALL 涵蓋全部輸入與輸出，改動任何金額或收款腳本都會讓簽名失效。

比特幣使用兩種演算法：舊式與 SegWit v0 輸出使用的 ECDSA（DER 編碼，約 71 到 72 位元組），以及 Taproot 使用的 Schnorr（BIP 340，固定 64 位元組）。兩者都在 secp256k1 曲線上運作。簽名時需要的秘密 nonce 絕不能重複或被預測，否則私鑰可被算出。

## 常見誤解

「簽名就是用私鑰加密」：簽名不會把資料藏起來，交易內容與簽名都是公開的。它只證明「持有私鑰的人同意了這份資料」，而且不會洩露私鑰。

## 深入閱讀

- [數位簽章入門](/learn/advanced/digital-signatures/)
- [Sighash 類型](/tech/bitcoin-core/sighash/)
- [用地址簽署訊息](/tech/bitcoin-core/signmessage/)
