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

能破解現行密碼學的量子電腦稱為 CRQC。NIST 仍把它視為未來的威脅，認為可能還要數年到數十年；Google 研究人員等人在 2026 年發表的估算，是破解一把 256 位元橢圓曲線金鑰需要不到 50 萬個物理量子位元。

## 實例

把 2026 年 3 月那篇估算和實際晶片放在一起看：

- 邏輯量子位元：不到 1,200 個（搭配不到 9,000 萬次 Toffoli 閘），或不到 1,450 個（搭配不到 7,000 萬次）。
- 物理量子位元：不到 50 萬個，前提是超導架構、物理錯誤率 10⁻³，執行時間以分鐘計。
- Google 在 2024 年 12 月發表的 Willow 晶片有 105 個物理量子位元。

500,000 ÷ 1,200 約等於 417，也就是平均每個邏輯量子位元要用約 400 個物理量子位元；500,000 ÷ 105 約等於 4,760，是 Willow 與這個估算在數量上的差距。數量也不是唯一的門檻，錯誤率與長時間穩定執行同樣要做到。

## 常見誤解

「新聞說某晶片有上千個量子位元，比特幣快被破解了」：新聞的數字通常是會出錯的物理量子位元，要用量子糾錯把數百到上千個組成一個穩定的邏輯量子位元，兩者不能直接比較。

## 規格與原始碼

[arXiv:2603.28846](https://arxiv.org/abs/2603.28846)（破解 secp256k1 的資源估算）、[Google：Willow 晶片](https://blog.google/technology/research/google-willow-quantum-chip/)、[NIST 後量子密碼專案](https://csrc.nist.gov/projects/post-quantum-cryptography)。

## 深入閱讀

- [量子電腦與比特幣專題](/quantum/)
- [Shor 演算法](/quantum/shor/)
- [資源估算](/quantum/resources/)
