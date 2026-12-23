---
term: 費率
termEn: Fee Rate
short: 費率是交易手續費除以交易的虛擬大小，單位通常是 sat/vB（每虛擬位元組幾聰），礦工依費率高低決定先打包哪些交易。
aliases: [手續費率, sat/vB]
category: transaction
difficulty: intermediate
relatedTerms: [fee, mempool, transaction, rbf, segwit]
---

區塊容量以重量（weight）計算，上限 4,000,000。虛擬位元組（vbyte）= 重量 ÷ 4：一般資料每位元組算 4 單位重量，見證資料只算 1 單位，所以同樣功能的交易，SegWit 或 Taproot 版本的 vbyte 比舊式交易小，付同樣費率時手續費也比較少。

例：一筆 1 個輸入、2 個輸出的 P2WPKH 交易約 141 vB，以 5 sat/vB 計，手續費約 705 聰。錢包通常讓你選擇費率，或依預估的確認時間自動填入；目前各費率需要等多久，可以看 [mempool.space](https://mempool.space/)。

## 常見誤解

「費率高的交易一定先被確認」：礦工看的是整組相連交易的費率。一筆高費率的子交易若依附在低費率的父交易上，礦工會把兩者合併計算，這也是 CPFP 能加速的原因。

## 深入閱讀

- [vbyte 是什麼](/tech/bitcoin-core/vbytes/)
- [交易重量](/tech/bitcoin-core/tx-weight/)
- [手續費估算](/learn/intermediate/fee-estimation/)
