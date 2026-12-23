---
term: SegWit
termEn: Segregated Witness
short: SegWit 是 2017 年 8 月啟用的軟分叉，把簽章等見證資料移出交易 ID 的計算範圍，修正了交易延展性，並以區塊重量取代 1 MB 上限。
aliases: [隔離見證, BIP-141]
category: protocol
difficulty: intermediate
relatedTerms: [transaction, block, taproot, script, soft-fork, witness, weight]
---

SegWit 之前，第三方可以在不讓簽章失效的情況下改動簽章的編碼，交易 ID 因此改變（延展性），依賴未確認交易 ID 的協定（例如閃電網路的通道）就無法安全運作。SegWit 把見證資料分開存放，txid 不再涵蓋它們。

區塊上限改成 4,000,000 weight units，見證位元組只算四分之一，舊節點看到的區塊仍不超過 1 MB。SegWit 輸出的地址以 bc1q 開頭，花費時的手續費通常也比舊式地址便宜。

啟用過程曾陷入僵局，經 BIP 148（UASF）與 BIP 91 施壓後，於 2017 年 8 月 24 日在高度 481,824 啟用。

## 實例

高度 840,000 的交易 `9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5` 是 1 個 P2WPKH 輸入、1 個 P2WPKH 輸出：全長 191 位元組，其中 109 位元組是見證（簽章 71 位元組、公鑰 33 位元組，加上欄位標記），其餘 82 位元組是非見證資料。重量 = 82 × 4 + 109 = 437，虛擬大小 110 vB；若見證不打折，同樣的位元組要算 764 重量。

## 為什麼重要

txid 不再受見證影響之後，才能在父交易簽完、尚未廣播前就安全地簽它的子交易，閃電網路的通道開啟與承諾交易都建立在這一點上。

## 規格與原始碼

[BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)（共識規則）、[BIP 143](https://github.com/bitcoin/bips/blob/master/bip-0143.mediawiki)（新的簽章雜湊）、[BIP 173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki)（bc1 地址）；重量上限 `MAX_BLOCK_WEIGHT` 與 `WITNESS_SCALE_FACTOR` 在 [`src/consensus/consensus.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/consensus/consensus.h)，啟用高度 `SegwitHeight = 481824` 在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/chainparams.cpp)。

## 深入閱讀

- [SegWit 技術細節](/tech/bitcoin-core/segwit/)
- [BIP 141 導讀](/bips/bip-0141/)
- [交易延展性](/tech/bitcoin-core/txid-malleability/)
