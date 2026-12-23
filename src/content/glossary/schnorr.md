---
term: Schnorr 簽章
termEn: Schnorr Signature
short: Schnorr 簽章是 Taproot 升級透過 BIP 340 引入比特幣的簽章方案，簽章固定 64 位元組，數學上可線性組合，讓多把金鑰能聚合成一把。
aliases: [BIP-340]
category: cryptography
difficulty: advanced
relatedTerms: [signature, taproot, public-key, multisig, musig2, ecdsa]
---

Schnorr 簽章與 ECDSA 用的是同一條 secp256k1 曲線，所以私鑰不必更換。BIP 340 的版本使用 32 位元組的 x-only 公鑰與固定 64 位元組的簽章，比 DER 編碼的 ECDSA 簽章（約 71 到 72 位元組）小，且安全性證明較完整。

關鍵性質是線性：多個簽署者的公鑰可以加總成一把聚合公鑰，各自出一部分簽章再合成一個簽章。MuSig2 就是這種協定，n-of-n 多簽在鏈上看起來和單簽一模一樣。設計上也允許一次批次驗證多個簽章。

## 實例

BIP 340 測試向量第 0 筆：私鑰為 3，x-only 公鑰為 `F9308A019258C31049344F85F89D5229B531C845836F99B08601F113BCE036F9`，對 32 個零位元組的訊息簽出的 64 位元組簽章是：

```
E907831F80848D1069A5371B402410364BDF1C5F8307B0084C55F1CE2DCA8215
25F66A4A85EA8B71E482A74F382D2CE5EBEEE8FDB2172F477DF4900D310536C0
```

前 32 位元組是點 R 的 x 座標，後 32 位元組是純量 s。自己實作時，先跑過全部測試向量再談其他。

## 常見誤解

「Schnorr 讓一筆交易所有輸入共用一個簽章」：這叫跨輸入簽章聚合，目前比特幣並沒有，每個輸入仍各自帶簽章。現在能做到的是同一個輸入內的金鑰聚合（MuSig2）。

## 規格與原始碼

[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki) 與其[測試向量](https://github.com/bitcoin/bips/blob/master/bip-0340/test-vectors.csv)；Bitcoin Core 透過 [libsecp256k1](https://github.com/bitcoin-core/secp256k1) 的 `schnorrsig` 模組實作。

## 深入閱讀

- [Schnorr 簽章入門](/learn/advanced/schnorr-signatures/)
- [BIP 340 導讀](/bips/bip-0340/)
- [Schnorr 技術細節](/tech/bitcoin-core/schnorr/)
