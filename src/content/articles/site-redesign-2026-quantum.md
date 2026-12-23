---
title: '2026 年 12 月改版：量子安全專題、六篇新學習章節與新設計'
description: '12 月 7 日的改版新增 9 章量子安全專題（含 10 條說法的謠言查核）、對照《精通比特幣》第三版補上的六篇學習章節，以及新的設計系統。這篇說明改了什麼、專題的主要結論出自哪些一手來源，以及上線後做過的修正。'
date: 2026-12-07
updatedDate: 2026-12-23
author: '21dev.org 編輯部'
tags: ['量子', '後量子', '改版', 'bitcoin']
difficulty: 'beginner'
readingTime: 5
---

2026 年 12 月 7 日，本站上線了一次改版，內容分成三塊：量子安全專題、六篇新的學習章節，以及新的設計系統。這篇記錄改了什麼，並把量子專題最常被問到的兩個數字連回一手來源。本文最後更新於 2026 年 12 月 23 日。

## 量子安全專題

起因是 2026 年 12 月流傳的說法：「比特幣用的橢圓曲線已經被量子電腦攻破」，以及「OpenAI 已證明 P = BQP」。[量子安全專題](/quantum/)由一篇總覽和 8 個章節組成，共 9 章：

- [謠言查核](/quantum/fact-check/)：逐條判定 10 個常見說法，判定分為正確、大致正確、誤導、錯誤與未證實。例如「橢圓曲線已被攻破」判定為錯誤，「OpenAI 證明 P = BQP」判定為未證實，因為目前只有轉述、沒有論文。
- [橢圓曲線互動實驗室](/quantum/elliptic-curves/)：在實數曲線上拖曳點做加法，再到小型有限體曲線上親手暴力破解一把公鑰，體會曲線大小為什麼決定安全性。
- [Shor 演算法](/quantum/shor/)與 [Grover 與挖礦](/quantum/grover/)：前者威脅簽章，後者只把雜湊的搜尋加速到平方根，兩者對比特幣的影響不同。
- [量子資源估算](/quantum/resources/)與[哪些比特幣會曝險](/quantum/exposure/)：破解需要多大的量子電腦，以及哪些輸出已經把公鑰公開在鏈上。
- [後量子簽章](/quantum/post-quantum-signatures/)與 [BIP-360 / 361 遷移路線](/quantum/migration/)：候選的簽章方案有多大、比特幣可能怎麼遷移，以及其中的爭議。

### 兩個關鍵數字與來源

- **破解需要多少量子位元**：Babbush、Zalcman、Gidney 等人在 2026 年 3 月 30 日發表的 [arXiv:2603.28846](https://arxiv.org/abs/2603.28846) 估算，破解 256 位元橢圓曲線離散對數，需要少於 1,200 個邏輯量子位元與 9,000 萬個 Toffoli 閘，或少於 1,450 個邏輯量子位元與 7,000 萬個 Toffoli 閘；在物理錯誤率 10⁻³ 的超導架構上，少於 50 萬個物理量子位元可以在數分鐘內完成。這是對未來機器的估算，不代表這樣的機器已經存在。
- **多少比特幣的公鑰已經公開**：[BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) 寫明，截至 2026 年 3 月 1 日，超過 34% 的比特幣（以金額計）已在鏈上揭露公鑰。

專題裡的每個數字都放在同一份資料檔 [src/data/quantum.ts](https://github.com/21dev-org/21dev-org/blob/main/src/data/quantum.ts)，每筆附來源網址與日期，頁面一律從這份檔案讀取。估算更新時，只要改一個地方，全站的數字就會一起變。

## 六篇新學習章節

對照《精通比特幣》第三版的章節，補上了站內原本缺少的六篇：

- [金鑰與地址](/learn/intermediate/keys-and-addresses/)、[HD 錢包與助記詞](/learn/intermediate/hd-wallets/)
- [數位簽章：ECDSA 與 Schnorr](/learn/advanced/digital-signatures/)
- [區塊與區塊鏈](/learn/intermediate/blockchain/)、[挖礦與共識](/learn/intermediate/mining/)、[P2P 網路](/learn/intermediate/network/)

每篇都有在瀏覽器裡實際運算的互動圖。有對應章節的學習頁，頁首與文末會連到[《精通比特幣》第三版繁體中文版](https://bitcoinbook-3nd-zh.doge.tg/)的那一章，可以免費線上閱讀。

## 新設計

新的設計系統包含深淺色主題、互動圖的統一外框，以及新的閱讀版面。文章頁底部有「在 GitHub 編輯此頁」與「回報問題」兩個連結，看到錯誤可以直接回報。

## 上線後的修正

改版之後，量子專題陸續修正了幾處說法，這篇也一併更新：

- 首頁的差距量表改成明確寫出比較對象是「最大的超導量子晶片」，並註明 [Caltech 的 6,100 個原子陣列](https://www.pma.caltech.edu/news/caltech-team-sets-record-with-6100-qubit-array)規模更大，但還沒有在整個陣列上展示糾纏閘，不是同一把尺。
- 「34%」改為依 BIP-361 原文寫成「以金額計」的比特幣占比，而不是地址數或輸出數。
- IBM Eagle（127 個量子位元）的出處改為 IBM 2021 年的[官方公告](https://newsroom.ibm.com/2021-11-16-IBM-Unveils-Breakthrough-127-Qubit-Quantum-Processor)。
- 本文刪除了「有史以來最大的一次更新」與「套用到全站每一個頁面」兩句無法查證的說法，並更正專題的章節數說明。

## 延伸閱讀與來源

- Babbush、Zalcman、Gidney 等，[Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations](https://arxiv.org/abs/2603.28846)，arXiv:2603.28846（2026-03-30）
- [BIP-360：Pay-to-Merkle-Root (P2MR)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)、[BIP-361：Post Quantum Migration and Legacy Signature Sunset](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)
- [21dev-org/21dev-org](https://github.com/21dev-org/21dev-org)：本站原始碼與修改紀錄
- 本站：[量子安全專題](/quantum/)、[謠言查核](/quantum/fact-check/)
