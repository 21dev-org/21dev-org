---
term: MuSig2
termEn: MuSig2
short: MuSig2 是 BIP 327 定義的多方 Schnorr 簽章協定，n 位簽署者把公鑰聚合成一把，共同產生一個簽章，鏈上看起來和單一簽署者完全相同。
aliases: [BIP-327, 多方簽章聚合, 金鑰聚合]
category: cryptography
difficulty: advanced
relatedTerms: [schnorr, taproot, multisig, nonce, signature]
---

Schnorr 簽章具有線性，多把公鑰可以合併成一把聚合公鑰，多個部分簽章也能合併成一個有效簽章。MuSig2 規定了安全的做法：簽章只需兩輪通訊，第一輪交換 nonce，而且可以在要簽的訊息確定之前就先完成。產生的簽章是標準的 BIP 340 簽章，可直接用於 Taproot 的金鑰路徑。

MuSig2 只能做 n-of-n，所有人都必須參與；需要 t-of-n 時，要改用 FROST 之類的門檻簽章方案，或在 Taproot 腳本樹中加入其他花費路徑。實作上最大的風險是 nonce：同一組秘密 nonce 絕不能用在兩次簽章，否則私鑰可被算出。閃電網路的 Taproot 通道就用 MuSig2 讓雙方共管注資輸出。

## 實例

BIP 327 的[測試向量](https://github.com/bitcoin/bips/blob/master/bip-0327/vectors/key_agg_vectors.json)把三把公鑰 `02F9308A…BCE036F9`、`03DFF1D7…502BA659`、`023590A9…D038CA66` 聚合成一把 32 位元組的公鑰：

```text
90539EEDE565F5D054F32CC0C220126889ED1E5D193BAF15AEF344FE59D4610C
```

同樣三把公鑰倒過來排，得到的卻是 `6204DE8B…5DF54B2B`。順序會影響結果，所以參與者要先約定排法；描述符的 `musig()` 規定一律先用 BIP 327 的 KeySort 排序。

## 為什麼重要

不管幾個人參與，鏈上都只有一個 64 位元組的簽章，見證是 66 WU。同樣是 3-of-3，用 P2WSH 多簽要放三個簽章和完整腳本，約 327 WU，還會公開每一把公鑰。

## 常見誤解

「聚合公鑰就是把大家的公鑰加起來」：只做加法並不安全。最後一個交出公鑰的人可以先看到別人的公鑰 P，再謊稱自己的公鑰是 Q − P，加總後就剩下只有自己能控制的 Q。MuSig2 會先用全部公鑰的雜湊替每把公鑰算出係數，相乘後才相加，這招就失效了。

## 規格與原始碼

[BIP 327](https://github.com/bitcoin/bips/blob/master/bip-0327.mediawiki)；描述符語法是 [BIP 390](https://github.com/bitcoin/bips/blob/master/bip-0390.mediawiki)，PSBT 欄位是 [BIP 373](https://github.com/bitcoin/bips/blob/master/bip-0373.mediawiki)。Bitcoin Core 30.0 起支援 `musig()` 描述符，31.0 起可用它簽署（[`doc/bips.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/bips.md)）。

## 深入閱讀

- [MuSig2 多簽聚合詳解](/learn/advanced/musig2/)
- [MuSig2 多方 Schnorr 簽章](/tech/bitcoin-core/musig2/)
- [BIP 327 導讀](/bips/bip-0327/)
