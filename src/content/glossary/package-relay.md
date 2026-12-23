---
term: 交易包中繼
termEn: Package Relay
short: 交易包中繼是讓節點把父子交易當成一組評估的機制，費率不足的父交易可以靠子交易的手續費一起進入記憶池，讓 CPFP 在擁擠時仍然有效。
aliases: [Package Relay, 套件中繼, 1p1c, submitpackage]
category: transaction
difficulty: advanced
relatedTerms: [cpfp, mempool, truc, anchor-output, fee-rate]
---

過去節點逐筆評估交易：父交易費率低於記憶池的最低門檻就直接被拒絕，子交易付再多手續費也沒用，因為它的父交易根本不在記憶池裡。這對閃電網路特別麻煩，承諾交易在通道更新時就已簽好，費率無法事後修改，只能靠子交易追加。

Bitcoin Core 28.0 起，父交易因費率太低被拒絕後，節點會在收到它的子交易時把兩者當成一組重新評估，達成有限度的交易包中繼，處理的是一個父交易配一個子交易的組合（1p1c），30.0 又改進了這項處理。本機也可以用 `submitpackage` RPC 直接提交整組交易。

## 實例

`submitpackage` 一次最多 25 筆交易、總重量 404,000，父交易必須排在子交易前面，彼此也不能花同一個輸入。P2P 上的 1p1c 中繼比這窄得多：28.0 發行說明特別提醒，有多個未確認父交易的子交易不在支援範圍內，在對手刻意干擾時也還不可靠。

## 規格與原始碼

`MAX_PACKAGE_COUNT` 與 `MAX_PACKAGE_WEIGHT` 在 [`src/policy/packages.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/policy/packages.h)；行為說明見 [28.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-28.0.md)；完整的 P2P 交易包中繼提案是 [BIP 331](https://github.com/bitcoin/bips/blob/master/bip-0331.mediawiki)。

## 深入閱讀

- [交易包中繼](/tech/bitcoin-core/package-relay/)
- [CPFP](/tech/bitcoin-core/cpfp/)
