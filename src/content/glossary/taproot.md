---
term: Taproot
termEn: Taproot
short: Taproot 是 2021 年 11 月啟用的軟分叉，結合 Schnorr 簽章與腳本樹，讓一個輸出同時承諾單簽路徑和多個備用腳本，平常只需公開一個簽章。
aliases: [BIP-341]
category: protocol
difficulty: advanced
relatedTerms: [schnorr, segwit, script, signature, soft-fork, p2mr, musig2]
---

Taproot 由 BIP 340（Schnorr 簽章）、BIP 341（Taproot 輸出與花費規則）、BIP 342（Tapscript）組成。輸出是一把經過調整的公鑰，同時承諾一棵可選的腳本樹（MAST）。

花費方式有兩種。金鑰路徑：直接出示一個 Schnorr 簽章，若這把公鑰是 MuSig2 聚合出的多簽金鑰，鏈上也看不出差別。腳本路徑：公開實際用到的那一個腳本，加上它在樹中的 Merkle 證明，其他沒用到的條件都不必曝光。

Taproot 在高度 709,632（2021 年 11 月）以 Speedy Trial 啟用，地址以 bc1p 開頭。

## 實例

BIP 86 的測試向量：助記詞 `abandon` ×11 + `about`，路徑 m/86'/0'/0'/0/0 的內部公鑰經過調整後得到輸出公鑰 `a60869f0…dc684c`，輸出腳本是 `5120` 加上這 32 位元組（`OP_1` 與一次 32 位元組推入），編碼成地址：

```
bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr
```

## 為什麼重要

多簽、時間鎖等複雜條件平常可以完全不上鏈：參與者合作時走金鑰路徑，只在出問題時才公開備用腳本，費用與隱私都比 P2WSH 好。

## 常見誤解

「用了 Taproot，所有交易看起來都一樣」：只有走金鑰路徑的花費彼此難以區分；走腳本路徑時，用到的腳本會被公開，輸入與輸出的數量、金額也照樣可見。

## 規格與原始碼

[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)、[BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)（含啟用參數：門檻 1815/2016 個區塊、min_activation_height 709,632）、[BIP 342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)、[BIP 86](https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki)（單金鑰 Taproot 的衍生路徑與測試向量）。

## 深入閱讀

- [Taproot 入門](/learn/advanced/taproot/)
- [Taproot 技術細節](/tech/bitcoin-core/taproot/)
- [BIP 341 導讀](/bips/bip-0341/)
