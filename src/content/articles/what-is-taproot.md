---
title: 'Taproot 在 Bitcoin Core 裡：每一版支援了什麼'
description: 'Taproot 的原理本站已有兩篇文件。這篇補上另一半：Bitcoin Core 從 0.21.1 到 30.0 各版分別加入了哪些 Taproot 功能、預設地址至今仍不是 bc1p、要怎麼明確指定，以及三個常見的過度說法。'
date: 2026-02-01
updatedDate: 2026-12-23
author: '21dev.org 編輯部'
tags: ['taproot', 'bitcoin-core', 'schnorr', '錢包']
difficulty: 'intermediate'
readingTime: 8
---

Taproot 的原理（內部公鑰、腳本樹、key path 與 script path）本站已經寫在兩個地方：入門讀[學習 › Taproot](/learn/advanced/taproot/)，要看雜湊與位元組層級的細節讀[技術 › Taproot](/tech/bitcoin-core/taproot/)。這篇不重複那些內容，只處理兩件文件裡沒有整理的事：Bitcoin Core 各版本分別支援到哪裡，以及舊版本文的幾個錯誤說法。以下版本資訊依各版發行說明，核對日期為 2026 年 12 月。

## 先釐清：「節點認得 Taproot」和「錢包會用 Taproot」是兩件事

Taproot 是一次軟分叉，規格是 BIP-340（Schnorr 簽章）、BIP-341（Taproot）與 BIP-342（Tapscript）。依 BIP-341 的部署段落，主網的啟用採 Speedy Trial：2021 年 4 月 24 日起算，每 2,016 個區塊中有 1,815 個（90%）發出訊號即鎖定，最早在區塊高度 709,632 生效，實際也在 709,632 啟用。

節點要能**驗證** Taproot 規則，只需要內含這組啟用參數的版本；錢包要能**產生地址、簽章花費**，則是之後幾個版本陸續加上的。舊版本文寫「Bitcoin Core 24.0+」支援 Taproot，兩件事都不對。

## 版本時間線

| 版本   | 和 Taproot 有關的變更                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.21.1 | 加入啟用參數，會驗證 Taproot 規則；可以付款到 Taproot 地址，也能轉發與打包 Taproot 交易。v1 以上的 SegWit 地址改用 Bech32m（BIP-350）。錢包本身還不能使用 Taproot。 |
| 22.0   | 描述符錢包可以匯入 `tr()` 描述符並簽署（「Basic Taproot signing support」），但只限 Taproot 已在該網路啟用之後。                                                    |
| 23.0   | 描述符錢包成為預設錢包類型；新建立的描述符錢包會自動帶一組 `tr()` 描述符，可以產生單簽的 Taproot 收款地址。圖形介面的地址類型改為下拉選單，含 Bech32m。             |
| 24.0   | 已打標籤但沒有正式發布，改由 24.0.1 發布。                                                                                                                          |
| 24.0.1 | `tr()` 描述符支援 `multi_a()` 與 `sortedmulti_a()`，可以在腳本葉子裡寫多簽。                                                                                        |
| 26.0   | Taproot 描述符裡可以使用 Miniscript，`finalizepsbt` 也能完成花費 Miniscript 葉子的 PSBT。                                                                           |
| 30.0   | 舊式（BDB）錢包不能再建立或載入，只剩描述符錢包，要用 `migratewallet` 轉換。                                                                                        |

另外，Bitcoin Core 主分支的 [descriptors.md](https://github.com/bitcoin/bitcoin/blob/master/doc/descriptors.md) 截至 2026 年 12 月已列出 `musig()` 金鑰表達式（BIP-390），只能用在 `tr()` 裡。哪一個正式版本開始支援，請以該版發行說明為準。

## 預設地址還是 bc1q

即使新錢包已經帶有 `tr()` 描述符，`getnewaddress` 不指定類型時拿到的仍是原生 SegWit v0（P2WPKH，`bc1q…`）：原始碼裡的 `DEFAULT_ADDRESS_TYPE` 至今是 `BECH32`。要拿 Taproot 地址，得明確指定：

```bash
bitcoin-cli getnewaddress "" bech32m
```

或在 `bitcoin.conf` 寫 `addresstype=bech32m`，讓之後的新地址都用 Taproot。

主網 Taproot 地址以 `bc1p` 開頭，例如 BIP-86 第一組測試向量 `m/86'/0'/0'/0/0` 對應的地址：

```
bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr
```

這是公開的測試向量，私鑰人人可以算出來，不要拿來收錢。

## 三個要收回的說法

**「Taproot 讓所有交易看起來都一樣」**：不成立。只有走 key path 的花費彼此分不出來：單簽、用 MuSig2 聚合公鑰的多簽、採用 Taproot 的閃電通道（Simple Taproot Channels）合作關閉，見證裡都只有一個 64 位元組（非預設 sighash 時 65 位元組）的 Schnorr 簽章。走 script path 時，旁人看得出用了腳本，也看得到被用到的那片葉子。P2TR 輸出本身也和 P2WPKH、P2SH 等其他輸出類型不同，金額與交易圖更是照樣公開。

**「多簽的大小與手續費和單簽相同」**：只在 n-of-n、所有人一起用 MuSig2 之類的方案聚合出一把公鑰並走 key path 時成立。2-of-3 這類門檻多簽，若寫成 `multi_a` 葉子走 script path，見證要放腳本、多個簽章和控制塊，比單簽大。各種寫法的實際大小可以在 [MuSig2](/learn/advanced/musig2/) 的互動圖裡比較。

**「Taproot 一定比較省」**：一個 key path 輸入約 57.5 vB，比 P2WPKH 輸入的約 68 vB 小；但 P2TR 輸出是 43 位元組，比 P2WPKH 輸出的 31 位元組大，因為它直接放 32 位元組的公鑰。省不省要看交易的輸入和輸出比例，計算見[學習 › Taproot](/learn/advanced/taproot/) 的「費用」一節。

## 延伸閱讀與來源

- [BIP-340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)、[BIP-341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)（含部署參數）、[BIP-342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)、[BIP-350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki)、[BIP-86](https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki)（測試向量）、[BIP-386](https://github.com/bitcoin/bips/blob/master/bip-0386.mediawiki)、[BIP-390](https://github.com/bitcoin/bips/blob/master/bip-0390.mediawiki)
- Bitcoin Core 發行說明：[0.21.1](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-0.21.1.md)、[22.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-22.0.md)、[23.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-23.0.md)、[24.0.1](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-24.0.1.md)、[26.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-26.0.md)、[30.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-30.0.md)
- Bitcoin Core 原始碼：[src/wallet/wallet.h](https://github.com/bitcoin/bitcoin/blob/master/src/wallet/wallet.h)（`DEFAULT_ADDRESS_TYPE`）、[doc/descriptors.md](https://github.com/bitcoin/bitcoin/blob/master/doc/descriptors.md)
- [Bitcoin Optech：Taproot](https://bitcoinops.org/en/topics/taproot/)
- 本站：[學習 › Taproot](/learn/advanced/taproot/)、[技術 › Taproot](/tech/bitcoin-core/taproot/)、[Schnorr 簽章](/learn/advanced/schnorr-signatures/)、[MuSig2](/learn/advanced/musig2/)、[輸出描述符](/learn/advanced/output-descriptors/)
