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

## 實例

高度 840,000 的一筆 P2WPKH 交易（`9385f07d…`）全長 191 位元組，其中 82 位元組非見證、109 位元組見證：82 × 4 + 109 = 437 權重，⌈437 ÷ 4⌉ = 110 vB。舊式交易沒有見證，權重就是位元組數乘 4，例如高度 170 那筆 275 位元組的交易，權重 1,100。

## 規格與原始碼

[BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)；`MAX_BLOCK_WEIGHT` 與 `WITNESS_SCALE_FACTOR` 在 [`src/consensus/consensus.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/consensus/consensus.h)，`MAX_STANDARD_TX_WEIGHT` 在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/policy/policy.h)。

## 深入閱讀

- [交易重量](/tech/bitcoin-core/tx-weight/)
- [虛擬位元組](/tech/bitcoin-core/vbytes/)
- [區塊權重](/tech/bitcoin-core/block-weight/)
