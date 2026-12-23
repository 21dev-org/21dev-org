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

## 深入閱讀

- [Bech32 與 Bech32m 地址編碼](/tech/bitcoin-core/bech32/)
- [BIP 173 導讀](/bips/bip-0173/)
- [BIP 350 導讀](/bips/bip-0350/)
