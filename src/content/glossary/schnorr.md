---
term: Schnorr 簽章
termEn: Schnorr Signature
short: Schnorr 簽章是 Taproot 升級透過 BIP 340 引入比特幣的簽名方案，簽名固定 64 位元組，數學上可線性組合，讓多把金鑰能聚合成一把。
aliases: [BIP-340]
category: cryptography
difficulty: advanced
relatedTerms: [signature, taproot, public-key, multisig, musig2, ecdsa]
---

Schnorr 簽章與 ECDSA 用的是同一條 secp256k1 曲線，所以私鑰不必更換。BIP 340 的版本使用 32 位元組的 x-only 公鑰與固定 64 位元組的簽名，比 DER 編碼的 ECDSA 簽章（約 71 到 72 位元組）小，且安全性證明較完整。

關鍵性質是線性：多個簽署者的公鑰可以加總成一把聚合公鑰，各自出一部分簽名再合成一個簽名。MuSig2 就是這種協定，n-of-n 多簽在鏈上看起來和單簽一模一樣。設計上也允許一次批次驗證多個簽名。

## 常見誤解

「Schnorr 讓一筆交易所有輸入共用一個簽名」：這叫跨輸入簽名聚合，目前比特幣並沒有，每個輸入仍各自帶簽名。現在能做到的是同一個輸入內的金鑰聚合（MuSig2）。

## 深入閱讀

- [Schnorr 簽章入門](/learn/advanced/schnorr-signatures/)
- [BIP 340 導讀](/bips/bip-0340/)
- [Schnorr 技術細節](/tech/bitcoin-core/schnorr/)
