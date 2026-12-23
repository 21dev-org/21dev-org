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

雜湊函數無法反推，所以付款方手上的原像只可能來自收款方，配合收款方簽過的發票，就能證明款項已經送達。缺點是整條路徑使用同一個雜湊，串通的節點能藉此關聯同一筆付款，PTLC 就是為了改善這一點。

## 深入閱讀

- [Payment Hash 支付雜湊](/tech/lightning/payment-hash/)
- [HTLC 入門](/learn/lightning/htlc/)
