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

## 實例

「平時金鑰 A 就能花，資金放滿約一年後，備援金鑰 B 也能花」可以寫成：

```text
or_d(pk(A),and_v(v:pkh(B),older(52560)))
```

52,560 = 365 × 144，也就是約一年份的區塊，從這筆資金確認時起算。放進 `wsh(...)` 時，它對應到一段 68 位元組的腳本：

```text
<A> OP_CHECKSIG OP_IFDUP OP_NOTIF
  OP_DUP OP_HASH160 <HASH160(B)> OP_EQUALVERIFY OP_CHECKSIGVERIFY
  <52560> OP_CHECKSEQUENCEVERIFY
OP_ENDIF
```

工具不必執行腳本，就能列出兩條花費路徑：A 的一個簽章；或是等滿 52,560 個區塊後，B 的簽章加上 B 的公鑰。

## 常見誤解

「Miniscript 是新的腳本語言，要軟分叉才能用」：它只是既有腳本的另一種寫法，每個片段都對應到固定的操作碼，鏈上看到的就是普通的 P2WSH 或 Tapscript，不需要改動共識規則。

## 規格與原始碼

片段、型別規則與見證的組法都在 [BIP 379](https://github.com/bitcoin/bips/blob/master/bip-0379.md)，Bitcoin Core 的實作在 [`src/script/miniscript.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/miniscript.h)。

## 深入閱讀

- [Miniscript 腳本語言](/learn/advanced/miniscript/)
- [Miniscript：結構化的比特幣腳本](/tech/bitcoin-core/miniscript/)
