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

## 深入閱讀

- [SegWit 技術細節](/tech/bitcoin-core/segwit/)
- [BIP 141 導讀](/bips/bip-0141/)
- [交易延展性](/tech/bitcoin-core/txid-malleability/)
