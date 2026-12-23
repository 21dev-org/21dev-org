---
term: 私鑰
termEn: Private Key
short: 私鑰是一個只有持有者知道的 256 位元秘密數字，用來簽署交易，誰掌握私鑰誰就能動用對應的比特幣，因此必須絕對保密。
aliases: [私密金鑰, 秘密金鑰]
category: cryptography
difficulty: beginner
relatedTerms: [public-key, wallet, seed-phrase, signature, address, hd-wallet]
---

私鑰是 1 到 secp256k1 曲線階數之間的一個整數，可能的值約有 2 的 256 次方個，隨機產生時幾乎不可能與別人重複。把私鑰乘上曲線的基點就得到公鑰，這個方向很容易計算，反方向在一般電腦上做不到。

花費比特幣時，錢包用私鑰對交易產生簽章，節點用公鑰驗證，私鑰本身從不出現在交易裡。現代錢包不會讓你逐把管理私鑰，而是從一組助記詞依 BIP 32 推導出成千上萬把私鑰，所以備份助記詞就等於備份全部私鑰。

## 實例

有效私鑰是 1 到 n − 1 的整數，n 是 secp256k1 的階：

```
n = FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
```

私鑰 1 對應的公鑰就是基點 G 本身，x 座標為 `79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798`。這種「好記」的私鑰毫無安全性，上面的資金會立刻被人拿走，私鑰必須來自安全的隨機來源。

## 常見誤解

「私鑰就是助記詞」：助記詞是產生種子的備份格式，一組助記詞能推導出無數把私鑰。兩者都不能輸入任何網站或交給「客服」；正規服務永遠不會向你要它們。

## 規格與原始碼

曲線參數 n 與 G 見 [BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki) 的符號定義；Bitcoin Core 的私鑰類別在 [`src/key.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/key.h)，曲線運算在 [libsecp256k1](https://github.com/bitcoin-core/secp256k1)。

## 深入閱讀

- [金鑰與地址](/learn/intermediate/keys-and-addresses/)
- [HD 錢包](/learn/intermediate/hd-wallets/)
- [安全基礎](/learn/basics/security-basics/)
