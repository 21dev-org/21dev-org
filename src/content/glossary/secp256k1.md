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

## 實例

曲線方程式是 y² = x³ + 7，在模 p 之下計算。公開的常數只有這幾個：

```text
p   = 2²⁵⁶ − 2³² − 977
n   = FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
G.x = 79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
G.y = 483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
```

把 G 的座標代入，(y² − x³ − 7) 除以 p 的餘數是 0，表示它確實在曲線上。私鑰 k 是 1 到 n − 1 之間的整數，公鑰是 k·G。BIP 340 的第一個測試向量用 k = 3，得到的 x-only 公鑰是 `F9308A01…BCE036F9`。

## 常見誤解

「secp256k1 就是一般網站憑證用的那條曲線」：TLS 1.3 規定必須支援的是 secp256r1（NIST P-256）。兩者都是 256 位元，方程式與常數卻不同，金鑰不能混用。字尾的 k 表示 Koblitz 曲線，r 表示以可驗證的隨機方式選出參數。

## 規格與原始碼

[SEC 2 v2.0](https://www.secg.org/sec2-v2.pdf)（曲線參數）、[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)（Schnorr 簽章與 x-only 公鑰）、[libsecp256k1](https://github.com/bitcoin-core/secp256k1)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)（TLS 1.3 必須支援的曲線）。

## 深入閱讀

- [libsecp256k1 橢圓曲線函式庫](/tech/bitcoin-core/libsecp256k1/)
- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
- [x-only 公鑰](/tech/bitcoin-core/x-only-pubkeys/)
