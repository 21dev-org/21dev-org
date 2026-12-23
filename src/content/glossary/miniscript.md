---
term: Miniscript
termEn: Miniscript
short: Miniscript 是比特幣腳本的結構化子集，把花費條件寫成可組合的運算式，讓工具能自動分析正確性與花費成本，再轉成對應的腳本。
aliases: [結構化腳本]
category: development
difficulty: advanced
relatedTerms: [script, descriptor, timelock, multisig]
---

比特幣腳本很難手寫正確，也很難判斷一段腳本在什麼條件下能被花費。Miniscript 用 `and_v`、`or_d`、`thresh`、`older` 這類片段描述條件，每個片段都有明確的型別規則，組合出的結果可以被機器分析：需要哪些簽章、最大見證大小多少、有沒有不需簽章就能花的漏洞。

它可放在 P2WSH 與 Tapscript 中使用，並嵌入輸出描述符，例如 `wsh(...)` 或 `tr(...)`。Bitcoin Core 的描述符錢包支援 Miniscript，26.0 起也可用於 Taproot 描述符。常見用途是繼承與備援：平時一把金鑰就能花，超過一段時間後，備用金鑰的組合也能花。

## 深入閱讀

- [Miniscript 腳本語言](/learn/advanced/miniscript/)
- [Miniscript：結構化的比特幣腳本](/tech/bitcoin-core/miniscript/)
