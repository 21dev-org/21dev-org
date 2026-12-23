---
question: '什麼是閃電網路？'
short: '閃電網路是建在比特幣上的第二層付款網路：兩人用一筆鏈上交易把錢鎖進通道，之後付款只是互換簽好的新分配，經由別人的通道轉送，通常幾秒完成、手續費很低。'
category: lightning
order: 1
tags: [閃電網路, Layer 2]
---

閃電網路（Lightning Network）是建在比特幣之上的付款網路，把大部分付款搬到鏈下進行。付款通常幾秒內完成，手續費常只有幾聰，適合日常小額與頻繁付款。

**為什麼需要它**

比特幣鏈上的區塊空間有限：每個區塊約 100 萬 vB，以一筆約 140 vB 的交易估算，一個區塊塞滿約 7,000 筆，平均 10 分鐘一塊，等於每秒十幾筆。所有人的咖啡錢都上鏈，手續費會被推高，也要等確認。

**運作方式**

1. **開通道**：兩人用一筆鏈上交易把資金鎖進 2-of-2 多簽輸出。
2. **付款**：雙方互換一份簽好、隨時可以上鏈的新分配，舊的分配作廢。這一步不上鏈。
3. **轉送**：沒有直接通道的人，付款可以經過別人的通道。HTLC 合約保證中間節點要嘛把錢送到、要嘛退回，不能私吞。
4. **關通道**：把最後的分配以一筆鏈上交易結算。

**代價與限制**

- 收款方要在線；離線時也要有人（自己或瞭望塔）盯著鏈，防止對方廣播舊狀態。
- 能付多少看自己這側的餘額，能收多少看對方那側；大額付款可能找不到容量夠的路徑。
- 開通道、關通道都要付鏈上手續費。
- 通道狀態不能用舊備份還原，要用靜態通道備份。

規格由 BOLT 文件定義，有多個相容的實作，例如 LND、Core Lightning、Eclair 與 LDK。

延伸閱讀：[閃電網路基礎](/learn/lightning/basics/)、[支付通道](/learn/lightning/channels/)、[HTLC](/learn/lightning/htlc/)、[閃電錢包指南](/tech/lightning/lightning-wallets/)、[實作比較](/tech/lightning/implementations/)。

原始資料：[BOLT 規格（GitHub）](https://github.com/lightning/bolts)、[Poon 與 Dryja 閃電網路論文](https://lightning.network/lightning-network-paper.pdf)。
