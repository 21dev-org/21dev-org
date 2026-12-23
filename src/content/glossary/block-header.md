---
term: 區塊頭
termEn: Block Header
short: 區塊頭是每個區塊開頭固定 80 位元組的摘要，包含版本、前一區塊雜湊、Merkle 根、時間戳、難度目標與 nonce，挖礦就是反覆雜湊它。
aliases: [Block Header, 區塊標頭]
category: protocol
difficulty: intermediate
relatedTerms: [block, merkle-tree, proof-of-work, nonce, difficulty]
---

區塊頭有六個欄位：版本（4 位元組）、前一區塊的雜湊（32）、交易 Merkle 根（32）、時間戳（4）、壓縮表示的難度目標 bits（4）與 nonce（4）。區塊雜湊是區塊頭的雙重 SHA-256，必須低於 bits 代表的目標值，區塊才有效。前一區塊雜湊把區塊串成鏈，Merkle 根則讓區塊頭承諾區塊內的每一筆交易。

因為區塊頭很小，節點可以先下載整條區塊頭鏈、確認累積工作量最多的是哪一條，再去下載完整區塊，這就是 headers-first 同步。SPV 錢包也只保存區塊頭，再用 Merkle 證明確認某筆交易被收錄在區塊中。

## 深入閱讀

- [區塊頭](/tech/bitcoin-core/block-header/)
- [區塊頭優先同步](/tech/bitcoin-core/headers-first/)
