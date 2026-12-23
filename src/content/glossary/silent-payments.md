---
term: 靜默支付
termEn: Silent Payments
short: 靜默支付是 BIP 352 定義的可重複使用收款地址，付款方用自己輸入的私鑰與收款地址算出一次性的 Taproot 輸出，鏈上看不出這些付款彼此相關。
aliases: [Silent Payments, BIP-352, sp1]
category: wallet
difficulty: advanced
relatedTerms: [address, address-reuse, taproot, public-key, private-key]
---

靜默支付地址包含兩把公鑰：掃描金鑰與花費金鑰，主網以 sp 開頭（第 0 版為 sp1q），測試網用 tsp。付款方把自己輸入的私鑰與收款方的掃描公鑰做 ECDH，算出共享秘密，再據此調整花費公鑰，產生一個新的 Taproot 輸出。每位付款方、每筆付款得到的輸出都不同，雙方也不需要事先溝通或發送通知交易。

代價落在收款方：鏈上看不出哪筆交易是付給自己的，錢包必須對每一筆可能的交易做 ECDH 計算才能找出款項。全節點錢包可以自己掃描，輕錢包則需要伺服器預先算好資料。它適合公開張貼的捐款地址，不必再為了隱私每次換新地址。

## 實例

BIP 352 測試向量中的第 0 版主網地址，長度 116 個字元（測試網因前綴是 tsp，為 117 個字元），超過 BIP 173 給一般 SegWit 地址的 90 字元上限：

```
sp1qqgste7k9hx0qftg6qmwlkqtwuy6cycyavzmzj85c6qdfhjdpdjtdgqjuexzk6murw56suy3e0rd2cgqvycxttddwsvgxe2usfpxumr70xc9pkqwv
```

掃描金鑰與花費金鑰的衍生路徑分別是 `m/352'/0'/0'/1'/0` 與 `m/352'/0'/0'/0'/0`。

## 規格與原始碼

[BIP 352](https://github.com/bitcoin/bips/blob/master/bip-0352.mediawiki) 與其[測試向量](https://github.com/bitcoin/bips/blob/master/bip-0352/send_and_receive_test_vectors.json)。

## 深入閱讀

- [Silent Payments 靜默支付](/learn/advanced/silent-payments/)
- [Bitcoin Core 的靜默支付](/tech/bitcoin-core/silent-payments/)
- [BIP 352 導讀](/bips/bip-0352/)
