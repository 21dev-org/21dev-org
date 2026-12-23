---
term: 地址重用
termEn: Address Reuse
short: 地址重用是用同一個地址重複收款，會把多筆收款與之後的花費在鏈上連在一起，削弱收付雙方的隱私，因此 HD 錢包預設每次收款都換新地址。
aliases: [Address Reuse, 重複使用地址]
category: wallet
difficulty: beginner
relatedTerms: [address, hd-wallet, silent-payments, coin-selection, public-key]
---

任何人都能查詢一個地址的所有收款與花費紀錄。同一地址收了多筆款項，旁人就知道這些錢屬於同一人；付款給你的人也能看到你其他的收入與支出。花費時，這些 UTXO 常被一起使用，關聯會進一步擴散。

另一個考量是公鑰曝光：多數地址類型在第一次花費時才公開公鑰，地址重用代表剩下的資金一直對應著已公開的公鑰，在量子電腦的討論中被視為較高的風險。HD 錢包可以從同一組助記詞推出無數個地址，需要固定收款地址時，可以考慮靜默支付或閃電網路的收款方式。

## 深入閱讀

- [地址重用](/tech/bitcoin-core/address-reuse/)
- [HD 錢包與助記詞](/learn/intermediate/hd-wallets/)
