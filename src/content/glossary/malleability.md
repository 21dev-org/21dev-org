---
term: 交易延展性
termEn: Transaction Malleability
short: 交易延展性是指在不讓交易失效的情況下改動它的編碼，使 txid 跟著改變的問題；SegWit 把簽章移出 txid 的計算，修正了第三方延展性。
aliases: [Malleability, 延展性, txid 延展性]
category: security
difficulty: advanced
relatedTerms: [txid, witness, segwit, ecdsa, signature]
---

簽章不能簽到自己，所以在 SegWit 之前，第三方可以在不使簽章失效的前提下改動 scriptSig 的編碼，例如把 ECDSA 簽章的 s 換成 n − s，或改用其他合法的 DER 寫法。交易仍然有效，內容也沒變，但 txid 不同了。BIP 66 把嚴格 DER 編碼定為共識規則，Bitcoin Core 的中繼政策也要求低 S 值，各自堵住一部分來源。

對一般付款影響不大，但會破壞「先簽好花費一筆尚未確認的交易」的協定：子交易以 txid 指定父交易，父交易的 txid 一改，事先簽好的子交易就失效。SegWit 讓 txid 不涵蓋見證，只花 SegWit 輸入的交易 txid 不會再被第三方改動，閃電網路的通道因此能安全地建立。

## 深入閱讀

- [交易延展性](/tech/bitcoin-core/txid-malleability/)
- [BIP 66 導讀](/bips/bip-0066/)
- [WTXID：含見證的交易 ID](/tech/bitcoin-core/wtxid/)
