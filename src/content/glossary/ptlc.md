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

PTLC 需要 Schnorr 簽章，多半搭配 MuSig2，也因此要等 Taproot 通道普及後才實際可行。它目前尚未進入 BOLT 規格。

## 深入閱讀

- [PTLCs 點時間鎖定合約](/tech/lightning/ptlcs/)
