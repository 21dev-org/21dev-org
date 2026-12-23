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

計算簽章雜湊的方式也隨升級改變。BIP 143（SegWit v0）讓簽章涵蓋被花費輸入的金額；BIP 341（Taproot）進一步涵蓋所有輸入的金額與腳本，離線簽章裝置因此不會被謊報手續費，同時並新增 SIGHASH_DEFAULT，效果等同 ALL，但簽章省去結尾的類型位元組，固定為 64 位元組。

## 深入閱讀

- [簽章雜湊類型](/tech/bitcoin-core/sighash/)
- [BIP 143 導讀](/bips/bip-0143/)
