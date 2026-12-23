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

## 常見誤解

「用了 Taproot，所有交易看起來都一樣」：只有走金鑰路徑的花費彼此難以區分；走腳本路徑時，用到的腳本會被公開，輸入與輸出的數量、金額也照樣可見。

## 深入閱讀

- [Taproot 入門](/learn/advanced/taproot/)
- [Taproot 技術細節](/tech/bitcoin-core/taproot/)
- [BIP 341 導讀](/bips/bip-0341/)
