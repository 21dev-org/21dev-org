---
term: OP_RETURN
termEn: OP_RETURN
short: OP_RETURN 是讓腳本立即失敗的操作碼，常用來在鏈上寫入少量資料；這種輸出可證明永遠無法花費，節點不必把它放進 UTXO 集合。
aliases: [資料輸出, Data Carrier, nulldata, datacarrier]
category: transaction
difficulty: intermediate
relatedTerms: [script, output, utxo, standardness]
---

以 OP_RETURN 開頭的輸出腳本執行時一定失敗，所以這個輸出永遠花不掉，通常金額設為 0。因為確定無法花費，節點不會把它加入 UTXO 集合，資料只留在區塊裡。常見用途包括時間戳證明與各種協定在鏈上留下的標記。

共識規則沒有針對 OP_RETURN 的大小限制，限制來自各節點的中繼政策。Bitcoin Core 30.0 之前，預設只轉發每筆交易一個、最多 83 位元組的 OP_RETURN 輸出；30.0 起 `-datacarriersize` 預設提高到 100,000，並允許多個 OP_RETURN 輸出，限制改為套用在它們的總大小上。設定 `-datacarriersize=83` 可回到過去的限制。

## 深入閱讀

- [OP_RETURN 資料輸出](/tech/bitcoin-core/op-return/)
- [交易標準性](/tech/bitcoin-core/standardness/)
