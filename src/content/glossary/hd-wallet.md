---
term: HD 錢包
termEn: Hierarchical Deterministic Wallet
short: HD 錢包是依 BIP 32 從單一種子確定地推導出整棵金鑰樹的錢包，同一顆種子沿同一條衍生路徑永遠推出同樣的金鑰，因此備份一次種子（與所用路徑）就能還原全部資金。
aliases: [階層確定性錢包, 分層確定性錢包, BIP-32]
category: wallet
difficulty: intermediate
relatedTerms: [seed-phrase, xpub, private-key, wallet, descriptor, derivation-path]
---

早期的錢包每把私鑰都是獨立隨機產生，每新增地址就得重新備份。HD 錢包從一顆種子算出主金鑰，再沿著推導路徑一層層產生子金鑰，例如 BIP 84 的 m/84'/0'/0'/0/0 是原生 SegWit 錢包的第一個收款地址。

推導分兩種：硬化推導（路徑中帶 ' 的層級）需要私鑰才能往下算；一般推導只用擴展公鑰（xpub）就能算出子公鑰，所以只讀錢包可以產生收款地址，卻沒有能力花錢。

## 實例

BIP 32 測試向量 1：種子 `000102030405060708090a0b0c0d0e0f` 推出的主擴展公鑰是

```
xpub661MyMwAqRbcFtXgS5sYJABqqG9YLmC4Q1Rdap9gSE8NqtwybGhePY2gZ29ESFjqJoCu1Rupje8YtGqsefD265TMg7usUDFdp6W1EGMcet8
```

任何 BIP 32 實作從同一個種子都必須得到這個值。

## 為什麼重要

只要備份一次種子，之後產生的每一把金鑰都能重算出來；也能把 xpub 交給收款伺服器產生新地址，而伺服器碰不到私鑰。

## 常見誤解

「同一組助記詞換到任何錢包都會看到一樣的餘額」：不同錢包可能預設不同的路徑與地址類型，還原後若餘額是零，先確認路徑與腳本類型是否一致，必要時改用輸出描述符指明。

## 規格與原始碼

[BIP 32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)（含測試向量）；Bitcoin Core 的擴展金鑰在 [`src/key.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/key.h) 與 [`src/pubkey.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/pubkey.h)。

## 深入閱讀

- [HD 錢包入門](/learn/intermediate/hd-wallets/)
- [BIP 32 導讀](/bips/bip-0032/)
- [HD 錢包技術細節](/tech/bitcoin-core/hd-wallets/)
