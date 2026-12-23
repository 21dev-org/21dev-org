---
term: Bitcoin Core
termEn: Bitcoin Core
short: Bitcoin Core 是承接中本聰原始程式碼的開源比特幣節點軟體，也是網路上最多節點採用的實作，包含全節點、錢包與圖形介面，截至 2026 年 12 月的最新版本為 32.1。
aliases: [比特幣核心, bitcoind, Bitcoin-Qt]
category: development
difficulty: beginner
relatedTerms: [node, consensus, wallet, pruned-node, bip]
---

它的前身就是中本聰在 2009 年 1 月發布的第一版比特幣軟體，2014 年起改名 Bitcoin Core。程式碼以 C++ 撰寫，由全球志願與受贊助的開發者在 GitHub 上公開審查，任何改動都要經過多人審閱與測試才會合併。

主要元件：bitcoind（背景執行的節點）、bitcoin-qt（圖形介面）、bitcoin-cli（以 RPC 操作節點），以及內建的描述符錢包。大約每六個月發布一個主要版本，每個版本會列出共識、政策、P2P 與錢包的變更，舊版本會在一段時間後停止維護。

## 常見誤解

「Bitcoin Core 的開發者決定比特幣的規則」：開發者只能發布軟體，是否升級由每個執行節點的人自己決定；軟分叉需要廣泛共識才會啟用。

## 深入閱讀

- [Bitcoin Core 技術文件](/tech/bitcoin-core/)
- [自己架一個節點](/learn/basics/running-node/)
- [Bitcoin Core 版本發布說明](https://bitcoincore.org/en/releases/)
