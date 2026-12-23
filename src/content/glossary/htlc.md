---
term: HTLC
termEn: Hash Time-Locked Contract
short: HTLC 是附帶雜湊鎖與時間鎖的條件付款，收款方在期限內出示雜湊的原像就能領走資金，逾期則退回付款方，是閃電網路多跳付款的基礎。
aliases: [雜湊時間鎖合約]
category: lightning
difficulty: advanced
relatedTerms: [lightning-network, channel, hash, timelock, invoice, preimage, ptlc, routing]
---

收款方先產生一個秘密值（preimage），把它的雜湊放進發票。付款沿路徑逐跳建立 HTLC：「誰能在區塊高度 X 之前出示這個雜湊的原像，就能拿走這筆錢；過了 X 就退回」。

收款方出示原像領款，前一跳因此得知原像，再向它的上一跳領款，一路回到付款方。每一跳的到期高度都比上一跳早一段（cltv_expiry_delta），確保轉發節點在下游付清後，仍有時間向上游收回。原像同時是付款收據。

## 常見誤解

「HTLC 會上鏈」：正常情況下 HTLC 只存在於通道的承諾交易裡，不會廣播。只有通道被強制關閉、HTLC 還沒結清時，它才以鏈上輸出的形式出現並依腳本結算。

## 深入閱讀

- [HTLC 入門](/learn/lightning/htlc/)
- [HTLC 技術細節](/tech/lightning/htlc/)
- [CLTV 到期](/tech/lightning/cltv-expiry/)
