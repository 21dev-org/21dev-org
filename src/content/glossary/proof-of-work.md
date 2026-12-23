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

## 實例

區塊 [981,300](https://mempool.space/block/0000000000000000000124c6dfc7b3cb5d2d764202c58174834dc9b3e9249210)（2026-12-23）的區塊頭，`bits` 是 `0x17021709`，展開後就是目標值；雜湊必須小於或等於它：

```text
目標值    0000000000000000000217090000000000000000000000000000000000000000
區塊雜湊  0000000000000000000124c6dfc7b3cb5d2d764202c58174834dc9b3e9249210
```

以這個目標值，平均要計算約 5.78×10²³ 次雜湊才會中一次。中獎的 nonce 是 2,619,496,322；只把其中一個位元改掉，同一個區塊頭的雜湊就變成 `0788cde8…b038a5`，遠大於目標值，也看不出離答案近不近。

## 常見誤解

「只要不到 50% 算力就完全無法攻擊」：50% 是能「確定」追上的門檻；算力較少的攻擊者仍有機率推翻少數幾個確認，只是成功率隨確認數快速下降。這也是大額交易要等更多確認的原因。

確認數的效果可以算出來。依白皮書第 11 節的公式，攻擊者有 10% 算力時，從落後 6 個區塊追上的機率約 0.024%；有 30% 算力時，落後 5 個區塊仍有 17.7%，落後 10 個區塊還有 4.2%。

## 規格與原始碼

[`src/pow.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/pow.cpp)（`CheckProofOfWork` 檢查目標值，`CalculateNextWorkRequired` 調整難度）、[`src/chain.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/chain.h)（`GetBlockProof` 計算每個區塊的工作量）。

## 深入閱讀

- [挖礦技術細節](/tech/bitcoin-core/mining/)
- [51% 攻擊](/tech/bitcoin-core/51-attack/)
- [比特幣白皮書（PDF）](https://bitcoin.org/bitcoin.pdf)
