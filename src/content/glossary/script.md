---
term: Script
termEn: Bitcoin Script
short: Script 是比特幣用來描述花費條件的堆疊式程式語言，輸出放鎖定腳本，輸入提供解鎖資料，兩者執行結果為真才能花費。
aliases: [比特幣腳本]
category: protocol
difficulty: advanced
relatedTerms: [transaction, utxo, signature, taproot, multisig]
---

Script 由一連串操作碼組成，依序在堆疊上推入資料、執行運算。它刻意沒有迴圈，執行時間可預測，每個節點都能快速得到相同結果。執行時先跑輸入提供的解鎖資料，再跑輸出的鎖定腳本，最後堆疊頂端為真且沒有出錯，花費才成立。

常見的花費條件都是 Script：單簽（檢查簽名與公鑰）、多簽（OP_CHECKMULTISIG 或 OP_CHECKSIGADD）、時間鎖（OP_CHECKLOCKTIMEVERIFY、OP_CHECKSEQUENCEVERIFY）、雜湊鎖（閃電網路的 HTLC）。例如 P2PKH 的鎖定腳本是：

```
OP_DUP OP_HASH160 <公鑰雜湊> OP_EQUALVERIFY OP_CHECKSIG
```

Taproot 之後的腳本路徑使用 Tapscript（BIP 342），規則略有不同，並保留了未來升級的空間。

## 深入閱讀

- [腳本入門](/learn/intermediate/script-basics/)
- [腳本語言進階](/learn/advanced/script-language/)
- [Script 技術細節](/tech/bitcoin-core/script/)
