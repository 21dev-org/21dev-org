---
term: 後量子密碼學
termEn: Post-Quantum Cryptography
short: 能抵抗量子電腦攻擊的密碼演算法，如 NIST 於 2024 年標準化的 ML-DSA（格密碼）與 SLH-DSA（雜湊簽章）。代價是簽章與公鑰大上數十倍。
aliases: [PQC, ML-DSA, SLH-DSA, FN-DSA, Falcon, SPHINCS+, Dilithium]
category: cryptography
difficulty: advanced
relatedTerms: [quantum-computer, signature, schnorr]
seeAlso: [/quantum/post-quantum-signatures, /quantum/migration]
---

後量子密碼學（PQC）指的是在量子電腦面前依然安全的演算法。它們跑在**普通電腦**上，只是建立在量子電腦也解不了的數學問題上。

## NIST 標準（2024-08-13 發布）

- **FIPS 203 ML-KEM**：金鑰交換（比特幣用不到）
- **FIPS 204 ML-DSA**：格密碼簽章，公鑰 1,312 bytes、簽章 2,420 bytes（ML-DSA-44）
- **FIPS 205 SLH-DSA**：雜湊簽章，公鑰僅 32 bytes，但簽章 7,856 bytes（128s）

另有基於 Falcon 的 **FN-DSA**，簽章約 666 bytes，是體積最小的候選之一。

## 對比特幣的意義

相較於 Schnorr 簽章的 64 bytes，後量子簽章大上數十到數百倍，直接壓縮區塊能容納的交易數。比特幣社群目前以 BIP-360（P2MR）與 BIP-361（舊簽章退場）兩份草案討論遷移路徑。

延伸閱讀：[後量子簽章與區塊空間](/quantum/post-quantum-signatures)。
