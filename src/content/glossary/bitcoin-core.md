---
term: Bitcoin Core
termEn: Bitcoin Core
short: Bitcoin Core 是承接中本聰原始程式碼的開源比特幣節點軟體，包含全節點、錢包與圖形介面，截至 2026 年 12 月的最新版本為 32.1。
aliases: [比特幣核心, bitcoind, Bitcoin-Qt]
category: development
difficulty: beginner
relatedTerms: [node, consensus, wallet, pruned-node, bip]
---

它的前身就是中本聰在 2009 年 1 月發布的第一版比特幣軟體，2014 年起改名 Bitcoin Core。程式碼以 C++ 撰寫，由全球志願與受贊助的開發者在 GitHub 上公開審查，任何改動都要經過多人審閱與測試才會合併。

主要元件：bitcoind（背景執行的節點）、bitcoin-qt（圖形介面）、bitcoin-cli（以 RPC 操作節點），以及內建的描述符錢包。大約每六個月發布一個主要版本，每個版本會列出共識、政策、P2P 與錢包的變更，官方固定維護最近三個主要版本，更舊的就停止維護。

## 實例

版本號是「主要版本.維護版本」。32.1 在程式內部的數字是 10,000 × 32 + 100 × 1 = 320,100，連線時向其他節點自稱 `/Satoshi:32.1.0/`，沿用了改名前的客戶端名稱。32.x 在 2026 年 10 月 27 日發布，29.x 同一天停止維護，仍在維護的是 30.x、31.x 與 32.x。

## 常見誤解

「Bitcoin Core 的開發者決定比特幣的規則」：開發者只能發布軟體，是否升級由每個執行節點的人自己決定；軟分叉需要廣泛共識才會啟用。

## 規格與原始碼

改名記錄在 [0.9.0 發布說明](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/release-notes/release-notes-0.9.0.md)，版本號與客戶端名稱在 [`src/clientversion.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/clientversion.h) 與 [`src/clientversion.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/clientversion.cpp)，維護期限見 [Software Life Cycle](https://bitcoincore.org/en/lifecycle/)。

## 深入閱讀

- [Bitcoin Core 技術文件](/tech/bitcoin-core/)
- [自己架一個節點](/learn/basics/running-node/)
- [Bitcoin Core 版本發布說明](https://bitcoincore.org/en/releases/)
