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

也有人想把限制搬進共識層：BIP 110 提議用為期一年的軟分叉，把 OP_RETURN 輸出限制在 83 位元組。這份 BIP 已在 2026 年 8 月 9 日標為 Closed，註明的原因是鏈分裂後挖礦停滯。

## 實例

高度 840,000 的 [coinbase 交易](https://mempool.space/tx/a0db149ace545beabbd87a8d6b20ffd6aa3b5a50e58add49a3d435f898c272cf)裡有兩個金額為 0 的 OP_RETURN 輸出：

- `6a2952534b424c4f434b3a52e15efa…`：`6a` 是 OP_RETURN，`29` 表示推入 41 位元組；開頭 9 個位元組是文字 `RSKBLOCK:`，後面 32 位元組供側鏈 Rootstock 合併挖礦使用。
- `6a24aa21a9ed88601d3d…`：SegWit 規定的見證承諾，標記 `aa21a9ed` 之後接 32 位元組的雜湊。

過去的 83 位元組上限正好放得下 80 位元組的資料：OP_RETURN、OP_PUSHDATA1、長度各佔 1 位元組。這樣一個輸出連同 8 位元組的金額與 1 位元組的腳本長度，共 92 位元組。

## 常見誤解

「30.0 之前，超過 83 位元組的 OP_RETURN 是無效交易」：那只是預設的轉發政策，礦工直接收進區塊的話，所有節點都會接受。30.0 放寬的也是政策；標準交易的上限是 400,000 WU，換算成 100,000 vB，所以新的預設值幾乎碰不到，但每個位元組照樣要付手續費。

## 規格與原始碼

預設上限是 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h) 的 `MAX_OP_RETURN_RELAY`，變更說明見 [30.0 發布說明](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/release-notes/release-notes-30.0.md)；不進 UTXO 集合的判斷是 [`src/script/script.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/script.h) 的 `IsUnspendable`。見證承諾見 [BIP 141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)，提議在共識層設限的是 [BIP 110](https://github.com/bitcoin/bips/blob/master/bip-0110.mediawiki)。

## 深入閱讀

- [OP_RETURN 資料輸出](/tech/bitcoin-core/op-return/)
- [交易標準性](/tech/bitcoin-core/standardness/)
