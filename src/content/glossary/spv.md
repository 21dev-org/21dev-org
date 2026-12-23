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

## 實例

證明交易 [`9385f07d…bca5`](https://mempool.space/tx/9385f07d1faa69625db105fd04ebec0718f51c78453c61e0f95a71939063bca5) 在區塊 840,000 裡。這個區塊有 3,050 筆交易，2,325,617 位元組，該交易是第 6 筆：

```text
區塊頭        80 位元組
Merkle 路徑   12 個雜湊 × 32 = 384 位元組
合計          464 位元組，約為整個區塊的五千分之一
```

客戶端從 txid 出發，依序與這 12 個雜湊配對計算，結果等於區塊頭裡的 Merkle 根，就能確定交易在這個區塊裡。交易數加倍，路徑只多一個雜湊。

## 常見誤解

「手機錢包都是 SPV」：許多手機錢包其實是向錢包公司的伺服器查詢餘額，連區塊頭都不驗證，信任程度比 SPV 更高。

## 規格與原始碼

[比特幣白皮書](https://bitcoin.org/bitcoin.pdf)第 8 節、[`src/merkleblock.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/merkleblock.h)（`CPartialMerkleTree`）、[`src/rpc/txoutproof.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/rpc/txoutproof.cpp)（`gettxoutproof` 與 `verifytxoutproof`）、[BIP 37](https://github.com/bitcoin/bips/blob/master/bip-0037.mediawiki)、[BIP 157](https://github.com/bitcoin/bips/blob/master/bip-0157.mediawiki)、[BIP 158](https://github.com/bitcoin/bips/blob/master/bip-0158.mediawiki)。

## 深入閱讀

- [SPV 輕節點](/tech/bitcoin-core/spv/)
- [緊湊區塊過濾器](/tech/bitcoin-core/compact-block-filters/)
- [BIP 157 導讀](/bips/bip-0157/)
