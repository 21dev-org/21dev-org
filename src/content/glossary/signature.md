---
term: 數位簽章
termEn: Digital Signature
short: 數位簽章是用私鑰對一段資料計算出的證明，任何人都能用對應的公鑰驗證它，確認資料確實經私鑰持有者授權且未被改動。
aliases: [數位簽名, 簽名, Signature]
category: cryptography
difficulty: intermediate
relatedTerms: [private-key, public-key, transaction, schnorr, ecdsa, sighash]
---

花費一般錢包的 UTXO 時，每個輸入都要附上簽章；例外是 coinbase，以及本來就不要求簽章的腳本，例如 P2A 錨定輸出。簽章綁定的是交易的特定內容：sighash 旗標決定涵蓋哪些部分，最常見的 SIGHASH_ALL 涵蓋全部輸入與輸出，改動任何金額或收款腳本都會讓簽章失效。

比特幣使用兩種演算法：舊式與 SegWit v0 輸出使用的 ECDSA（DER 編碼，約 71 到 72 位元組），以及 Taproot 使用的 Schnorr（BIP 340，固定 64 位元組，使用非預設的 sighash 時再加 1 個位元組）。兩者都在 secp256k1 曲線上運作。簽署時需要的秘密 nonce 絕不能重複或被預測，否則私鑰可被算出。

## 實例

交易 [`9385f07d…bca5`](https://mempool.space/tx/9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5) 花費一個 P2WPKH 輸出，簽章 71 位元組：70 位元組的 DER 編碼加上結尾的 `01`（SIGHASH_ALL）。被簽署的 sighash 是：

```text
原交易（輸出 37,769 聰）    d1b4fb9d7ca7ccb01c428f15be4262ba0d531dd33b8d7bc13390906ac9efb0f3
把輸出改成 37,770 聰        996459248b0a25551f074f7d05e5fc8d8c9618e64c743c83092f0c79264ad838
```

同一個簽章配第一個值驗證成功，配第二個值失敗，所以只多拿 1 聰也會讓交易無效。SegWit 的 sighash 還涵蓋被花費輸入的金額，謊報輸入金額同樣通不過。

## 常見誤解

「簽章就是用私鑰加密」：簽章不會把資料藏起來，交易內容與簽章都是公開的。它只證明「持有私鑰的人同意了這份資料」，而且不會洩露私鑰。

## 規格與原始碼

[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)（Schnorr 簽章）、[BIP 143](https://github.com/bitcoin/bips/blob/master/bip-0143.mediawiki)（SegWit v0 的 sighash）、[`src/pubkey.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/pubkey.cpp)（`CPubKey::Verify` 與 `XOnlyPubKey::VerifySchnorr`）。

## 深入閱讀

- [數位簽章入門](/learn/advanced/digital-signatures/)
- [Sighash 類型](/tech/bitcoin-core/sighash/)
- [用地址簽署訊息](/tech/bitcoin-core/signmessage/)
