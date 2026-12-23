---
term: 後量子密碼學
termEn: Post-Quantum Cryptography
short: 後量子密碼學是在一般電腦上執行、但量子電腦也難以破解的密碼演算法，例如 NIST 於 2024 年標準化的 ML-DSA 與 SLH-DSA 簽章。
aliases: [PQC, ML-DSA, SLH-DSA, FN-DSA, Falcon, SPHINCS+, Dilithium]
category: cryptography
difficulty: advanced
relatedTerms: [quantum-computer, signature, schnorr, public-key, p2mr]
---

比特幣目前的 ECDSA 與 Schnorr 簽章，安全性建立在橢圓曲線離散對數難題上，足夠大的量子電腦能用 Shor 演算法解開。後量子演算法改用量子電腦也沒有已知捷徑的數學問題。NIST 在 2024 年 8 月 13 日發布三項標準：FIPS 203 ML-KEM（金鑰交換，比特幣用不到）、FIPS 204 ML-DSA（格密碼簽章，ML-DSA-44 公鑰 1,312 位元組、簽章 2,420 位元組），以及 FIPS 205 SLH-DSA（雜湊簽章，公鑰 32 位元組，簽章 7,856 位元組）。另有基於 Falcon 的 FN-DSA，簽章約 666 位元組。

代價是體積：Schnorr 簽章只有 64 位元組，後量子簽章大上數十到上百倍，會直接減少一個區塊能容納的交易數。比特幣社群目前以 BIP-360（P2MR）與 BIP-361（舊簽章分階段退場）兩份草案討論遷移路徑。

## 深入閱讀

- [後量子簽章與區塊空間](/quantum/post-quantum-signatures/)
- [BIP-360 / 361 遷移路線](/quantum/migration/)
- [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)
