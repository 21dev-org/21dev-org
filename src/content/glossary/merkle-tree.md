---
term: Merkle 樹
termEn: Merkle Tree
short: Merkle 樹是把資料兩兩雜湊、逐層合併到單一根雜湊的樹狀結構，比特幣用它把區塊內所有交易壓成區塊頭裡的 32 位元組 Merkle 根。
aliases: [默克爾樹, Hash Tree]
category: cryptography
difficulty: advanced
relatedTerms: [hash, block, transaction, spv]
---

區塊內每筆交易的 txid 是樹葉；相鄰兩個雜湊串接後再做雙重 SHA-256，得到上一層，數量是奇數時最後一個與自己配對，一路算到只剩一個值，也就是 Merkle 根。任何一筆交易被改動，根就會改變，區塊頭的工作量證明也隨之失效。

好處是證明很短：要證明某筆交易在區塊裡，只需要提供它到根的路徑上的兄弟雜湊。一個約 4,000 筆交易的區塊，證明只要 12 個雜湊。輕錢包（SPV）就是靠這種證明，在不下載整個區塊的情況下確認交易被收錄。Taproot 也用 Merkle 樹組織多個花費腳本。

## 深入閱讀

- [Merkle 樹與 Merkle 證明](/tech/bitcoin-core/merkle-tree/)
- [SPV 輕節點](/tech/bitcoin-core/spv/)
