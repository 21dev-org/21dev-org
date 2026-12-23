---
term: 擴展公鑰
termEn: Extended Public Key
short: 擴展公鑰（xpub）是 BIP 32 中由公鑰加上鏈碼組成的資料，能推導出一個帳戶底下所有的收款地址，但不能用來簽署或花費。
aliases: [xpub, ypub, zpub]
category: wallet
difficulty: intermediate
relatedTerms: [hd-wallet, public-key, descriptor, multisig, wallet, derivation-path]
---

把 xpub 交給只讀錢包、記帳軟體或商家的收款系統，它們就能不斷產生新地址、追蹤餘額，而私鑰始終留在你的硬體錢包裡。多簽錢包也需要每位參與者的 xpub 才能組出共同的地址。

前綴 xpub、ypub、zpub 曾被用來暗示地址類型，但那只是部分錢包的慣例；更明確的做法是輸出描述符，直接寫出腳本類型與推導路徑。

## 常見誤解

「xpub 是公鑰，公開也沒關係」：xpub 能算出整個帳戶的所有地址，外洩等於公開你全部的交易與餘額。而且 xpub 加上任何一把一般推導出的子私鑰，就能反推出上層的私鑰，所以它的保管等級應該介於公鑰與私鑰之間。

## 深入閱讀

- [HD 錢包入門](/learn/intermediate/hd-wallets/)
- [BIP 32 導讀](/bips/bip-0032/)
- [輸出描述符](/tech/bitcoin-core/descriptors/)
