---
question: '比特幣會被量子電腦破解嗎？橢圓曲線被攻破了嗎？'
short: '截至 2026 年 12 月沒有。足夠大的量子電腦理論上能從公鑰算出私鑰，2026 年的估算約需 1,200 個邏輯量子位元、不到 50 萬個物理量子位元；比特幣正以 BIP-360 / 361 草案討論遷移。'
category: security
order: 4
tags: [量子, 安全, 橢圓曲線, 後量子]
---

截至 2026 年 12 月，**沒有任何公開證據顯示比特幣的橢圓曲線（secp256k1）被破解**。網路上「已被攻破」的傳聞沒有論文、沒有預印本，也沒有機構證實。

**威脅在哪裡**

量子電腦對比特幣的威脅集中在一處：用 Shor 演算法從**公鑰**算出**私鑰**。雜湊函數與挖礦只受到 Grover 演算法的平方加速影響，實務上仍安全。

**離現在多遠**

- 2026 年 3 月 30 日發表的研究（Babbush 等人）估計，破解一把 256 位元橢圓曲線金鑰約需 1,200 個邏輯量子位元、不到 50 萬個物理量子位元，執行數分鐘。
- 作為對照，Google 在 2024 年 12 月展示的 Willow 晶片有 105 個物理量子位元。
- 門檻在下降，但現有硬體與攻擊所需規模之間仍有很大差距。

**哪些幣風險最高**

攻擊者必須先看到公鑰。公鑰早已在鏈上公開的幣，例如 P2PK 輸出、Taproot 輸出、重複使用過的地址，攻擊者有無限時間計算。依 BIP-361 引用的統計，截至 2026 年 3 月 1 日，這類幣超過 34%。

**比特幣怎麼應對**

- BIP-360（P2MR）草案提議新的輸出類型，讓花費不依賴可被 Shor 攻擊的金鑰路徑。
- BIP-361 草案討論分階段遷移與舊簽章的淘汰時程。
- 兩者都還是草案，沒有啟用。

**你現在能做的**：不要重複使用地址，持續關注遷移提案。

延伸閱讀：[量子電腦與比特幣專題](/quantum/)、[哪些比特幣會曝險](/quantum/exposure/)、[量子傳聞查核](/quantum/fact-check/)、[後量子密碼學](/glossary/post-quantum-cryptography/)。

原始資料：[Babbush 等人，arXiv:2603.28846](https://arxiv.org/abs/2603.28846)、[BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)、[BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)、[Google：Willow 晶片（2024 年 12 月 9 日）](https://blog.google/technology/research/google-willow-quantum-chip/)。
