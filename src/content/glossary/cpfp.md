---
term: CPFP
termEn: Child Pays for Parent
short: CPFP 是花費一筆未確認交易的輸出、讓子交易付高手續費，使礦工為了這筆費用把父子兩筆一起打包的加速方式。
aliases: [子付父]
category: transaction
difficulty: intermediate
relatedTerms: [transaction, fee, rbf, mempool, package-relay, anchor-output]
---

父交易手續費太低卡在記憶池時，任何能花它輸出的人（通常是收款方，或花費找零的付款方）都可以發一筆子交易。礦工要拿到子交易的手續費，就必須先打包父交易，所以看的是兩者合計的費率：（父手續費 + 子手續費）÷（父大小 + 子大小）。

例：父交易 200 vB 付 200 sat（1 sat/vB），想讓整包達到 10 sat/vB，150 vB 的子交易要付 3,500 − 200 = 3,300 sat。

限制：Bitcoin Core 31.0 起，相連的未確認交易組成的 cluster 最多 64 筆、101 kvB（之前是祖先、後代各 25 筆）。28.0 起支援一父一子（1p1c）的交易包中繼，父交易費率低於節點門檻時也能靠子交易一起進池。

## 規格與原始碼

叢集上限 `DEFAULT_CLUSTER_LIMIT{64}` 與 `DEFAULT_CLUSTER_SIZE_LIMIT_KVB{101}` 在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/policy/policy.h)；變更說明見 [31.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)（含移除 CPFP carve-out）與 [28.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-28.0.md)（1p1c 交易包中繼）。

## 深入閱讀

- [RBF 與 CPFP](/learn/intermediate/rbf-cpfp/)
- [CPFP 技術細節](/tech/bitcoin-core/cpfp/)
- [祖先與後代限制](/tech/bitcoin-core/ancestor-limits/)
