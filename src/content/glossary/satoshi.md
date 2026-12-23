---
term: 聰
termEn: Satoshi
short: 聰是比特幣在鏈上的最小單位，1 BTC 等於 1 億聰，名稱取自比特幣的創造者中本聰，常用於標示小額付款與手續費率。
aliases: [sat, sats]
category: basic
difficulty: beginner
relatedTerms: [bitcoin, fee, lightning-network, satoshi-nakamoto]
---

比特幣的協定內部只用整數聰記帳，「BTC」只是把聰除以一億後方便閱讀的顯示方式。常見換算：

| 單位   | 等於           |
| ------ | -------------- |
| 1 BTC  | 100,000,000 聰 |
| 1 mBTC | 100,000 聰     |
| 1 聰   | 0.00000001 BTC |

手續費率常寫成 sat/vB（每虛擬位元組幾聰）。閃電網路內部還用到千分之一聰（millisatoshi，msat）計算轉發費用，但結算回鏈上時只能是整數聰。

幣價越高，以 BTC 表示的小額金額就有越多個零，許多錢包與商家因此改以聰計價，例如「一杯咖啡 5,000 聰」比「0.00005 BTC」好讀得多。總量約 2,100 萬枚，換算成聰大約是 2,100 兆聰。

## 實例

交易輸出的金額欄位就是一個 8 位元組的整數，以小端序存放，單位是聰。交易 [`9385f07d…bca5`](https://mempool.space/tx/9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5) 的輸出金額在原始資料裡是：

```text
8993000000000000  →  0x9389  =  37,769 聰  =  0.00037769 BTC
```

原始資料裡沒有小數點，也沒有「BTC」這個單位。

## 常見誤解

「一定要買一整顆比特幣」：1 BTC 可以分成一億聰，買賣與轉帳都能只用其中一小部分。鏈上輸出另有實務下限：以 Bitcoin Core 的預設值計算，低於粉塵門檻（P2WPKH 是 294 聰，P2PKH 是 546 聰）的輸出一般不會被轉發。

## 規格與原始碼

[`src/consensus/amount.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/amount.h)（`COIN` 與 `MAX_MONEY`；後者是檢查用的上限，不是實際發行量）、[`src/policy/policy.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.cpp)（`GetDustThreshold`）、[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（msat 換算成鏈上金額時捨去小數）。

## 深入閱讀

- [比特幣是什麼？](/learn/basics/what-is-bitcoin/)
- [單位換算工具](/tools/unit-converter/)
