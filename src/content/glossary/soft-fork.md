---
term: 軟分叉
termEn: Soft Fork
short: 軟分叉是只收緊共識規則的協定升級，符合新規則的區塊在舊節點眼中依然有效，因此不升級的節點也不會被分出主鏈。
aliases: [向後相容升級]
category: protocol
difficulty: intermediate
relatedTerms: [fork, consensus, segwit, taproot, bip, activation, hard-fork]
---

軟分叉讓原本合法的某些交易或區塊變得不合法，例如規定某類過去「任何人都能花」的輸出必須附上有效簽章。只要多數算力執行新規則，舊節點不會看到違規的區塊，網路維持一條鏈。

比特幣歷次升級大多是軟分叉：P2SH（BIP 16）、CLTV（BIP 65）、CSV（BIP 112）、SegWit（2017），以及 Taproot（2021）。

啟用方式也在演進：早期用指定日期與 ISM 投票，之後是 BIP 9 版本位元（一個難度週期內 95% 區塊發出訊號）。Taproot 用的是 Speedy Trial：以 BIP 9 為基礎、門檻 90%、訊號期約三個月。另有 BIP 8 可設定逾時後強制啟用（LOT=true）。

## 實例

Taproot 的啟用參數（BIP 341）：版本位元第 2 位，訊號期 2021 年 4 月 24 日至 8 月 11 日，門檻是一個難度週期 2016 個區塊中至少 1815 個（90%，BIP 9 原本是 1916 個、95%），鎖定後最早在高度 709,632 生效，實際也在這個高度啟用。

已經啟用多年的軟分叉，Bitcoin Core 直接把啟用高度寫死：BIP 66 為 363,725、BIP 65 為 388,381、CSV 為 419,328、SegWit 為 481,824。

## 常見誤解

「軟分叉不需要大家同意」：舊節點雖然不會分裂，但它們不再完整驗證新規則。啟用前社群仍要對提案取得廣泛共識。

## 規格與原始碼

[BIP 9](https://github.com/bitcoin/bips/blob/master/bip-0009.mediawiki)、[BIP 8](https://github.com/bitcoin/bips/blob/master/bip-0008.mediawiki)、[BIP 341 的 Deployment 章節](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki#deployment)；寫死的啟用高度在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/chainparams.cpp)。

## 深入閱讀

- [軟分叉的啟用方式](/tech/bitcoin-core/softforks/)
- [BIP 9 導讀](/bips/bip-0009/)
- [版本位元](/tech/bitcoin-core/version-bits/)
