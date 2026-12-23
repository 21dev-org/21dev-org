---
term: 輸出描述符
termEn: Output Descriptor
short: 輸出描述符是一行文字，完整寫明錢包使用的腳本類型、金鑰來源與推導路徑，讓不同錢包能準確還原同一組地址，Bitcoin Core 錢包就是以它為單位。
aliases: [Descriptor, 描述符, Output Script Descriptor]
category: wallet
difficulty: advanced
relatedTerms: [hd-wallet, xpub, multisig, wallet, seed-phrase, miniscript, derivation-path]
---

助記詞只說明「金鑰是什麼」，沒有說明「怎麼用這些金鑰」：同一組種子可以產生 1、3、bc1q、bc1p 開頭的不同地址，多簽還需要知道其他人的公鑰與門檻。描述符把這些寫成固定語法 SCRIPT(KEY)#checksum，最後 8 個字元是檢查碼。例如原生 SegWit 的收款地址：

```
wpkh([d34db33f/84h/0h/0h]xpub6.../0/*)#checksum
```

格式由 BIP 380 到 386 定義。Bitcoin Core 23.0 起預設建立描述符錢包，30.0 移除了舊式錢包。

## 實例

BIP 380 的檢查碼範例：

```
raw(deadbeef)#89f8spxm
```

把內容改成 `raw(deedbeef)` 而檢查碼不變，解析就會失敗，抄錯一個字元能當場發現。

## 常見誤解

「多簽只要備份各自的助記詞」：沒有描述符（或全部參與者的 xpub 與門檻），就算湊齊足夠的助記詞也算不出地址。多簽錢包務必另外備份描述符。

## 規格與原始碼

[BIP 380](https://github.com/bitcoin/bips/blob/master/bip-0380.mediawiki)（通用語法與檢查碼）、[BIP 381](https://github.com/bitcoin/bips/blob/master/bip-0381.mediawiki) 到 [BIP 386](https://github.com/bitcoin/bips/blob/master/bip-0386.mediawiki)（各腳本類型）；Bitcoin Core 的解析器在 [`src/script/descriptor.cpp`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/script/descriptor.cpp)。

## 深入閱讀

- [輸出描述符入門](/learn/advanced/output-descriptors/)
- [描述符語法](/tech/bitcoin-core/descriptors/)
- [BIP 380 導讀](/bips/bip-0380/)
