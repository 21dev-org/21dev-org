---
term: 簽章雜湊類型
termEn: Sighash Type
short: Sighash 類型是附在簽章上的旗標，決定簽章涵蓋交易的哪些輸入與輸出；最常見的 SIGHASH_ALL 涵蓋全部，其他組合允許簽完後再修改部分內容。
aliases: [Sighash, SIGHASH_ALL, SIGHASH_ANYONECANPAY, 簽名雜湊]
category: transaction
difficulty: advanced
relatedTerms: [signature, transaction, psbt, taproot, schnorr]
---

基本類型有三種：ALL 簽所有輸出，NONE 不簽任何輸出，SINGLE 只簽與自己同索引的輸出；每種都能再加上 ANYONECANPAY，只簽自己這個輸入，允許別人再加入輸入，共六種組合。例如 ALL|ANYONECANPAY 可以做成群眾募資：每位出資者只簽自己的輸入，金額湊滿之前交易都無效。

計算簽章雜湊的方式也隨升級改變。BIP 143（SegWit v0）讓簽章涵蓋被花費輸入的金額；BIP 341（Taproot）進一步涵蓋所有輸入的金額與腳本，離線簽章裝置因此不會被謊報手續費。BIP 341 也新增 SIGHASH_DEFAULT，效果等同 ALL，但簽章省去結尾的類型位元組，只有 64 位元組；使用其他類型時是 65 位元組。

## 實例

交易 [`84bb8edd…6163`](https://mempool.space/tx/84bb8edd90de5b842be78412072c650a45d73c5b0820883b6c005978fd476163)（區塊 981,270）有 4 個 Taproot 輸入與 7 個輸出，混用了兩種類型。索引 2 的輸入簽章長 65 位元組，結尾是 `83`，也就是 SINGLE|ANYONECANPAY，只承諾自己與索引 2 的輸出（1,230,000 聰）；其餘三個輸入是 64 位元組的 DEFAULT。

拿這筆交易做實驗，重新驗證四個簽章：

| 改動                | 輸入 2（`83`） | 輸入 0、1、3（DEFAULT） |
| ------------------- | -------------- | ----------------------- |
| 改索引 6 的輸出金額 | 仍有效         | 失效                    |
| 改索引 2 的輸出金額 | 失效           | 失效                    |

這就是市場掛單的原理：賣方先簽「我拿出這個輸入，只要有一個輸出付我這個金額」，買方之後再補上其他輸入與輸出。

## 規格與原始碼

[`src/script/interpreter.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/interpreter.h)（類型常數）、[`src/script/interpreter.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/interpreter.cpp)（`SignatureHash` 與 `SignatureHashSchnorr`）、[BIP 143](https://github.com/bitcoin/bips/blob/master/bip-0143.mediawiki)、[BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)。

## 深入閱讀

- [簽章雜湊類型](/tech/bitcoin-core/sighash/)
- [BIP 143 導讀](/bips/bip-0143/)
