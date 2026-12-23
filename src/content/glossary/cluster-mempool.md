---
term: 叢集記憶池
termEn: Cluster Mempool
short: 叢集記憶池是 Bitcoin Core 31.0 的記憶池新設計，把彼此相連的未確認交易分成叢集並排序，讓打包、驅逐與替換都依同一套費率排序判斷。
aliases: [Cluster Mempool, 叢集]
category: transaction
difficulty: advanced
relatedTerms: [mempool, rbf, cpfp, fee-rate, transaction-pinning]
---

只要透過父子關係相連，交易就屬於同一個叢集。每個叢集被排成線性順序，並切成一組組「區塊」（chunk），每組依其整體費率決定被挖出的先後。打包區塊時依這個順序選取，記憶池滿時從最後面驅逐，轉發宣告也依它排序，三者第一次用上同一套判斷。

31.0 取消了過去的祖先與後代數量、大小限制，改為每個叢集最多 64 筆交易、虛擬大小最多 101 kvB，CPFP carve-out 也一併移除。RBF 改為只在替換後記憶池的費率曲線嚴格變好時才接受，排除了舊規則下讓記憶池變差的替換。

## 實例

31.0 新增兩個 RPC：`getmempoolcluster` 列出某筆交易所在叢集的成員、排序與分組，`getmempoolfeeratediagram` 回傳整個記憶池的費率曲線；`getmempoolentry` 也多了分組的大小與手續費。

## 規格與原始碼

`DEFAULT_CLUSTER_LIMIT{64}` 與 `DEFAULT_CLUSTER_SIZE_LIMIT_KVB{101}` 在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/policy/policy.h)；行為變更見 [31.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)，名詞定義見 [`doc/policy/mempool-terminology.md`](https://github.com/bitcoin/bitcoin/blob/master/doc/policy/mempool-terminology.md)。

## 深入閱讀

- [叢集記憶池](/tech/bitcoin-core/cluster-mempool/)
- [記憶池](/tech/bitcoin-core/mempool/)
