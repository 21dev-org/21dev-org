---
term: P2MR
termEn: Pay-to-Merkle-Root
short: P2MR 是 BIP 360 提議的新輸出類型，結構類似 Taproot 但拿掉金鑰路徑，只承諾腳本樹的 Merkle 根，避免公鑰長期暴露在鏈上。
aliases: [BIP-360, bc1z]
category: protocol
difficulty: advanced
relatedTerms: [taproot, post-quantum-cryptography, quantum-computer, soft-fork, merkle-tree]
---

Taproot 輸出本身就是一把公鑰，量子電腦若能從公鑰推出私鑰，這些輸出從建立起就一直暴露。P2MR 輸出不含內部公鑰，只放 32 位元組的腳本樹 Merkle 根，花費時只能走腳本路徑。它使用 SegWit 第 2 版，主網地址以 bc1z 開頭，現有的 Tapscript 可以不經修改直接使用。

BIP 360 目前是草案，需要以軟分叉啟用，尚未在主網生效。它只防護「長時間暴露」的攻擊；交易在記憶池等待確認時公開的公鑰仍可能被攻擊，完整的防護還需要後量子簽章，BIP 360 本身並未加入這類演算法。

## 實例

BIP 360 的[測試向量](https://github.com/bitcoin/bips/blob/master/bip-0360/ref-impl/common/tests/data/p2mr_construction.json)裡最簡單的一組，腳本樹只有一片葉子，內容是一把公鑰加上 OP_CHECKSIG：

```text
葉子腳本  20 b617298552a72ade070667e86ca63b8f5789a9fe8731ef91202a91c9f3459007 ac
Merkle 根 c525714a7f49c28aedbbba78c005931a81c234b2f6c99a73e4d06082adc8bf2b
輸出腳本  5220 + 上面的 Merkle 根
地址      bc1zc5jhzjnlf8pg4mdmhfuvqpvnr2quyd9j7mye5uly6psg9twghu4ssr0v9k
```

只有一片葉子時，葉子的 TapLeaf 雜湊就是 Merkle 根。花費時附上的控制區塊也只有 1 個位元組 `c1`，因為不需要像 Taproot 那樣放內部公鑰。

## 為什麼重要

代價是單簽會變貴：上面這種葉子的見證是 103 位元組，Taproot 金鑰路徑只要 66 位元組，多了 37。反過來，同樣走腳本路徑時，P2MR 通常比 Taproot 少 32 位元組，也就是省下的內部公鑰。

## 常見誤解

「資金放進 P2MR 就不怕量子電腦」：只要花過一次，腳本裡的公鑰就公開了。同一個地址若還有餘額或再次收款，那些資金又回到長期暴露的狀態，所以地址仍然不能重複使用。

## 規格與原始碼

[BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)（草案），葉子雜湊與腳本執行沿用 [BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki) 與 [BIP 342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)。

## 深入閱讀

- [BIP 360 導讀](/bips/bip-0360/)
- [比特幣的後量子遷移](/quantum/migration/)
