---
term: secp256k1
termEn: secp256k1
short: secp256k1 是比特幣與 Nostr 使用的橢圓曲線，方程式為 y² = x³ + 7，私鑰是一個 256 位元的數字，公鑰是由私鑰乘上生成點得到的曲線上的點。
aliases: [libsecp256k1, 橢圓曲線]
category: cryptography
difficulty: advanced
relatedTerms: [private-key, public-key, ecdsa, schnorr, quantum-computer]
---

這條曲線由 SEC 2 標準定義，建立在一個約 2²⁵⁶ 大小的質數有限體上。從私鑰算公鑰只要一次點乘法，反過來從公鑰找出私鑰則是離散對數問題，以目前的電腦無法在可行時間內完成。ECDSA 與 Schnorr（BIP 340）兩種簽章都建立在這條曲線上。

公鑰在比特幣中有三種寫法：未壓縮 65 位元組、壓縮 33 位元組（02 或 03 開頭標示 y 的奇偶），以及 Taproot 使用的 32 位元組 x-only 公鑰。Bitcoin Core 使用 libsecp256k1 函式庫做簽章與驗證。足夠大的量子電腦可用 Shor 演算法解離散對數，這是比特幣後量子遷移討論的起點。

## 深入閱讀

- [libsecp256k1 橢圓曲線函式庫](/tech/bitcoin-core/libsecp256k1/)
- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
- [x-only 公鑰](/tech/bitcoin-core/x-only-pubkeys/)
