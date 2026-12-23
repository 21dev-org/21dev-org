---
term: 共識
termEn: Consensus
short: 共識指所有全節點各自執行同一套驗證規則，並在合法分支中跟隨累積工作量最多的鏈，因此不需中央機構也能對帳本一致。
aliases: [共識機制, Consensus Mechanism]
category: protocol
difficulty: intermediate
relatedTerms: [proof-of-work, node, blockchain, soft-fork, fork]
---

共識規則決定什麼是合法的區塊與交易：簽章必須有效、不能花不存在或已花過的幣、區塊重量不超過 4,000,000、補貼不超過當期上限等。每個全節點獨立檢查，不合規則的區塊就算算力再大也會被拒絕。

在多條合法分支之間，節點選擇累積工作量最多的那條，不是區塊數最多的那條。規則可以透過軟分叉收緊；放寬規則則是硬分叉，未升級的節點會分道揚鑣。

## 常見誤解

「記憶池規則也是共識」：最低轉發費率、粉塵門檻、OP_RETURN 大小這類是各節點的政策（policy），只影響交易怎麼轉發；違反政策但符合共識的交易，被礦工放進區塊後所有節點仍會接受。

## 深入閱讀

- [共識規則](/tech/bitcoin-core/consensus/)
- [記憶池政策](/tech/bitcoin-core/mempool-policy/)
- [軟分叉的啟用方式](/tech/bitcoin-core/softforks/)
