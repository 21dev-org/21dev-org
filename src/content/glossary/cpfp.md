---
term: CPFP
termEn: Child Pays for Parent
short: 交易加速技術，透過花費未確認交易的輸出並支付高手續費，讓礦工同時打包父子兩筆交易。收款方可用此加速。
aliases: [子付父]
category: transaction
difficulty: intermediate
relatedTerms: [transaction, fee, rbf]
seeAlso: [/learn/intermediate/rbf-cpfp, /tech/bitcoin-core/cpfp]
---

CPFP（Child Pays for Parent）是一種交易加速技術，透過花費未確認交易的輸出並支付足夠高的手續費，讓礦工同時打包父子兩筆交易。

## 運作原理

```
父交易（低手續費）→ 卡在 mempool
子交易（高手續費）→ 花費父交易輸出

礦工為了賺取子交易手續費，
必須先打包父交易。
```

## 使用場景

- 收款方加速確認（RBF 只能由發送方使用）
- 父交易無法 RBF 時
- 批量交易中某筆需要加速

## 費率計算

有效費率 = (父手續費 + 子手續費) / (父大小 + 子大小)

## 限制

- 需要消耗 UTXO 和區塊空間
- 未確認交易鏈有上限：31.0 起整個 cluster 最多 64 筆、101 kvB（之前是祖先、後代各 25 筆），見[祖先與後代限制](/tech/bitcoin-core/ancestor-limits/)
- 比 RBF 成本更高

## Package Relay

Bitcoin Core 28.0 起支援「一父一子」（1p1c）的交易包中繼：父交易費率低於節點最低門檻時，只要和子交易一起送，就能靠子交易的手續費進入記憶池。
