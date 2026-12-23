---
term: 軟分叉啟用機制
termEn: Soft Fork Activation
short: 軟分叉啟用機制是決定新共識規則何時生效的流程；BIP 9 讓礦工用區塊版本欄位的位元發出訊號，某個 2016 區塊的週期內發出訊號的區塊達到門檻（主網預設 95%）就進入鎖定，再過一個週期才啟用，逾期未達門檻則部署失敗。
aliases: [BIP-9, Version Bits, 版本位元, Speedy Trial, BIP-8]
category: protocol
difficulty: advanced
relatedTerms: [soft-fork, bip, consensus, taproot, segwit]
---

BIP 9 為每項部署指定一個版本位元與起訖時間，狀態依序為 DEFINED、STARTED、LOCKED_IN、ACTIVE，逾期未達門檻則為 FAILED。狀態只在每 2016 個區塊的週期邊界轉換；主網門檻是一個週期內至少 1916 個區塊（95%）發出訊號。鎖定後再過一個週期，新規則才正式生效，讓還沒升級的節點有時間更新。

SegWit 以 BIP 9 啟用。Taproot 使用的 Speedy Trial 沿用 BIP 9 的訊號方式，門檻降為 90%、訊號期約三個月，並另外設定最低啟用高度。BIP 8 則允許設定逾時後強制鎖定（lockinontimeout），這個選項曾引起爭議，因為節點設定不同可能跟到不同的鏈。

## 深入閱讀

- [軟分叉啟用](/tech/bitcoin-core/softforks/)
- [版本位元](/tech/bitcoin-core/version-bits/)
- [BIP 9 導讀](/bips/bip-0009/)
