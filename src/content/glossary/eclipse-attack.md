---
term: 日蝕攻擊
termEn: Eclipse Attack
short: 日蝕攻擊是讓目標節點的所有連線都接到攻擊者控制的節點，切斷它與真實網路的聯繫，進而餵給它不實的鏈資訊，或延遲它看到區塊與交易。
aliases: [Eclipse Attack]
category: security
difficulty: advanced
relatedTerms: [node, 51-attack, double-spend, spv]
---

節點只透過對等節點認識網路，如果每條連線都被攻擊者占據，攻擊者就能決定它看到什麼：隱瞞新區塊、讓它把算力浪費在過時的鏈上，或配合雙重支付騙過依賴這個節點的商家。閃電網路節點若看不到鏈上的違約交易，也可能錯過懲罰時限。

Bitcoin Core 的對策包括：地址管理器依網段分散儲存地址，避免同一來源的大量地址擠掉其他地址；除了 8 條完整轉發的對外連線，再開 2 條只轉發區塊的連線，並在重啟後優先重新連上；可選用 asmap 依自治系統分散連線。持續與多個獨立節點保持連線是最基本的防護。

## 深入閱讀

- [日蝕攻擊](/tech/bitcoin-core/eclipse-attack/)
- [地址管理器](/tech/bitcoin-core/addrman/)
- [只轉發區塊的連線](/tech/bitcoin-core/block-relay-only/)
