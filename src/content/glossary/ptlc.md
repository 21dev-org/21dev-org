---
term: PTLC
termEn: Point Time-Locked Contract
short: PTLC 是用橢圓曲線點與適配器簽章取代 HTLC 雜湊鎖的條件付款合約，每一跳使用不同的鎖，整條路徑不再共用同一個付款雜湊。
aliases: [PTLCs, 點時間鎖定合約]
category: lightning
difficulty: advanced
relatedTerms: [htlc, preimage, schnorr, musig2, onion-routing]
---

HTLC 讓整條路徑上的每一跳都用同一個付款雜湊鎖住，兩個串通的節點只要比對雜湊，就知道自己轉的是同一筆付款。PTLC 改以一個曲線點作為鎖，解鎖的秘密是對應的純量，透過適配器簽章在完成簽章時揭露；每一跳的點都經過不同的調整，旁人無法把它們連起來。

ECDSA 也做得出適配器簽章，但 Schnorr 的線性讓做法更簡單，搭配 MuSig2 時鏈上只留下一個普通簽章，所以閃電網路的 PTLC 設計多以 Taproot 通道為前提。它目前尚未進入 BOLT 規格。

## 實例

用小數字示範兩跳的鎖。收款方的秘密是 z = 1000，付款方另外選兩個調整值 20 與 3，並把每個節點需要的調整值私下告訴它：

```text
z·G           034a5169f673aa632f538aaa128b6348536db2b637fd89073d49b6a23879cdb3ad
第一跳 1020·G  027e4a13767e3e0c5f56a5ddb9d3611bdfd1e9e92bd9fd338038bf1cd903ba7980
第二跳 1023·G  03c7a363246aeb7c8c991b2aa710abdf5cfff2991230b3a69fbe2dd4817c7c3e0a
```

收款方領款時揭露 1023，中間的節點減去 3 得到 1020，向上一跳領款；付款方再減去 20 得到 z，成為付款證明。兩跳的點看起來毫無關聯，而 HTLC 在這裡會是同一個雜湊。實際使用的是 256 位元的隨機數，不能用這麼小的值。

## 規格與原始碼

[Multi-Hop Locks](https://github.com/BlockstreamResearch/scriptless-scripts/blob/master/md/multi-hop-locks.md)（逐跳調整的構造）、[ECDSA 適配器簽章](https://github.com/discreetlogcontracts/dlcspecs/blob/master/ECDSA-adaptor.md)、[BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)。

## 深入閱讀

- [PTLCs 點時間鎖定合約](/tech/lightning/ptlcs/)
