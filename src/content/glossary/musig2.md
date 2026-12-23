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

## 深入閱讀

- [MuSig2 多簽聚合詳解](/learn/advanced/musig2/)
- [MuSig2 多方 Schnorr 簽章](/tech/bitcoin-core/musig2/)
- [BIP 327 導讀](/bips/bip-0327/)
