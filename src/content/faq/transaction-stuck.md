---
question: '我的比特幣交易卡住了怎麼辦？'
short: '通常是費率太低。發送方可以用 RBF 改發一筆費率更高的版本，收款方可以用 CPFP 讓子交易幫忙付；若都不做，交易在節點的記憶池裡最多約兩週後被移除，幣會回到原本的狀態。'
category: transaction
order: 3
tags: [交易, 手續費, RBF, CPFP]
---

交易遲遲沒有確認，幾乎都是因為**費率低於目前區塊的競爭水準**。錢不會不見：在被確認之前，幣仍在原本的地址上。你有三個選擇。

**1. RBF：發送方換一筆費率更高的交易**

用同樣的輸入重新簽一筆付更多手續費的交易，取代原本那筆。Bitcoin Core 28.0 起節點預設接受任何未確認交易的替換，29.0 起成為固定行為，不再需要交易事先帶 BIP-125 訊號；但你的錢包要支援「加速」或「提高手續費」功能。新交易的總手續費必須高於舊的。

**2. CPFP：收款方（或有找零的發送方）讓子交易幫忙付**

拿這筆未確認交易的某個輸出，再發一筆高費率的子交易。礦工若要拿到子交易的手續費，必須連父交易一起打包，所以會看兩筆合起來的費率。例如父交易 200 vB 付 1,000 sat、子交易 100 vB 付 4,000 sat，整包費率約 16.7 sat/vB。

**3. 等**

網路空閒時，低費率交易常會自己被確認。若一直沒被確認，Bitcoin Core 預設在交易進入記憶池 336 小時（兩週）後移除它。但別的節點或你的錢包可能再次廣播，所以「過期」不保證交易永遠不會被確認；要確定作廢，最穩的方式是用 RBF 把輸入花到自己的地址。

**預防**

發送前到 mempool.space 看目前的費率，急的交易給高一點；用支援 RBF 與 coin control 的錢包。

延伸閱讀：[RBF 與 CPFP](/learn/intermediate/rbf-cpfp/)、[Full-RBF](/tech/bitcoin-core/full-rbf/)、[CPFP](/tech/bitcoin-core/cpfp/)、[bumpfee](/tech/bitcoin-core/bumpfee/)、[記憶池驅逐](/tech/bitcoin-core/mempool-eviction/)。

原始資料：[Bitcoin Core 28.0 版本說明（full RBF 預設開啟）](https://bitcoincore.org/en/releases/28.0/)、[Bitcoin Core 29.0 版本說明（移除 -mempoolfullrbf 選項）](https://bitcoincore.org/en/releases/29.0/)、[DEFAULT_MEMPOOL_EXPIRY_HOURS = 336（mempool_options.h）](https://github.com/bitcoin/bitcoin/blob/master/src/kernel/mempool_options.h)、[mempool.space](https://mempool.space/)。
