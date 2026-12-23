---
term: BIP
termEn: Bitcoin Improvement Proposal
short: BIP 是比特幣改進提案，以固定格式描述協議、節點軟體或流程的變更，公開收錄在 GitHub 的 bitcoin/bips 儲存庫供社群討論。
aliases: [比特幣改進提案]
category: development
difficulty: beginner
relatedTerms: [consensus, fork, soft-fork]
---

BIP 是比特幣社群提出與討論改動的標準文件。任何人都能撰寫，經郵件論壇與儲存庫討論後取得編號，內容包含動機、規格與相容性分析。依性質大致分三類：標準類（影響共識、P2P 或錢包互通，例如 SegWit 的 BIP 141）、資訊類（指引或慣例），以及流程類（規範提案本身怎麼運作，例如 BIP 1）。

錢包常見的 BIP 39（助記詞）、BIP 32（HD 錢包）、BIP 84（bc1q 地址的推導路徑）都屬於錢包層的標準，不需要軟分叉。

## 常見誤解

「拿到 BIP 編號就代表被採納」：編號只表示文件格式合格、可以討論。共識規則的提案要等節點軟體實作、經使用者與礦工部署並啟用，才真正生效；不少 BIP 從未啟用。

## 深入閱讀

- [BIP 索引與中文導讀](/bips/)
- [BIP 1：提案流程](/bips/bip-0001/)
- [bitcoin/bips 儲存庫](https://github.com/bitcoin/bips)
