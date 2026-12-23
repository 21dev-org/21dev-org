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

## 實例

[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 的區塊頭，欄位值如下：版本 `0x2a5fe000`、前一區塊 `0000…8494ab`、Merkle 根 `031b417c…a5894f`、時間 1713571767（2024-04-20 00:09:27 UTC）、bits `0x17034219`、nonce 3,932,395,645。bits 的第一個位元組 0x17（23）是長度、後三個位元組是係數，目標值 = 0x034219 × 256^(23 − 3)。把 80 位元組做兩次 SHA-256，得到 `00000000000000000003…da83a5`，低於目標值，所以有效。

## 規格與原始碼

欄位定義是 [`src/primitives/block.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/block.h) 的 `CBlockHeader`；bits 的展開與工作量檢查在 [`src/pow.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/pow.cpp) 的 `CheckProofOfWork`，壓縮格式的換算在 [`src/arith_uint256.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/arith_uint256.cpp) 的 `SetCompact`。

## 深入閱讀

- [區塊頭](/tech/bitcoin-core/block-header/)
- [區塊頭優先同步](/tech/bitcoin-core/headers-first/)
