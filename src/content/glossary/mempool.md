---
term: 記憶池
termEn: Mempool
short: 記憶池是每個節點各自保存、已經驗證但尚未被打包的交易集合，交易依費率排隊，礦工從中挑選費率高的放進下一個區塊。
aliases: [交易池, Memory Pool]
category: protocol
difficulty: intermediate
relatedTerms: [transaction, mining, fee, rbf, cpfp, cluster-mempool, standardness, package-relay]
---

交易廣播後，每個收到它的節點先檢查共識規則與本地政策，合格就放進自己的記憶池並轉發。不存在「全網唯一的記憶池」，各節點看到的內容會略有不同。

Bitcoin Core 的預設值：記憶池上限 300 MB（以記憶體用量計），超過時從費率最低的交易開始移除，並暫時提高進池門檻；交易超過 336 小時（兩週）未確認也會被移除。31.0 起採用叢集記憶池（cluster mempool），挖礦、驅逐與替換用同一套排序。即時狀況可看 [mempool.space](https://mempool.space/)。

## 常見誤解

「交易從記憶池消失就是失敗了」：被擠出某個節點不代表交易失效，它可能還在別的節點裡，之後也能重新廣播；只要輸入沒有被別的交易花掉，它仍然可能被確認。

## 規格與原始碼

`DEFAULT_MAX_MEMPOOL_SIZE_MB{300}` 與 `DEFAULT_MEMPOOL_EXPIRY_HOURS{336}` 在 [`src/kernel/mempool_options.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/kernel/mempool_options.h)；叢集記憶池的變更見 [31.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)。

## 深入閱讀

- [Mempool 運作](/tech/bitcoin-core/mempool/)
- [叢集記憶池](/tech/bitcoin-core/cluster-mempool/)
- [記憶池驅逐規則](/tech/bitcoin-core/mempool-eviction/)
