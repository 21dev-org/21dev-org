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

## 實例

用 BIP 32 測試向量 1 示範為什麼 xpub 不能和子私鑰一起外洩。`m/0H` 這一層的 xpub 解碼後是 78 位元組，包含版本 `0488b21e`、深度、父金鑰指紋、索引、32 位元組鏈碼與 33 位元組公鑰。鏈碼和公鑰足以算出子金鑰 `m/0H/1` 的調整值：

```text
子私鑰 m/0H/1       3c6cb8d0f6a264c91ea8b5030fadaa8e538b020f0a387421a12de9319dc93368
減去調整值（xpub 可算） 4eb9d78157bae7a24115001621c4d91e3a3110e11e143c5259eaa4e55c5ec4bf
父私鑰 m/0H         edb2e14f9ee77d26dd93b4ecede8d16ed408ce149b6cd80b0715a2d911a0afea
```

相減後取模 n，得到的正是測試向量公布的父私鑰，這個帳戶下的所有子私鑰也就跟著曝光。強化推導（路徑帶 H 或 '）的調整值要用父私鑰才能算，所以帳戶層級以上都用強化推導來隔開。

## 常見誤解

「xpub 是公鑰，公開也沒關係」：xpub 能算出整個帳戶的所有地址，外洩等於公開你全部的交易與餘額。而且 xpub 加上任何一把一般推導出的子私鑰，就能反推出上層的私鑰，所以它的保管等級應該介於公鑰與私鑰之間。

## 規格與原始碼

[BIP 32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)（序列化格式與測試向量）、[SLIP-132](https://github.com/satoshilabs/slips/blob/master/slip-0132.md)（ypub、zpub 等前綴）、[`src/key_io.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/key_io.cpp)（`DecodeExtPubKey`；主網只接受 xpub 前綴）、[BIP 380](https://github.com/bitcoin/bips/blob/master/bip-0380.mediawiki)（輸出描述符）。

## 深入閱讀

- [HD 錢包入門](/learn/intermediate/hd-wallets/)
- [BIP 32 導讀](/bips/bip-0032/)
- [輸出描述符](/tech/bitcoin-core/descriptors/)
