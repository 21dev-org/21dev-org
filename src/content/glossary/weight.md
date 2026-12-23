---
term: 交易權重
termEn: Transaction Weight
short: 權重是 SegWit 之後衡量交易大小的單位，非見證位元組乘 4、見證位元組乘 1；除以 4 就是虛擬位元組（vbyte），區塊上限為 400 萬權重單位。
aliases: [Weight, Weight Units, WU, vbyte, vB, 虛擬位元組, 交易重量]
category: transaction
difficulty: intermediate
relatedTerms: [witness, segwit, fee-rate, block, fee]
---

BIP 141 把區塊的大小限制改為權重限制：每筆交易的權重等於非見證資料的位元組數乘以 4，加上見證資料的位元組數。共識規則規定一個區塊的總權重不得超過 4,000,000；Bitcoin Core 的中繼政策另外把單筆標準交易限制在 400,000 權重以內。

權重除以 4（無條件進位）得到虛擬大小，單位是 vbyte（vB）。手續費率以 sat/vB 表示，錢包估算手續費時用的就是虛擬大小。同樣的花費條件，把簽章放在見證裡的 SegWit 與 Taproot 輸入虛擬大小較小，手續費也就較低。

## 深入閱讀

- [交易重量](/tech/bitcoin-core/tx-weight/)
- [虛擬位元組](/tech/bitcoin-core/vbytes/)
- [區塊權重](/tech/bitcoin-core/block-weight/)
