---
term: 量子電腦
termEn: Quantum Computer
short: 量子電腦利用量子位元的疊加與干涉運算，足夠大的容錯量子電腦可用 Shor 演算法從公鑰反推私鑰，威脅比特幣的簽章。
aliases: [CRQC, Q-Day]
category: security
difficulty: intermediate
relatedTerms: [public-key, private-key, signature, schnorr, post-quantum-cryptography]
---

量子位元可以處於 0 與 1 的疊加，多個量子位元之間的干涉讓少數特定問題能大幅加速。對比特幣來說，影響集中在簽章：Shor 演算法能解開 ECDSA 與 Schnorr 依賴的橢圓曲線離散對數問題；Grover 演算法對 SHA-256 只帶來平方加速，雜湊與挖礦大致仍安全。

能破解現行密碼學的量子電腦稱為 CRQC。截至 2026 年底它仍不存在；Google 在 2026 年的估算是破解一把 256 位元橢圓曲線金鑰需要不到 50 萬個物理量子位元。

## 常見誤解

「新聞說某晶片有上千個量子位元，比特幣快被破解了」：新聞的數字通常是會出錯的物理量子位元，要用量子糾錯把數百到上千個組成一個穩定的邏輯量子位元，兩者不能直接比較。

## 深入閱讀

- [量子電腦與比特幣專題](/quantum/)
- [Shor 演算法](/quantum/shor/)
- [資源估算](/quantum/resources/)
