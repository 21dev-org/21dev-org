---
term: 多重簽章
termEn: Multisig
short: 多重簽章要求 n 把金鑰中至少 m 把簽章才能動用資金，例如 2-of-3，可以同時防止單把金鑰被盜或遺失造成損失。
aliases: [多簽, Multi-signature]
category: security
difficulty: intermediate
relatedTerms: [wallet, private-key, transaction, psbt, taproot, descriptor]
---

以 2-of-3 為例：三把金鑰分放在不同裝置或不同地點，任意兩把就能花錢。遺失一把仍能動用資金，小偷偷到一把也拿不走。

實作方式有幾種。P2SH 與 P2WSH 使用 OP_CHECKMULTISIG，花費時要公開全部公鑰（P2SH 受腳本大小限制，最多 15 把）。Taproot 用 OP_CHECKSIGADD 寫在腳本路徑中，或以 MuSig2 把多把金鑰聚合成一把，鏈上看起來和單簽一樣。參與者之間通常用 PSBT 傳遞待簽交易。

## 實例

2-of-3 的贖回腳本是 `OP_2 <公鑰A> <公鑰B> <公鑰C> OP_3 OP_CHECKMULTISIG`。每把壓縮公鑰佔 34 位元組（1 位元組長度加 33 位元組公鑰），再加上頭尾 3 個操作碼：15 把金鑰是 15 × 34 + 3 = 513 位元組，16 把就是 547 位元組，超過 P2SH 贖回腳本作為單次推入的 520 位元組上限，這就是 P2SH 最多 15 把的由來。OP_CHECKMULTISIG 本身的共識上限是 20 把。

OP_CHECKMULTISIG 有個設計缺陷：它會多從堆疊取走一個元素，所以解鎖資料前面總要多放一個 `OP_0`；BIP 147 規定這個元素必須是空的。

## 常見誤解

「每個人備份自己的助記詞就夠了」：還原多簽錢包需要知道全部參與者的公鑰（xpub）與錢包的結構。只有 2 份助記詞卻沒有第三把的 xpub，就算達到門檻也找不到錢。請另外備份錢包的輸出描述符（descriptor）。

## 規格與原始碼

[BIP 11](https://github.com/bitcoin/bips/blob/master/bip-0011.mediawiki)（M-of-N 標準交易）、[BIP 147](https://github.com/bitcoin/bips/blob/master/bip-0147.mediawiki)（NULLDUMMY）；`MAX_PUBKEYS_PER_MULTISIG` 與 `MAX_SCRIPT_ELEMENT_SIZE` 在 [`src/script/script.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/script/script.h)。Taproot 的 OP_CHECKSIGADD 見 [BIP 342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)。

## 深入閱讀

- [多重簽章入門](/learn/intermediate/multisig/)
- [多簽的腳本與限制](/tech/bitcoin-core/multisig/)
- [MuSig2](/learn/advanced/musig2/)
