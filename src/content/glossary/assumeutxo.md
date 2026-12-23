---
term: AssumeUTXO
termEn: AssumeUTXO
short: AssumeUTXO 是 Bitcoin Core 的同步方式，先載入一份 UTXO 快照讓節點很快就能使用，同時在背景從創世區塊重新驗證，確認快照正確。
aliases: [UTXO 快照, loadtxoutset]
category: development
difficulty: advanced
relatedTerms: [utxo, ibd, assumevalid, node]
---

快照以 `dumptxoutset` 匯出，以 `loadtxoutset` 載入。每個可接受的快照高度與其 UTXO 集合雜湊都寫在 Bitcoin Core 的原始碼裡，載入的檔案雜湊不符就會被拒絕；28.0 版加入了主網高度 840,000 的參數。載入後節點從快照高度往後同步，很快就能查詢餘額、發送交易。

同時，節點另開一份鏈狀態，從創世區塊開始完整驗證到快照高度，並比對自己算出的 UTXO 集合與快照是否一致。所以 AssumeUTXO 只是把完整驗證延後到背景，而不是省略；背景驗證完成前，節點是暫時信任寫在原始碼裡的那個雜湊。

## 實例

Bitcoin Core 32.1 內建五個主網快照高度：840,000、880,000、910,000、935,000 與 965,000。高度 965,000 的項目寫著到那時為止共有 1,429,611,231 筆交易，以及快照必須符合的 UTXO 集合雜湊。用這個快照啟動的節點先往後同步到鏈頂，再在背景把這 14 億多筆交易驗證完。

## 常見誤解

「從網路下載快照就得信任提供檔案的人」：檔案從哪裡來不重要，雜湊不符就無法載入。真正暫時信任的是原始碼裡的雜湊，它和其他程式碼一樣公開審查，也能由任何已完整驗證的節點重算。若背景驗證算出的結果不同，節點會停止並捨棄快照的狀態。

## 規格與原始碼

快照參數是 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp) 的 `m_assumeutxo_data`，載入時的檢查在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `ActivateSnapshot`。

## 深入閱讀

- [AssumeUTXO：從 UTXO 快照快速同步](/tech/bitcoin-core/assumeutxo/)
- [UTXO 集合](/tech/bitcoin-core/utxo-set/)
