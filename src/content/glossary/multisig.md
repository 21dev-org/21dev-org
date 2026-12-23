---
term: 多重簽名
termEn: Multisig
short: 多重簽名要求 n 把金鑰中至少 m 把簽名才能動用資金，例如 2-of-3，可以同時防止單把金鑰被盜或遺失造成損失。
aliases: [多簽, Multi-signature]
category: security
difficulty: intermediate
relatedTerms: [wallet, private-key, transaction, psbt, taproot, descriptor]
---

以 2-of-3 為例：三把金鑰分放在不同裝置或不同地點，任意兩把就能花錢。遺失一把仍能動用資金，小偷偷到一把也拿不走。

實作方式有幾種。P2SH 與 P2WSH 使用 OP_CHECKMULTISIG，花費時要公開全部公鑰（P2SH 受腳本大小限制，最多 15 把）。Taproot 用 OP_CHECKSIGADD 寫在腳本路徑中，或以 MuSig2 把多把金鑰聚合成一把，鏈上看起來和單簽一樣。參與者之間通常用 PSBT 傳遞待簽交易。

## 常見誤解

「每個人備份自己的助記詞就夠了」：還原多簽錢包需要知道全部參與者的公鑰（xpub）與錢包的結構。只有 2 份助記詞卻沒有第三把的 xpub，就算達到門檻也找不到錢。請另外備份錢包的輸出描述符（descriptor）。

## 深入閱讀

- [多重簽名入門](/learn/intermediate/multisig/)
- [多簽的腳本與限制](/tech/bitcoin-core/multisig/)
- [MuSig2](/learn/advanced/musig2/)
