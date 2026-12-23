---
term: 測試網路
termEn: Testnet
short: 測試網路是規則與主網幾乎相同、但幣沒有價值的公開比特幣網路，供開發者測試軟體與交易，截至 2026 年 12 月主要使用 testnet4 與 signet，SegWit 地址以 tb1 開頭。
aliases: [測試網, Testnet3, Testnet4]
category: development
difficulty: beginner
relatedTerms: [mainnet, bitcoin, node]
---

比特幣有三種常用的測試環境。testnet4（BIP 94，Bitcoin Core 28.0 加入）是公開的工作量證明網路，最接近主網的真實狀況；舊的 testnet3 在 28.0 起標為棄用。signet 是由簽章控制出塊的公開網路，出塊較可預期，適合整合測試與示範。regtest 只在自己的電腦上執行，可以一次挖出任意數量的區塊，適合自動化測試。

在 Bitcoin Core 中以 -testnet4、-signet 或 -regtest 啟動即可切換。測試幣可以從水龍頭免費領取。

## 實例

各網路的預設值（Bitcoin Core 32.1）：

| 網路     | 啟動參數    | P2P 埠 | RPC 埠 | Bech32 前綴 |
| -------- | ----------- | ------ | ------ | ----------- |
| testnet4 | `-testnet4` | 48333  | 48332  | `tb1`       |
| signet   | `-signet`   | 38333  | 38332  | `tb1`       |
| regtest  | `-regtest`  | 18444  | 18443  | `bcrt1`     |
| testnet3 | `-testnet`  | 18333  | 18332  | `tb1`       |

testnet4 保留了一條例外規則：區塊時間戳比前一個區塊晚超過 20 分鐘時，可以用最低難度出塊。看區塊 167,000 到 167,099 這 100 個（2026-12-18），有 88 個是難度 1，其餘 12 個的難度是 2,385,850,237。所以在 testnet4 上，確認數多不代表累積的工作量多。

## 常見誤解

「測試網的幣可以拿來賣」：測試幣依設計沒有價值。testnet3 曾因有人囤積、轉售測試幣而難以取得，這也是推出 testnet4 的原因之一。

## 規格與原始碼

[`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp)（各網路的參數與埠號）、[`src/chainparamsbase.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/chainparamsbase.cpp)（啟動參數與 RPC 埠）、[BIP 94](https://github.com/bitcoin/bips/blob/master/bip-0094.mediawiki)（testnet4）、[BIP 325](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)（signet）。

## 深入閱讀

- [測試網路比較與 regtest 實作](/tech/bitcoin-core/test-networks/)
- [BIP 94（testnet4）](https://github.com/bitcoin/bips/blob/master/bip-0094.mediawiki)
