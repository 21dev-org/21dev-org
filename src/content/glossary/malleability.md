---
term: 交易延展性
termEn: Transaction Malleability
short: 交易延展性是指在不讓交易失效的情況下改動它的編碼，使 txid 跟著改變的問題；SegWit 把簽章移出 txid 的計算，修正了第三方延展性。
aliases: [Malleability, 延展性, txid 延展性]
category: security
difficulty: advanced
relatedTerms: [txid, witness, segwit, ecdsa, signature]
---

簽章不能簽到自己，所以在 SegWit 之前，第三方可以在不使簽章失效的前提下改動 scriptSig 的編碼，例如把 ECDSA 簽章的 s 換成 n − s，或利用當時 OpenSSL 也接受的非嚴格 DER 編碼。交易仍然有效，內容也沒變，但 txid 不同了。BIP 66 把嚴格 DER 編碼定為共識規則，Bitcoin Core 的中繼政策也要求低 S 值，各自堵住一部分來源。

對一般付款影響不大，但會破壞「先簽好花費一筆尚未確認的交易」的協定：子交易以 txid 指定父交易，父交易的 txid 一改，事先簽好的子交易就失效。SegWit 讓 txid 不涵蓋見證，只花 SegWit 輸入的交易 txid 不會再被第三方改動，閃電網路的通道因此能安全地建立。

## 實例

拿[區塊 170 的這筆交易](https://mempool.space/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16)試算：把簽章裡的 s 換成 n − s、其餘不動，新舊兩個簽章都能通過驗證，付款內容一模一樣，txid 卻不同：

```text
原本 s    181522ec8eca07de4860a4acdd12909d831cc56cbbac4622082221a8768d1d09
原本 txid f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16
新的 s    e7eadd137135f821b79f5b5322ed6f6137921779f39c5a19b7b03ce459a92438
新的 txid 25f6aa8849d1e2e328ace99d24011a3f4c877051300219ff2ab5b51dc189356f
```

這個改動不需要私鑰，任何轉發交易的人都做得到。

## 常見誤解

「有了 SegWit，延展性就消失了」：只有輸入全部是 SegWit 的交易，txid 才不會被第三方改動。舊式輸入至今仍能用上面的方法改寫，擋住它的是節點預設不轉發高 S 值簽章的政策，不是共識規則。SegWit v0 見證裡的 ECDSA 簽章也一樣能改寫，只是改變的是 wtxid，不影響 txid；Taproot 用的 Schnorr 簽章（[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)）則無法被第三方這樣改寫。

## 規格與原始碼

各種延展性來源的整理見 [BIP 62](https://github.com/bitcoin/bips/blob/master/bip-0062.mediawiki)（提案已關閉，未啟用），嚴格 DER 是 [BIP 66](https://github.com/bitcoin/bips/blob/master/bip-0066.mediawiki)，把見證移出 txid 是 [BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)；低 S 值的政策旗標是 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h) 的 `SCRIPT_VERIFY_LOW_S`。

## 深入閱讀

- [交易延展性](/tech/bitcoin-core/txid-malleability/)
- [BIP 66 導讀](/bips/bip-0066/)
- [WTXID：含見證的交易 ID](/tech/bitcoin-core/wtxid/)
