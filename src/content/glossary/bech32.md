---
term: Bech32
termEn: Bech32
short: Bech32 是 BIP 173 定義的 SegWit 地址編碼，以 bc1 開頭並內建檢查碼；BIP 350 的 Bech32m 修正其弱點，用於 Taproot 地址。
aliases: [Bech32m, BIP-173, BIP-350, bc1]
category: wallet
difficulty: intermediate
relatedTerms: [address, segwit, taproot, npub]
---

Bech32 字串由人類可讀部分（主網為 bc）、分隔符 1 與資料部分組成，資料只用 32 個字元，排除容易混淆的 1、b、i、o，而且整個地址全小寫或全大寫。檢查碼保證能偵測任何最多影響 4 個字元的錯誤，錢包也能指出錯誤可能的位置，但不應自動更正地址。

後來發現 Bech32 有個弱點：字串以 p 結尾時，在它前面插入或刪除 q 不會被檢查碼發現。BIP 350 因此為見證版本 1 以上的地址定義 Bech32m，只換了檢查碼常數；v0 地址（bc1q）繼續用 Bech32，Taproot 地址（bc1p）用 Bech32m。閃電發票與 Nostr 的 npub 也使用 Bech32 編碼。

## 實例

BIP 的測試向量 `bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4` 是 42 個字元的 v0 地址，檢查碼運算的結果是 1，所以是 Bech32。`bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0` 是 62 個字元的 v1 地址，結果是 `0x2bc830a3`，所以是 Bech32m。把任一地址的最後一個字元改掉，結果就對不上，錢包會拒絕。

## 為什麼重要

打錯地址而剛好通過檢查，資金就可能送到沒人能花的地方。v0 地址只允許 20 或 32 位元組的見證程式，長度固定，所以不受 q 插入弱點影響；之後的版本允許更多長度，才需要換掉常數。

## 規格與原始碼

[BIP 173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki) 定義 Bech32 與 v0 地址，[BIP 350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki) 定義 Bech32m；兩個常數與編解碼實作在 [`src/bech32.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/bech32.cpp)。

## 深入閱讀

- [Bech32 與 Bech32m 地址編碼](/tech/bitcoin-core/bech32/)
- [BIP 173 導讀](/bips/bip-0173/)
- [BIP 350 導讀](/bips/bip-0350/)
