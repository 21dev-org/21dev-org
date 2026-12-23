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

## 實例

交易 [`9385f07d…bca5`](https://mempool.space/tx/9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5) 完整序列化有 191 位元組，去掉見證後剩 82 位元組。兩者各做一次雙重 SHA-256：

```text
txid （82 位元組）   9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5
wtxid（191 位元組）  5329d261518d641b5677abc0d09da7d5c521b05eb51e6f46ff42eb63c1c1240b
```

## 為什麼重要

閃電網路這類協定會在上一筆交易確認之前，就先簽好花費它的交易。後面的交易以 txid 指向前面那筆，如果 txid 會被第三方改掉，事先簽好的交易就全部作廢。SegWit 讓 txid 不再受簽章影響，才能在不信任對方的情況下建立一連串未確認的交易。

## 常見誤解

「txid 絕對不會重複」：早期有兩組 coinbase 交易內容完全相同，txid 也就相同。區塊 91,722 與 91,880 都有 `e3bf3d07…5fb468`，區塊 91,812 與 91,842 都有 `d5d27987…d88599`。BIP 30 禁止覆蓋尚未花完的同名交易，BIP 34 再要求 coinbase 寫入區塊高度，避免重演；這兩組舊案例則在 Bitcoin Core 裡列為例外。

## 規格與原始碼

[`src/primitives/transaction.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/transaction.cpp)（`ComputeHash` 與 `ComputeWitnessHash`）、[BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)（wtxid 的定義）、[BIP 339](https://github.com/bitcoin/bips/blob/master/bip-0339.mediawiki)、[BIP 30](https://github.com/bitcoin/bips/blob/master/bip-0030.mediawiki)、[BIP 34](https://github.com/bitcoin/bips/blob/master/bip-0034.mediawiki)。

## 深入閱讀

- [WTXID：含見證的交易 ID](/tech/bitcoin-core/wtxid/)
- [交易結構](/tech/bitcoin-core/transaction/)
