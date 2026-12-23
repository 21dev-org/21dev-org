---
term: 錨定輸出
termEn: Anchor Output
short: 錨定輸出是預先簽好的交易裡專門留給費用追加的小額輸出，廣播時讓相關的一方用 CPFP 依當下費率補手續費，常見於閃電網路的承諾交易。
aliases: [Anchor Outputs, 錨點輸出, P2A, Pay-to-Anchor, option_anchors]
category: transaction
difficulty: advanced
relatedTerms: [cpfp, package-relay, truc, commitment-tx, force-close]
---

閃電通道的承諾交易在通道更新時就已簽好，等到真的要廣播時，當初的費率可能早已不夠。BOLT 3 的 `option_anchors` 在承諾交易上加兩個錨定輸出，雙方各一個，金額固定為 330 sat（P2WSH 的預設粉塵門檻），承諾交易本身因此可以只付較低的手續費，廣播時再由一方花費自己的錨定輸出，用 CPFP 補足費率。

Bitcoin Core 28.0 新增 Pay-to-Anchor（P2A）標準輸出類型，花費時不需要任何金鑰或簽章，任何人都能用它追加手續費；依標準規則，花費時的見證必須是空的，預設粉塵門檻為 240 sat。它通常與 TRUC 交易、交易包中繼一起使用。

## 實例

區塊 885,000 裡有一筆強制關閉：[承諾交易](https://mempool.space/tx/b3c50bbb4e122fcf9992b33cc12b4455fa3c983db25b6e52a807a21b2c89bedf) 重量 1,630 WU，只付 1,363 sat，約 3.3 sat/vB，帶有兩個 330 sat 的錨定輸出。[子交易](https://mempool.space/tx/d8765add0c66b788583cafd81633983404eb46d82e195f8b98902e71c7ec77a6) 花掉其中一個錨定輸出，再加上一個 247,011 sat 的輸入，付了 9,397 sat。兩筆合計 10,760 sat、588.25 vB，費率拉到約 18.3 sat/vB，並在同一個區塊確認。

## 規格與原始碼

BOLT 3 的 [錨定輸出](https://github.com/lightning/bolts/blob/master/03-transactions.md) 除了用注資公鑰花費，等 16 個區塊後任何人都能清掉，避免留下大量小額 UTXO。P2A 的腳本是 `OP_1 <0x4e73>`，主網地址固定為 `bc1pfeessrawgf`，見 [BIP 433](https://github.com/bitcoin/bips/blob/master/bip-0433.mediawiki)。BOLT 3 另外定義 `zero_fee_commitments`：承諾交易手續費為 0，雙方共用一個 P2A 輸出。

## 深入閱讀

- [Anchor Outputs 錨定輸出](/tech/lightning/anchor-outputs/)
- [支付到錨點（P2A）](/tech/bitcoin-core/pay-to-anchor/)
- [錨點輸出](/tech/bitcoin-core/anchor-outputs/)
