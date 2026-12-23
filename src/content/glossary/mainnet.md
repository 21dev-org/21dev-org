---
term: 主網
termEn: Mainnet
short: 主網是承載真實比特幣價值的正式網路，所有實際的付款與交易都在這裡進行，相對於開發測試用的 testnet4、signet 與 regtest 等網路。
aliases: [主網路, 正式網路]
category: protocol
difficulty: beginner
relatedTerms: [testnet, bitcoin, blockchain, node]
---

Bitcoin Core 啟動時若不加任何網路參數，連上的就是主網。主網有自己的創世區塊、P2P 預設埠 8333、訊息開頭的網路魔數，以及獨立的地址前綴：bc1 或 1、3 開頭；測試網路的地址則以 tb1、m、n、2 等開頭，兩邊的地址與幣不能互通。

開發時通常先在 regtest（本機）或 signet、testnet4（公開測試網路）上驗證，確定沒問題再上主網。主網上的錯誤無法撤回：送錯地址、手續費填錯一位數，損失都是真的。

## 實例

同一把公鑰在不同網路上的 P2WPKH 地址：

| 網路     | P2P 埠 | 網路魔數   | 地址                                           |
| -------- | ------ | ---------- | ---------------------------------------------- |
| 主網     | 8333   | `f9beb4d9` | `bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4`   |
| testnet4 | 48333  | `1c163f28` | `tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx`   |
| signet   | 38333  | `0a03cf40` | 與 testnet4 相同                               |
| regtest  | 18444  | `fabfb5da` | `bcrt1qw508d6qejxtdg4y5r3zarvary0c5xw7kygt080` |

三個地址的中段完全一樣，不同的是前綴與最後 6 個字元的檢查碼，錢包據此就能擋下貼錯網路的地址。signet 與 testnet4 共用 `tb1` 前綴，光看地址分不出是哪一個測試網路。

## 常見誤解

「測試網的幣也值錢」：測試網的幣依設計沒有價值，可以從水龍頭免費領取。若有人兜售測試幣或聲稱能兌換成主網比特幣，多半是詐騙。

## 規格與原始碼

各網路的埠、魔數、前綴與創世區塊都在 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp)；表中 `bc1` 與 `tb1` 開頭的地址是 [BIP 173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki) 的範例，`bcrt1` 的地址由同一把公鑰換前綴算出，testnet4 定義於 [BIP 94](https://github.com/bitcoin/bips/blob/master/bip-0094.mediawiki)。

## 深入閱讀

- [測試網路比較](/tech/bitcoin-core/test-networks/)
- [網路魔數](/tech/bitcoin-core/network-magic/)
- [chainparams：各網路的參數](/tech/bitcoin-core/chainparams/)
