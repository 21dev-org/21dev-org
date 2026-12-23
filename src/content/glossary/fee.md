---
term: 手續費
termEn: Transaction Fee
short: 手續費是交易輸入總額減去輸出總額的差額，由打包該交易的礦工收取，競爭看的是每虛擬位元組付多少聰（sat/vB）。
aliases: [礦工費, Fee]
category: transaction
difficulty: beginner
relatedTerms: [transaction, mining, mempool, rbf, cpfp, fee-rate]
---

比特幣交易沒有「手續費」欄位，差額就是手續費。區塊空間有限，礦工通常優先打包費率高的交易，所以費率（sat/vB）比總額重要：同樣付 2,000 聰，140 vB 的交易約 14 sat/vB，280 vB 的只有約 7 sat/vB。交易大小主要取決於輸入和輸出的數量與類型，與轉帳金額無關。

Bitcoin Core 29.1 起預設最低轉發費率是 0.1 sat/vB（之前為 1 sat/vB）。即時的費率行情請看 [mempool.space](https://mempool.space/)，費用付低了可以用 RBF 或 CPFP 加速。

## 實例

因為手續費是輸入減輸出，組交易時漏掉找零或把找零金額算錯，差額就全歸礦工。2023 年 9 月，高度 807,057 的[這筆交易](https://mempool.space/tx/d5392d474b4c436e1c9d1f4ff4be5f5f9bb0eb2e26b61d2781751474b7e870fd) 輸入 1,989,514,072 sat，回到原地址的輸出只有 6,595,313 sat，全部輸出合計 7,405,440 sat，手續費是 1,982,108,632 sat，約 19.8 BTC。交易只有約 242 vB，等於每 vB 付了 818 萬 sat。協定不會阻止這種交易，只能靠錢包在簽署前提醒。

## 常見誤解

「轉越多錢手續費越高」：手續費只和交易的虛擬大小與當下的區塊空間需求有關。把很多小額 UTXO 一起花才會讓交易變大、手續費變高。

## 規格與原始碼

輸入減輸出的計算在 [`src/consensus/tx_verify.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/tx_verify.cpp) 的 `CheckTxInputs`；最低轉發費率 `DEFAULT_MIN_RELAY_TX_FEE` 在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h)，單位是每 1,000 vB 100 sat。

## 深入閱讀

- [手續費估算](/learn/intermediate/fee-estimation/)
- [Bitcoin Core 的手續費](/tech/bitcoin-core/fees/)
- [vbyte 是什麼](/tech/bitcoin-core/vbytes/)
