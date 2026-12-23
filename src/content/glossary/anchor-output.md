---
term: 錨定輸出
termEn: Anchor Output
short: 錨定輸出是預先簽好的交易裡專門留給費用追加的小額輸出，廣播時讓相關的一方用 CPFP 依當下費率補手續費，常見於閃電網路的承諾交易。
aliases: [Anchor Outputs, 錨點輸出, P2A, Pay-to-Anchor, option_anchors]
category: transaction
difficulty: advanced
relatedTerms: [cpfp, package-relay, truc, commitment-tx, force-close]
---

閃電通道的承諾交易在通道更新時就已簽好，等到真的要廣播時，當初的費率可能早已不夠。BOLT 3 的 `option_anchors` 在承諾交易上加兩個錨定輸出，雙方各一個，金額固定為 330 sat（P2WSH 的預設粉塵門檻），承諾交易本身只付最低限度的手續費，廣播時再由一方花費自己的錨定輸出，用 CPFP 補足費率。

Bitcoin Core 28.0 新增 Pay-to-Anchor（P2A）標準輸出類型，花費時不需要任何金鑰或簽章，任何人都能用它追加手續費，見證也比較小。它通常與 TRUC 交易、交易包中繼一起使用。

## 深入閱讀

- [Anchor Outputs 錨定輸出](/tech/lightning/anchor-outputs/)
- [支付到錨點（P2A）](/tech/bitcoin-core/pay-to-anchor/)
- [錨點輸出](/tech/bitcoin-core/anchor-outputs/)
