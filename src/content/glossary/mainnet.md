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

## 常見誤解

「測試網的幣也值錢」：測試網的幣依設計沒有價值，可以從水龍頭免費領取。若有人兜售測試幣或聲稱能兌換成主網比特幣，多半是詐騙。

## 深入閱讀

- [測試網路比較](/tech/bitcoin-core/test-networks/)
- [網路魔數](/tech/bitcoin-core/network-magic/)
- [chainparams：各網路的參數](/tech/bitcoin-core/chainparams/)
