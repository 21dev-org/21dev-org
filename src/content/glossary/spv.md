---
term: SPV
termEn: Simplified Payment Verification
short: SPV 是白皮書第 8 節提出的輕量驗證法，只下載每個 80 位元組的區塊頭，再用 Merkle 證明確認交易被收錄，不驗證每一筆交易。
aliases: [簡化支付驗證, 輕節點]
category: protocol
difficulty: intermediate
relatedTerms: [node, merkle-tree, block, proof-of-work, compact-block-filters]
---

SPV 客戶端下載所有區塊頭，並檢查它們的工作量證明，找出累積工作量最多的鏈；截至 2026 年 12 月，全部區塊頭加起來不到 100 MB。要確認某筆交易，只需向節點要一份 Merkle 證明，證明它在某個區塊裡。

代價是信任假設：SPV 假設多數算力只會產生合法區塊，自己並不檢查交易規則。另一個問題是隱私，客戶端得告訴節點自己關心哪些地址。早期的 BIP 37 布隆過濾器在這方面表現很差，較新的 BIP 157/158 改由節點提供區塊過濾器，客戶端在本機比對，不必暴露地址。

## 常見誤解

「手機錢包都是 SPV」：許多手機錢包其實是向錢包公司的伺服器查詢餘額，連區塊頭都不驗證，信任程度比 SPV 更高。

## 深入閱讀

- [SPV 輕節點](/tech/bitcoin-core/spv/)
- [緊湊區塊過濾器](/tech/bitcoin-core/compact-block-filters/)
- [BIP 157 導讀](/bips/bip-0157/)
