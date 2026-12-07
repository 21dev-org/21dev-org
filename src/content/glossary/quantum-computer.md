---
term: 量子電腦
termEn: Quantum Computer
short: 利用疊加與干涉進行運算的電腦。足夠大的容錯量子電腦可用 Shor 演算法從公鑰反推私鑰，威脅比特幣的橢圓曲線簽章。
aliases: [CRQC, Q-Day]
category: security
difficulty: intermediate
relatedTerms: [public-key, private-key, signature, schnorr, post-quantum-cryptography]
seeAlso: [/quantum/, /quantum/shor, /quantum/resources]
---

量子電腦用**量子位元**（qubit）運算。量子位元可以處於 0 與 1 的疊加，多個量子位元之間的干涉讓某些特定問題能被指數級加速。

## 對比特幣的影響

| 比特幣元件                      | 量子演算法 | 影響                             |
| ------------------------------- | ---------- | -------------------------------- |
| 橢圓曲線簽章（ECDSA、Schnorr）  | Shor       | 可從公鑰反推私鑰，**致命**       |
| 雜湊函數（SHA-256、RIPEMD-160） | Grover     | 安全位元減半，仍安全             |
| 挖礦（SHA-256d）                | Grover     | 平方加速但難以平行，實務上無優勢 |

能破解密碼學的量子電腦被稱為 **CRQC**（Cryptographically Relevant Quantum Computer）。截至 2026 年底，CRQC 仍不存在；2026 年的估算認為破解一把 256 位元橢圓曲線金鑰約需不到 50 萬個物理量子位元。

## 物理與邏輯量子位元

物理量子位元會出錯，需要用量子糾錯把數百到上千個物理量子位元組合成一個穩定的**邏輯量子位元**。新聞中的「量子位元數」通常指物理量子位元，與攻擊所需的邏輯量子位元不可直接比較。

延伸閱讀：[量子電腦與比特幣互動專題](/quantum/)。
