---
term: 交易標準性
termEn: Standardness
short: 標準性是節點決定是否轉發交易、收進記憶池的政策規則，比共識規則更嚴格；非標準交易仍可能有效，只是多數節點預設不轉發。
aliases: [Standardness, 中繼政策, Relay Policy, 記憶池政策, Mempool Policy, 標準交易]
category: protocol
difficulty: advanced
relatedTerms: [consensus, mempool, dust, op-return, node]
---

共識規則決定區塊是否有效，所有節點必須一致；中繼政策則是各節點自行決定要轉發什麼，可以設定，不同版本也可能不同。Bitcoin Core 的例子包括：單筆交易權重不超過 400,000、輸出不能低於粉塵門檻、OP_RETURN 資料的大小，以及最低轉發費率。礦工若直接收到非標準但有效的交易，仍可以把它放進區塊。

政策有兩個主要目的。一是防止阻斷服務：限制驗證成本高或占空間的交易在網路上流通。二是保留升級空間：花費未知見證版本或使用保留操作碼的交易被設為非標準，日後以軟分叉賦予它們新意義時，就不會讓已經在流通的交易突然失效。

## 深入閱讀

- [交易標準性](/tech/bitcoin-core/standardness/)
- [記憶池政策](/tech/bitcoin-core/mempool-policy/)
- [共識規則](/tech/bitcoin-core/consensus/)
