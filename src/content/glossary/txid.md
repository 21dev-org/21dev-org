---
term: 交易 ID
termEn: Transaction ID
short: 交易 ID（txid）是交易不含見證資料的序列化內容經雙重 SHA-256 得到的 32 位元組識別碼；連同見證一起計算的版本稱為 wtxid。
aliases: [TXID, 交易雜湊, Transaction Hash]
category: transaction
difficulty: intermediate
relatedTerms: [transaction, witness, malleability, merkle-tree, input]
---

每個輸入以「txid 加輸出索引」指出它要花的 UTXO。區塊頭裡的 Merkle 根由區塊內各交易的 txid 組成，見證承諾則以 wtxid 計算。區塊瀏覽器與 RPC 顯示的 txid 是把雜湊的位元組順序反過來的十六進位字串，自己計算時要注意。

不花 SegWit 輸入的交易沒有見證，txid 與 wtxid 相同。BIP 339 之後，節點之間改以 wtxid 宣告與請求交易，因為兩筆 txid 相同、見證不同的交易可能一筆有效一筆無效，只看 txid 會分不清。

## 深入閱讀

- [WTXID：含見證的交易 ID](/tech/bitcoin-core/wtxid/)
- [交易結構](/tech/bitcoin-core/transaction/)
