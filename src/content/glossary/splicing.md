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

## 實例

從通道拿一部分資金到鏈上，比較兩種做法的交易大小（以 BOLT 3 的權重計算，鏈上輸出都是 P2WPKH）：

| 做法               | 交易               | 大小   |
| ------------------ | ------------------ | ------ |
| 關閉通道再重開     | 合作關閉           | 169 vB |
|                    | 重新注資（含找零） | 153 vB |
|                    | 合計               | 322 vB |
| 拼接（splice-out） | 一筆               | 181 vB |

拼接少用約 44% 的區塊空間，也只要等一筆交易確認。加入一個 P2WPKH 輸入並留找零的 splice-in 約 250 vB。

## 常見誤解

「拼接時通道要停用到交易確認」：只有協商與簽署拼接交易的期間需要暫停更新。簽好之後，通道就恢復收付，這段期間的付款必須在新舊注資交易下都有效；等到有一筆達到足夠深度，雙方互送 `splice_locked`，才放棄其餘的版本。拼接交易太久沒確認時，也可以用 RBF 提高手續費。

## 規格與原始碼

[BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)（`splice_init`、`splice_ack`、`splice_locked` 與流程）、[拼接測試案例](https://github.com/lightning/bolts/blob/master/bolt02/splicing-test.md)、[BOLT 9](https://github.com/lightning/bolts/blob/master/09-features.md)（功能位元 62/63 `option_splice`）。

## 深入閱讀

- [通道拼接（Splicing）](/tech/lightning/splicing/)
