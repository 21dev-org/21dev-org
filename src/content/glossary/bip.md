---
term: BIP
termEn: Bitcoin Improvement Proposal
short: BIP 是比特幣改進提案，以固定格式描述協定、節點軟體或流程的變更，公開收錄在 GitHub 的 bitcoin/bips 儲存庫供社群討論。
aliases: [比特幣改進提案]
category: development
difficulty: beginner
relatedTerms: [consensus, fork, soft-fork]
---

BIP 是比特幣社群提出與討論改動的標準文件。任何人都能撰寫，經郵件論壇與儲存庫討論後取得編號，內容包含動機、規格與相容性分析。目前的流程由 BIP 3 規範，它取代了 BIP 2，BIP 2 又取代 BIP 1。提案分三類：規格類（Specification，例如 SegWit 的 BIP 141）、資訊類（Informational，例如 BIP 9），以及流程類（Process，規範提案本身怎麼運作，例如 BIP 3）。

錢包常見的 BIP 39（助記詞）、BIP 32（HD 錢包）、BIP 84（bc1q 地址的推導路徑）都屬於錢包層的標準，不需要軟分叉。

## 實例

BIP 34 的檔頭寫著：層級為共識（軟分叉）、類型 Specification、狀態 Deployed、2012 年 7 月 6 日取得編號。內文規定 coinbase 交易必須以區塊高度開頭，並記錄部署結果：最後一個版本 1 的區塊是高度 227,835。從取得編號到全網執行，隔了八個多月。

## 常見誤解

「拿到 BIP 編號就代表被採納」：編號由 BIP 編輯分配，條件是文件符合格式、切題、內容夠完整，而且已有實質進展、不只是初步構想，例如經過大量公開討論；編輯認為乏人關注的提案，不應分配編號。但取得編號不代表會被採用：BIP 代表的是作者的建議，不是社群共識。共識規則的提案要等節點軟體實作、經使用者與礦工部署並啟用，才真正生效；不少 BIP 從未啟用。

## 規格與原始碼

流程見 [BIP 3](https://github.com/bitcoin/bips/blob/master/bip-0003.md)，狀態有 Draft、Complete、Deployed 與 Closed。Bitcoin Core 實作了哪些 BIP、從哪一版開始，列在 [`doc/bips.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/bips.md)。

## 深入閱讀

- [BIP 索引與中文導讀](/bips/)
- [BIP 1：最早的提案流程](/bips/bip-0001/)
- [bitcoin/bips 儲存庫](https://github.com/bitcoin/bips)
