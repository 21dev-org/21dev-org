---
term: ECDSA
termEn: Elliptic Curve Digital Signature Algorithm
short: ECDSA 是比特幣從一開始就使用的橢圓曲線簽章演算法，在 secp256k1 曲線上運作，用於傳統輸出與 SegWit v0 輸出，Taproot 則改用 Schnorr。
aliases: [橢圓曲線數位簽章演算法, DER 簽章]
category: cryptography
difficulty: advanced
relatedTerms: [signature, schnorr, secp256k1, malleability, nonce]
---

ECDSA 簽章由兩個數 r 與 s 組成，比特幣以 DER 格式編碼，長度不固定，約 71 至 72 位元組（含結尾的 sighash 位元組）。BIP 66 把嚴格 DER 編碼定為共識規則。對同一則訊息，(r, s) 與 (r, n − s) 都是有效簽章，這是交易延展性的來源之一，所以 Bitcoin Core 的中繼政策只接受較小的那個 s 值。

簽名時使用的 nonce 必須保密且每次不同，重複使用或可被預測，私鑰就能被算出；libsecp256k1 依 RFC 6979 從私鑰與訊息推導 nonce 來避免這個問題。ECDSA 沒有 Schnorr 那樣的線性，多簽只能在腳本裡列出多個簽章，無法合併成一個。

## 深入閱讀

- [數位簽章：ECDSA 與 Schnorr](/learn/advanced/digital-signatures/)
- [BIP 66 導讀](/bips/bip-0066/)
