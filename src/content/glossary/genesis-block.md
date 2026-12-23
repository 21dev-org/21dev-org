---
term: 創世區塊
termEn: Genesis Block
short: 創世區塊是比特幣高度 0 的第一個區塊，於 2009 年 1 月 3 日產生並直接寫死在節點程式碼中，它的 50 BTC 永遠無法花費。
aliases: [區塊 0, Block 0]
category: protocol
difficulty: beginner
relatedTerms: [blockchain, block, coinbase, bitcoin]
---

創世區塊是整條鏈中唯一沒有前一個區塊的區塊，前一區塊雜湊欄位全為 0。節點不從網路下載它，而是從原始碼取得，雜湊值為 000000000019d6…8ce26f。

它的 coinbase 嵌入了當天《泰晤士報》頭版標題「Chancellor on brink of second bailout for banks」，證明這個區塊不可能早於那天產生，也被普遍解讀為對銀行紓困的評論。

這筆 50 BTC 的 coinbase 輸出從未加入 UTXO 集合，因此誰也花不掉。之後許多人把少量比特幣送到創世區塊的地址作為紀念；那些是一般的輸出，只是從來沒有人動過。

## 實例

[創世區塊](https://mempool.space/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f) 的時間戳是 2009-01-03 18:15:05 UTC，nonce 是 2,083,236,893。它的雜湊開頭有 43 個 0 位元，而當時的難度只要求 32 個。下一個區塊（高度 1）的時間戳是 2009-01-09 02:54:25 UTC，隔了五天多，它的區塊頭裡記著創世區塊的雜湊，整條鏈由此接起。

## 常見誤解

「中本聰哪天可能動用創世區塊的 50 BTC」：不行，這和有沒有私鑰無關。節點處理創世區塊時直接跳過它的交易，這筆輸出不在 UTXO 集合裡，任何花費它的交易都會因為輸入不存在而無效。

## 規格與原始碼

創世區塊由 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp) 的 `CreateGenesisBlock` 建立，跳過 coinbase 的特例在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `ConnectBlock`。

## 深入閱讀

- [創世區塊逐位元組拆解](/tech/bitcoin-core/genesis-block/)
- [比特幣大事記](/timeline/)
