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

另一個考量是公鑰曝光：P2PKH、P2WPKH 這類只放公鑰雜湊的地址，在第一次花費時才公開公鑰，重用代表之後收到的資金一直對應著已公開的公鑰，在量子電腦的討論中被視為較高的風險。Taproot 地址（bc1p）則直接編碼輸出公鑰，收款時就已公開，與是否重用無關。HD 錢包可以從同一組助記詞推出無數個地址，需要固定收款地址時，可以考慮靜默支付或閃電網路的收款方式。

## 實例

早期軟體會把找零送回原本的公鑰。高度 170 的交易花掉 50 BTC，10 BTC 付出去，40 BTC 回到同一把公鑰 `0411db93…`；之後高度 181、182、183、248 的交易一路花用同一把公鑰上的找零，餘額依序變成 30、29、28、18 BTC。任何人不需要額外資料，就能讀出這個人的付款時間、金額與剩餘資金。

## 規格與原始碼

從同一組種子推出大量地址的方法見 [BIP 32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)，固定收款碼但每次產生不同輸出的靜默支付見 [BIP 352](https://github.com/bitcoin/bips/blob/master/bip-0352.mediawiki)。Bitcoin Core 錢包的 `avoid_reuse` 旗標定義在 [`src/wallet/wallet.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/wallet.h)。上述交易可從 [高度 170 的那一筆](https://mempool.space/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16) 開始追。

## 深入閱讀

- [地址重用](/tech/bitcoin-core/address-reuse/)
- [HD 錢包與助記詞](/learn/intermediate/hd-wallets/)
