---
term: 通道拼接
termEn: Splicing
short: 通道拼接是在不關閉閃電通道的情況下，用一筆鏈上交易把資金加入或移出通道，舊的注資輸出被花掉、換成新容量的注資輸出。
aliases: [Splicing, Splice-in, Splice-out, 拼接]
category: lightning
difficulty: advanced
relatedTerms: [channel, channel-capacity, inbound-liquidity, commitment-tx]
---

沒有拼接時，想增加或減少通道容量，只能先關閉通道再開一條新的，期間無法使用，也要付兩次鏈上手續費。拼接交易把舊的注資輸出當作輸入，可以再加入錢包裡的其他 UTXO（splice-in），或額外付款到某個鏈上地址（splice-out），產生一個新的注資輸出。

拼接交易確認之前，雙方同時為新舊兩個注資輸出維護承諾交易，通道照常收付；確認之後才切換到新的容量。拼接已併入 BOLT 2，錢包可以藉此讓使用者只看到一個餘額，鏈上與閃電資金在背後互相移轉。

## 深入閱讀

- [通道拼接（Splicing）](/tech/lightning/splicing/)
