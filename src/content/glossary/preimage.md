---
term: 原像
termEn: Payment Preimage
short: 原像是一段 32 位元組的秘密值，它的 SHA-256 雜湊就是閃電發票上的付款雜湊；收款方公開原像才能收款，原像因此成為付款完成的證明。
aliases: [Preimage, 付款原像]
category: lightning
difficulty: intermediate
relatedTerms: [htlc, invoice, ptlc, hash, keysend]
---

收款方產生原像、把它的雜湊寫進發票。付款沿路徑以 HTLC 鎖住：每一跳都承諾「出示雜湊的原像就能取款」。收款方向最後一跳出示原像收款，原像再一跳一跳往回傳，每個轉送節點都用它向上一跳收回自己墊付的金額，付款方最後也拿到原像。

雜湊函數無法反推，原像只能由收款方先揭露，所以付款方拿到原像，再配合收款方簽過的發票，就能證明這張發票已經付清。缺點是整條路徑使用同一個雜湊，串通的節點能藉此關聯同一筆付款，PTLC 就是為了改善這一點。

## 實例

BOLT 3 測試向量裡的一個 HTLC，原像是 32 個值為 0 的位元組。發票放的是它的 SHA-256，鏈上腳本則再做一次 RIPEMD-160：

```text
原像          0000000000000000000000000000000000000000000000000000000000000000
payment_hash  66687aadf862bd776c8fc18b8e9f8e20089714856ee233b3902a591d0d5f2925
RIPEMD160     b8bcb07f6344b42ab04250c86a6e8b75d3fdbbc6
```

最後一行就是該測試向量 HTLC 腳本裡 `OP_HASH160` 要比對的值。把 64 個 0 當成十六進位（不是文字）貼進[雜湊計算機](/tools/hash-calculator/)，可以自己算出第二行。

## 常見誤解

「有原像就能證明是我付的」：原像只證明發票已付清，不證明付款的人是誰。它一旦揭露，轉送節點和任何看到它的人都能出示同一個值。BOLT 12 因此另外定義付款方證明，由付款方用發票請求裡的金鑰簽署。

## 規格與原始碼

[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（HTLC 腳本與測試向量）、[BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)（發票的 `p` 欄位）、[BOLT 12](https://github.com/lightning/bolts/blob/master/12-offer-encoding.md)（付款方證明）。

## 深入閱讀

- [Payment Hash 支付雜湊](/tech/lightning/payment-hash/)
- [HTLC 入門](/learn/lightning/htlc/)
