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

常見的花費條件都是 Script：單簽（檢查簽章與公鑰）、多簽（OP_CHECKMULTISIG 或 OP_CHECKSIGADD）、時間鎖（OP_CHECKLOCKTIMEVERIFY、OP_CHECKSEQUENCEVERIFY）、雜湊鎖（閃電網路的 HTLC）。例如 P2PKH 的鎖定腳本是：

```
OP_DUP OP_HASH160 <公鑰雜湊> OP_EQUALVERIFY OP_CHECKSIG
```

Taproot 之後的腳本路徑使用 Tapscript（BIP 342），規則略有不同，並保留了未來升級的空間。

## 實例

上面那段 P2PKH 鎖定腳本在鏈上是 25 位元組：

```
76 a9 14 <20 位元組公鑰雜湊> 88 ac
```

`76` 是 OP_DUP，`a9` 是 OP_HASH160，`14` 表示接著推入 20 位元組，`88` 是 OP_EQUALVERIFY，`ac` 是 OP_CHECKSIG。

共識規則的幾個上限：單次推入的資料最多 520 位元組，一段腳本最多 10,000 位元組、201 個非推入操作碼。Tapscript 取消了 10,000 位元組與 201 個操作碼這兩項上限，520 位元組的推入上限仍然保留。

## 規格與原始碼

操作碼與上限常數在 [`src/script/script.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/script/script.h)，直譯器在 [`src/script/interpreter.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/script/interpreter.cpp)；Tapscript 見 [BIP 342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)。

## 深入閱讀

- [腳本入門](/learn/intermediate/script-basics/)
- [腳本語言進階](/learn/advanced/script-language/)
- [Script 技術細節](/tech/bitcoin-core/script/)
