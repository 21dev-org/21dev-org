---
question: '1 BTC 等於多少聰？可以只買 0.001 顆嗎？'
short: '1 BTC = 100,000,000 聰（sat），所以可以買任意小的金額，不必買一整顆；鏈上最小單位是 1 聰，閃電網路內部用到千分之一聰。'
category: getting-started
order: 7
tags: [聰, 單位, 入門]
---

1 BTC 等於 **1 億聰**（100,000,000 sat），1 聰 = 0.00000001 BTC。比特幣可以分割到小數點後 8 位，所以不需要買「一整顆」，買 0.001 BTC（10 萬聰）或更少都可以。

**為什麼是 8 位小數**

比特幣的程式內部根本不存「BTC」，所有金額都是以聰為單位的整數。交易輸出裡記的是 64 位元整數，介面上顯示 BTC 只是把它除以一億。名稱「聰」取自中本聰。

**常見的寫法**

- 1 BTC = 100,000,000 sat
- 0.01 BTC = 1,000,000 sat
- 0.0001 BTC = 10,000 sat
- 手續費費率寫成 sat/vB，也就是每虛擬位元組付幾聰

**閃電網路更細**

閃電網路的通道內部以千分之一聰（millisatoshi，msat）計算，方便處理很小的轉發手續費；但結算回鏈上時仍以整數聰為單位。

**用聰報價的好處**

金額小時，用聰比用 BTC 好讀：「5,000 聰」比「0.00005 BTC」不容易看錯小數點位數。很多閃電錢包預設以聰顯示，轉帳前仍要確認介面顯示的是 BTC 還是 sat，避免多打或少打一個零。

**太小的金額有實際下限**

鏈上的輸出若比花掉它所需的手續費還小，會被節點視為「粉塵」而不轉送，實際上也不划算。所以極小額付款通常走閃電網路，而不是鏈上。

延伸閱讀：[聰](/glossary/satoshi/)、[粉塵](/tech/bitcoin-core/dust/)、[虛擬位元組](/tech/bitcoin-core/vbytes/)、[單位換算工具](/tools/unit-converter/)。

原始資料：[Bitcoin Core amount.h（COIN = 100,000,000 聰）](https://github.com/bitcoin/bitcoin/blob/master/src/consensus/amount.h)、[BOLT 2（以 msat 計的通道金額）](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)。
