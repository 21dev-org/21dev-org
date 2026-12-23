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

Bitcoin Core 的對策包括：位址管理器依網段分散儲存節點位址，避免同一來源的大量位址擠掉其他位址；除了 8 條完整轉發的對外連線，再開 2 條只轉發區塊的連線，並在重啟後優先重新連上；可選用 asmap 依自治系統分散連線。持續與多個獨立節點保持連線是最基本的防護。

## 實例

位址管理器有兩張表：new 有 1,024 個桶，tried 有 256 個桶，每桶 64 格。同一個來源網段送來的位址，在 new 裡最多落在 64 個桶，也就是 65,536 格中的 4,096 格（6.25%）；同一網段的節點在 tried 裡最多佔 8 個桶，16,384 格中的 512 格（3.1%）。攻擊者只有一個網段時，灌再多位址也填不滿整張表，必須掌握許多不同的網段。

## 規格與原始碼

桶數的上限在 [`src/addrman.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/addrman.h) 與 [`src/addrman_impl.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/addrman_impl.h)，對外連線數在 [`src/net.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/net.h)；重啟後優先連回的兩個節點存在 `anchors.dat`（[`src/net.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/net.cpp)）。31.0 起發行檔內嵌 asmap 資料，但要加上 `-asmap` 才會啟用。

## 深入閱讀

- [日蝕攻擊](/tech/bitcoin-core/eclipse-attack/)
- [位址管理器](/tech/bitcoin-core/addrman/)
- [只轉發區塊的連線](/tech/bitcoin-core/block-relay-only/)
