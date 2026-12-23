---
term: 衍生路徑
termEn: Derivation Path
short: 衍生路徑是 HD 錢包從主金鑰推出某把子金鑰的位置描述，例如 m/84'/0'/0'/0/0，依 BIP 44 的慣例各層依序代表用途、幣種、帳戶、找零與地址索引。
aliases: [推導路徑, BIP-44, BIP-84]
category: wallet
difficulty: intermediate
relatedTerms: [hd-wallet, seed-phrase, xpub, descriptor, private-key]
---

BIP 44 定義的五層結構是 m / purpose' / coin_type' / account' / change / address_index，加撇號的層是強化衍生，無法只靠父層公鑰推出子金鑰。purpose 標示地址類型：44 為 P2PKH、49 為包在 P2SH 裡的 SegWit、84 為原生 SegWit（BIP 84）、86 為 Taproot；coin_type 0 是比特幣主網，1 是測試網。change 為 0 是收款地址，1 是找零地址。

同一組助記詞走不同路徑會得到完全不同的地址。換錢包還原時找不到餘額，最常見的原因就是新錢包預設的路徑或地址類型不同。輸出描述符把路徑與主金鑰指紋明確寫下，可以避免這個問題。

## 實例

同一組助記詞 `abandon` ×11 + `about`，依 BIP 84 與 BIP 86 的測試向量：

| 路徑            | 地址                                                             |
| --------------- | ---------------------------------------------------------------- |
| m/84'/0'/0'/0/0 | `bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu`                     |
| m/84'/0'/0'/0/1 | `bc1qnjg0jd8228aq7egyzacy8cys3knf9xvrerkf9g`                     |
| m/84'/0'/0'/1/0 | `bc1q8c6fshw2dlwun7ekn9qwf37cu2rn755upcp6el`                     |
| m/86'/0'/0'/0/0 | `bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr` |

只改一層數字，就是完全不同的地址。

## 規格與原始碼

[BIP 44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)（五層結構）、[BIP 84](https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki)、[BIP 86](https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki)（各自附測試向量），以及 [BIP 43](https://github.com/bitcoin/bips/blob/master/bip-0043.mediawiki)（purpose 欄位的約定）。

## 深入閱讀

- [BIP 44 導讀](/bips/bip-0044/)
- [BIP 84 導讀](/bips/bip-0084/)
- [HD 錢包與助記詞](/learn/intermediate/hd-wallets/)
