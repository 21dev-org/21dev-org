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

## 實例

BOLT 3 的 offered HTLC 輸出是 P2WSH，腳本先用 `OP_SIZE 32 OP_EQUAL` 檢查出示的值是否剛好 32 位元組，是的話走收款方分支 `OP_HASH160 <RIPEMD160(payment_hash)> OP_EQUALVERIFY`，而 payment_hash 是原像的 SHA-256，所以 HASH160(原像) 就等於 RIPEMD160(payment_hash)。

幾個規格裡的數字：BOLT 2 建議轉發用的 `cltv_expiry_delta` 不確定時至少設 34 個區塊；BOLT 11 發票未指定時，最後一跳的 `min_final_cltv_expiry_delta` 預設 18；每一方最多接受 483 個未結清的 HTLC，即使雙方都送滿，`commitment_signed` 訊息仍在大小上限內，一筆懲罰交易也能花掉整個承諾交易。

## 常見誤解

「HTLC 會上鏈」：正常情況下 HTLC 只存在於通道的承諾交易裡，不會廣播。只有通道被強制關閉、HTLC 還沒結清時，它才以鏈上輸出的形式出現並依腳本結算。

## 規格與原始碼

[BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)（新增、結清 HTLC 的訊息與 `cltv_expiry_delta` 的選擇）、[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（HTLC 輸出腳本）、[BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)。

## 深入閱讀

- [HTLC 入門](/learn/lightning/htlc/)
- [HTLC 技術細節](/tech/lightning/htlc/)
- [CLTV 到期](/tech/lightning/cltv-expiry/)
