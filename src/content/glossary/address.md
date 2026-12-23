---
term: 地址
termEn: Address
short: 地址是把一組花費條件（輸出腳本）編碼而成的字串，付款方依照它建立新的輸出，常見格式有 1、3、bc1q、bc1p 開頭四種。
aliases: [比特幣地址, Bitcoin Address]
category: basic
difficulty: beginner
relatedTerms: [public-key, wallet, utxo, script, bech32, address-reuse]
---

比特幣地址不是帳戶，而是一段帶檢查碼的編碼：錢包把「誰能花這筆錢」的條件（輸出腳本，scriptPubKey）轉成方便複製、掃描的字串。付款時，錢包把地址解碼回腳本，寫進新的輸出。

| 開頭 | 類型                       | 編碼               |
| ---- | -------------------------- | ------------------ |
| 1    | P2PKH（Legacy）            | Base58Check        |
| 3    | P2SH（常見於舊式多簽）     | Base58Check        |
| bc1q | SegWit v0（P2WPKH、P2WSH） | Bech32（BIP 173）  |
| bc1p | Taproot（P2TR）            | Bech32m（BIP 350） |

## 實例

BIP 173 的測試向量：地址 `bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4` 解碼後的輸出腳本是 `0014751e76e8199196d454941c45d1b3a323f1433bd6`，也就是見證版本 0（`00`）加上一次 20 位元組推入（`14`）的公鑰雜湊。舊式地址 `1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa` 解碼後則是 P2PKH 腳本 `76a914` + 20 位元組雜湊 + `88ac`。

## 為什麼重要

地址只是腳本的外包裝，錢包與交易所比對、監控收款時都應該以輸出腳本為準；同一把公鑰包成不同類型，就是不同的地址、不同的腳本。

## 常見誤解

「地址裡有餘額」：鏈上只有一筆筆 UTXO，餘額是錢包把屬於你的 UTXO 加總的結果。同一個地址重複收款會讓別人把你的交易串在一起，錢包預設每次產生新地址就是為了這個。

## 規格與原始碼

[BIP 173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki)（Bech32）、[BIP 350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki)（Bech32m）；Bitcoin Core 的編解碼在 [`src/key_io.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/key_io.cpp)。

## 深入閱讀

- [地址類型比較](/learn/intermediate/address-types/)
- [Bitcoin Core 的地址格式](/tech/bitcoin-core/addresses/)
- [地址重複使用的風險](/tech/bitcoin-core/address-reuse/)
