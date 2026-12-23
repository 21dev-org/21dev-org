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

## 深入閱讀

- [創世區塊逐位元組拆解](/tech/bitcoin-core/genesis-block/)
- [比特幣大事記](/timeline/)
