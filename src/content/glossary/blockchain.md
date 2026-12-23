---
term: 區塊鏈
termEn: Blockchain
short: 區塊鏈是一串依序相連的區塊，每個區塊頭都記錄前一個區塊的雜湊，任何節點都能從創世區塊起逐一驗證整份帳本。
aliases: [鏈]
category: basic
difficulty: beginner
relatedTerms: [block, mining, node, proof-of-work, hash]
---

比特幣的區塊鏈是一份公開帳本。每個區塊頭都包含前一區塊的雜湊，改動任何舊區塊，它的雜湊就會改變，後面所有區塊的連結都會失效；想讓竄改後的版本被接受，必須重做那個區塊與之後所有區塊的工作量證明，還要追上誠實礦工。

當網路上同時出現兩條分支，節點會跟隨累積工作量最多的那條，而不是單純「最長」的那條。

## 實例

高度 840,000 的區塊雜湊是 `00000000000000000003…da83a5`，高度 840,001 的區塊頭裡就寫著這個值。只要把 840,000 的 nonce 加 1，重算出來的雜湊會變成 `24eb7f90…639acb`：開頭的零不見了，不再符合難度要求，840,001 指向的前一個區塊也不存在了。改動區塊裡的任何一筆交易，Merkle 根會跟著變，結果相同。

## 常見誤解

「區塊鏈絕對不可竄改」：更準確的說法是竄改的成本隨確認數快速升高。剛進區塊的交易仍可能因重組被移出，這也是大額交易要多等幾個確認的原因。另外，區塊鏈只是比特幣的一個元件，許多標榜「區塊鏈」的系統並沒有工作量證明或開放驗證。

## 規格與原始碼

結構與工作量證明見 [比特幣白皮書](https://bitcoin.org/bitcoin.pdf) 第 3 至 5 節。每個節點記錄的累積工作量是 [`src/chain.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/chain.h) 的 `nChainWork`。

## 深入閱讀

- [區塊鏈結構](/learn/intermediate/blockchain/)
- [比特幣如何運作](/learn/basics/how-bitcoin-works/)
- [共識規則](/tech/bitcoin-core/consensus/)
