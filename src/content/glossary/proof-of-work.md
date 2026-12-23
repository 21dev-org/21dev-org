---
term: 工作量證明
termEn: Proof of Work
short: 工作量證明要求礦工找到低於目標值的區塊雜湊，產生需要大量運算、驗證卻只要一次雜湊，讓改寫歷史的成本高到不划算。
aliases: [PoW]
category: protocol
difficulty: intermediate
relatedTerms: [mining, consensus, difficulty, hash, block, hashrate, 51-attack]
---

雜湊的結果無法預測，要找到小於目標值的區塊雜湊只能一直嘗試，平均需要的次數由難度決定；任何人拿到區塊頭，只做一次雜湊就能確認工作確實做了。

這個成本讓比特幣在開放網路中運作：誰能出塊不取決於帳號數量，而取決於投入的算力，憑空製造大量身分也無濟於事。節點跟隨累積工作量最多的鏈，所以想推翻已確認的交易，必須重做那些區塊與之後所有區塊的工作，還要比全網其他礦工更快。

## 常見誤解

「只要不到 50% 算力就完全無法攻擊」：50% 是能「確定」追上的門檻；算力較少的攻擊者仍有機率推翻少數幾個確認，只是成功率隨確認數快速下降。這也是大額交易要等更多確認的原因。

## 深入閱讀

- [挖礦技術細節](/tech/bitcoin-core/mining/)
- [51% 攻擊](/tech/bitcoin-core/51-attack/)
- [比特幣白皮書（PDF）](https://bitcoin.org/bitcoin.pdf)
