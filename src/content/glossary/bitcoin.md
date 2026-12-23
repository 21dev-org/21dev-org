---
term: 比特幣
termEn: Bitcoin
short: 比特幣是 2009 年上線、不靠中央機構發行與記帳的數位貨幣，由全球的節點共同驗證每筆交易，總量上限約 2,100 萬枚。
aliases: [BTC, XBT]
category: basic
difficulty: beginner
relatedTerms: [satoshi, blockchain, mining, whitepaper, satoshi-nakamoto]
---

比特幣由化名中本聰的作者在 2008 年以白皮書提出，2009 年 1 月 3 日挖出創世區塊。帳本是一條公開的區塊鏈，任何人都能執行節點、自行驗證每一筆交易；新區塊由礦工以工作量證明產生，平均約 10 分鐘一個。

發行量寫在規則裡：區塊補貼從 50 BTC 起，每 210,000 個區塊減半，總量收斂到 20,999,999.9769 BTC。最小單位是聰，1 BTC = 1 億聰。習慣上大寫 Bitcoin 指網路與協定，小寫 bitcoin 指貨幣單位。

## 實例

把規則允許的補貼加起來就能算出進度。高度 0 到 839,999 是前四個減半週期，每期 210,000 個區塊，補貼依序為 50、25、12.5、6.25 BTC：210,000 × 93.75 = 19,687,500 BTC，占上限的 93.75%。這是規則允許的最大值，能動用的更少，例如創世區塊的 50 BTC 就永遠花不掉。

## 常見誤解

「比特幣是匿名的」：交易全部公開，地址只是化名。只要地址和身分被連結（例如交易所實名），相關交易就能被追蹤。

## 規格與原始碼

設計見 [比特幣白皮書](https://bitcoin.org/bitcoin.pdf)。補貼由 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `GetBlockSubsidy` 計算；1 BTC 等於 100,000,000 聰的 `COIN` 定義在 [`src/consensus/amount.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/amount.h)。

## 深入閱讀

- [比特幣是什麼？](/learn/basics/what-is-bitcoin/)
- [比特幣如何運作](/learn/basics/how-bitcoin-works/)
- [比特幣白皮書（PDF）](https://bitcoin.org/bitcoin.pdf)
