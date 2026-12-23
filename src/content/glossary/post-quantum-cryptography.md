---
term: 後量子密碼學
termEn: Post-Quantum Cryptography
short: 後量子密碼學是在一般電腦上執行、但量子電腦也難以破解的密碼演算法，例如 NIST 於 2024 年標準化的 ML-DSA 與 SLH-DSA 簽章。
aliases: [PQC, ML-DSA, SLH-DSA, FN-DSA, Falcon, SPHINCS+, Dilithium]
category: cryptography
difficulty: advanced
relatedTerms: [quantum-computer, signature, schnorr, public-key, p2mr]
---

比特幣目前的 ECDSA 與 Schnorr 簽章，安全性建立在橢圓曲線離散對數難題上，足夠大的量子電腦能用 Shor 演算法解開。後量子演算法改用量子電腦也沒有已知捷徑的數學問題。NIST 在 2024 年 8 月 13 日發布三項標準：FIPS 203 ML-KEM（金鑰交換，比特幣用不到）、FIPS 204 ML-DSA（格密碼簽章，ML-DSA-44 公鑰 1,312 位元組、簽章 2,420 位元組），以及 FIPS 205 SLH-DSA（雜湊簽章，公鑰 32 位元組，簽章 7,856 位元組）。另有基於 Falcon 的 FN-DSA，Falcon-512 的公鑰 897 位元組、簽章 666 位元組；NIST 預定以 FIPS 206 發布，目前仍在制定，還不是正式標準。

代價是體積：Schnorr 簽章只有 64 位元組，上面三種後量子簽章大約是它的 10 到 123 倍，會直接減少一個區塊能容納的交易數。比特幣社群目前以 BIP-360（P2MR）與 BIP-361（舊簽章分階段退場）兩份草案討論遷移路徑；前者新增一種沒有金鑰路徑的輸出類型，後者規劃限制舊簽章的時程，兩者都沒有指定要用哪一種後量子簽章。

## 實例

用同一種交易比較：1 個輸入、2 個輸出，輸出大小都與 P2TR 相同，見證只放簽章（後量子方案再加公鑰），並假設沿用現行的見證折扣。以每個區塊 4,000,000 權重單位計算：

| 簽章方案     | 簽章＋公鑰（位元組） | 交易大小（vB） | 每個區塊最多幾筆 |
| ------------ | -------------------- | -------------- | ---------------- |
| Schnorr      | 64                   | 154            | 6,493            |
| FN-DSA-512   | 666 + 897            | 530            | 1,886            |
| ML-DSA-44    | 2,420 + 1,312        | 1,073          | 932              |
| SLH-DSA-128s | 7,856 + 32           | 2,111          | 473              |

這是只裝同一種交易的理論上限，用途是比較比例：即使有見證折扣，ML-DSA-44 的交易仍約為 Schnorr 的 7 倍大，SLH-DSA-128s 約 13.7 倍。

## 規格與原始碼

[FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)、[FIPS 205](https://csrc.nist.gov/pubs/fips/205/final)（各參數集的金鑰與簽章大小）、[Falcon 規格](https://falcon-sign.info/falcon.pdf)、[NIST 標準化進度](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization)、[BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)、[BIP 361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)。

## 深入閱讀

- [後量子簽章與區塊空間](/quantum/post-quantum-signatures/)
- [BIP-360 / 361 遷移路線](/quantum/migration/)
- [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)
