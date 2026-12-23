---
term: 公鑰
termEn: Public Key
short: 公鑰是由私鑰在 secp256k1 橢圓曲線上單向計算出的點，用來驗證簽章與產生地址，可以公開，但無法反推出私鑰。
aliases: [公開金鑰]
category: cryptography
difficulty: beginner
relatedTerms: [private-key, address, signature, schnorr]
---

公鑰 = 私鑰 × 基點 G。比特幣常見的編碼有兩種：壓縮公鑰 33 位元組（一個表示 y 座標奇偶的前綴加上 x 座標），以及 Taproot 使用的 x-only 公鑰 32 位元組。

公鑰的用途是驗證：任何人都能用它確認一個簽章確實由對應私鑰產生，而簽章不會洩露私鑰。舊式地址存的是公鑰的雜湊，花費時才公開公鑰；Taproot 地址則直接包含公鑰。

## 實例

私鑰 1 的公鑰是基點 G。G 的 y 座標結尾是 `…B8`，為偶數，所以壓縮編碼以 `02` 開頭：

```
0279BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
```

去掉前綴的 32 位元組就是 Taproot 使用的 x-only 公鑰；未壓縮編碼則是 `04` 加上 x、y 各 32 位元組，共 65 位元組。

## 常見誤解

「公開公鑰會讓私鑰變危險」：在一般電腦上不會。但仍不建議重複使用同一個地址：別人能把你的交易串在一起，而且公鑰一旦上鏈就會長期暴露，未來若出現足夠大的量子電腦，這些公鑰是最先受影響的。

## 規格與原始碼

x-only 公鑰見 [BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)；Bitcoin Core 依第一個位元組判斷長度（`02`、`03` 為 33 位元組，`04` 為 65 位元組），見 [`src/pubkey.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/pubkey.h)。

## 深入閱讀

- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
- [x-only 公鑰](/tech/bitcoin-core/x-only-pubkeys/)
- [哪些幣的公鑰已經曝光](/quantum/exposure/)
