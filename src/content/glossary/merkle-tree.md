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

## 實例

高度 100,000 的區塊有 4 筆交易。把四個 txid 各自反轉位元組順序（txid 習慣以反序顯示），兩兩串接做雙重 SHA-256 得到兩個中間值，再對這兩個值做一次，最後反轉顯示，就是區塊頭裡的 Merkle 根：

```
f3e94742aca4b5ef85488dc37c06c3282295ffec960994b2c0d5ac2a25a95766
```

證明其中一筆交易被收錄，只需要 2 個兄弟雜湊。

## 常見誤解

「Merkle 根相同，交易清單就一定相同」：因為奇數層會複製最後一個雜湊，在尾端重複幾筆交易的清單可以算出同一個根（CVE-2012-2459）。攻擊者能藉此送出區塊雜湊相同、內容卻無效的區塊，節點若因此把這個區塊雜湊標成無效，之後就會拒收正確的版本。Bitcoin Core 會偵測尾端兩個相同雜湊相併的情況，把它當成被變造的區塊丟棄，不會因此把原本的區塊雜湊標成無效。

## 規格與原始碼

Merkle 根的計算與 CVE-2012-2459 的說明在 [`src/consensus/merkle.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/consensus/merkle.cpp)；區塊可在 [mempool.space](https://mempool.space/block/000000000003ba27aa200b1cecaad478d2b00432346c3f1f3986da1afd33e506) 查看。

## 深入閱讀

- [Merkle 樹與 Merkle 證明](/tech/bitcoin-core/merkle-tree/)
- [SPV 輕節點](/tech/bitcoin-core/spv/)
