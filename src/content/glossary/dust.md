---
term: 粉塵
termEn: Dust
short: 粉塵是金額低於花費它所需手續費的小額輸出，Bitcoin Core 依輸出類型以每虛擬位元組 3 聰計算轉發門檻，例如 P2WPKH 輸出的門檻是 294 聰。
aliases: [Dust UTXO, 微額]
category: transaction
difficulty: intermediate
relatedTerms: [utxo, fee, transaction, output, standardness]
---

一個輸出若花掉它的成本比它本身還高，就沒有經濟意義，還會永久佔用每個節點的 UTXO 集。Bitcoin Core 因此預設不轉發含粉塵輸出的交易，門檻 =（輸出大小 + 花費它的輸入大小）× 3 sat/vB：P2PKH 546 聰、P2WPKH 294 聰、P2WSH 與 P2TR 330 聰。這是政策規則，不是共識，被打包的粉塵依然有效。

29.0 起有一個例外：零手續費的交易可以帶一個粉塵輸出（ephemeral dust），但必須在同一個交易包裡被子交易花掉。

## 實例

以 3 sat/vB 計算：P2PKH 輸出 34 位元組，花費它的輸入 148 位元組，(34 + 148) × 3 = 546 聰；P2WPKH 是 (31 + 67) × 3 = 294 聰；P2TR 是 (43 + 67) × 3 = 330 聰。門檻固定用 3 sat/vB 算，不隨行情變動，所以剛好過門檻的輸出，在費率 20 sat/vB 時，光是花掉它就要約 1,360 聰（P2WPKH 輸入約 68 vB），是面額的四倍多。

## 常見誤解

「收到不明小額轉帳只是小事」：有人會故意送粉塵到大量地址（粉塵攻擊），等你把它和其他幣一起花，藉此把你的地址串在一起。錢包的幣控制功能可以把這類 UTXO 凍結不用。

## 規格與原始碼

計算在 [`src/policy/policy.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.cpp) 的 `GetDustThreshold`，費率 `DUST_RELAY_TX_FEE` 在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h)；粉塵例外的規則在 [`src/policy/ephemeral_policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/ephemeral_policy.h)。

## 深入閱讀

- [粉塵門檻怎麼算](/tech/bitcoin-core/dust/)
- [幣控制](/tech/bitcoin-core/coin-control/)
