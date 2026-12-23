---
question: '比特幣地址開頭 1、3、bc1q、bc1p 有什麼差別？'
short: '開頭代表地址類型：1 是最早的 P2PKH，3 是 P2SH，bc1q 是 SegWit，bc1p 是 Taproot。新的類型手續費較低，彼此之間都能互相轉帳。'
category: wallet
order: 5
tags: [地址, SegWit, Taproot]
---

地址的開頭代表它用哪一種鎖定方式。四種都能互相轉帳，差別在花費時的**交易大小**（也就是手續費）和功能。新錢包一般預設 bc1q 或 bc1p。

**1 開頭：P2PKH**

最早的地址格式，用 Base58 編碼。花費時簽章與公鑰都算全價，交易最大。以 1 個輸入、2 個輸出為例約 226 vB。

**3 開頭：P2SH**

把一段腳本的雜湊當作地址，常用於早期多簽或「包在 P2SH 裡的 SegWit」。收款人不必知道腳本內容，花費時才揭露。

**bc1q 開頭：原生 SegWit（P2WPKH / P2WSH）**

2017 年 8 月（高度 481,824）啟用的隔離見證（BIP-141），地址用 bech32 編碼（BIP-173）。簽章放在見證區，每位元組只算四分之一的重量，同樣 1 進 2 出約 141 vB。全小寫、有錯誤偵測，抄錯比較容易被發現。

**bc1p 開頭：Taproot（P2TR）**

2021 年 11 月（高度 709,632）啟用（BIP-341），用 bech32m 編碼（BIP-350）。單簽花費的大小與 bc1q 相近，多簽或複雜條件在合作情況下看起來和單簽一樣，隱私較好。

**要注意的地方**

- 少數舊服務仍不支援轉帳到 bc1p，送不出去時可以改給 bc1q 地址。
- 地址只能證明「能花這筆錢的條件」，同一個地址重複收款會降低隱私，錢包每次產生新地址是正常的。
- 測試網地址開頭是 tb1、m、n 或 2，不要和主網混用。

延伸閱讀：[地址類型](/learn/intermediate/address-types/)、[地址格式](/tech/bitcoin-core/addresses/)、[SegWit](/tech/bitcoin-core/segwit/)、[Taproot](/learn/advanced/taproot/)、[地址解析工具](/tools/address-parser/)。

原始資料：[BIP-141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)、[BIP-173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki)、[BIP-341（部署段落：高度 709,632 啟用）](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)、[BIP-350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki)、[Bitcoin Core chainparams.cpp（SegwitHeight = 481824）](https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp)。
