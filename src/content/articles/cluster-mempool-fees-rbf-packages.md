---
title: '叢集記憶池（cluster mempool）上線之後：手續費、替換與交易包'
description: 'Bitcoin Core 31.0 把記憶池改成以叢集為單位：每個叢集預設最多 64 筆、101 kvB。這篇依發行說明、原始碼與政策文件，整理 RBF 規則改了哪幾條、CPFP carve-out 拿掉後該怎麼辦、交易包中繼與 package RBF 現在的限制，以及錢包開發者要改的地方。'
date: 2026-12-23
author: '21dev.org 編輯部'
tags: ['bitcoin-core', '記憶池', 'rbf', 'cpfp', '錢包開發']
difficulty: 'advanced'
readingTime: 10
---

叢集記憶池（cluster mempool）的主體在 [bitcoin/bitcoin#33629](https://github.com/bitcoin/bitcoin/pull/33629) 合併（2025-11-25 UTC），隨 [Bitcoin Core 31.0](https://bitcoincore.org/en/releases/31.0/) 在 2026 年 4 月 19 日發布。它的資料結構與線性化演算法，本站在[技術 › Cluster Mempool](/tech/bitcoin-core/cluster-mempool/)已經解釋過；這篇只談上線之後，送交易的人看得到的行為改了什麼。以下的數字與規則，除非另外註明，都以 [v32.1 標籤](https://github.com/bitcoin/bitcoin/tree/v32.1)的原始碼與 `doc/policy/` 文件為準，核對日期 2026 年 12 月 23 日。

## 限制的單位從「祖先／後代」變成「叢集」

依 [31.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)，記憶池不再執行祖先與後代的數量、大小限制，改為限制叢集：記憶池裡只要經由任何父子關係連在一起的交易，就算同一個叢集。預設每個叢集最多 **64 筆交易、101 kvB**（原始碼 [`policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h) 的 `DEFAULT_CLUSTER_LIMIT{64}` 與 `DEFAULT_CLUSTER_SIZE_LIMIT_KVB{101}`；發行說明寫作「101 kB in virtual size」）。

幾個實作細節值得知道：

- `-limitclustercount` 可以調低，但上限就是 64（[`txgraph.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/txgraph.h) 的 `MAX_CLUSTER_COUNT_LIMIT{64}`），設得更高，啟動時會回報錯誤。
- 舊的 `-limitancestorsize`、`-limitdescendantsize` 已沒有作用，設定了只會發出警告。`-limitancestorcount`、`-limitdescendantcount`（預設都是 25）標為棄用，[`init.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp) 的說明寫明它們「只用於錢包的選幣」。
- 叢集內的交易會排成「線性化」順序，並分成一個個「chunk」（例如父交易加上替它付費的子交易）。建構區塊範本、記憶池滿時的[驅逐](/tech/bitcoin-core/mempool-eviction/)、向對等節點宣告交易，三者用的是同一套 chunk 手續費率排序。以前挑交易用祖先費率、驅逐用後代費率，兩者不是彼此的反向，可能驅逐掉記憶池裡最好的交易；[Optech 的主題頁](https://bitcoinops.org/en/topics/cluster-mempool/)有這個問題的說明。

新的 RPC `getmempoolcluster` 回傳某筆交易所在的叢集、排序與 chunk 分組，`getmempoolfeeratediagram` 回傳整個記憶池的手續費率圖；`getmempoolentry` 也多了 chunk 的大小與手續費。除錯「為什麼這筆交易沒被挖」時，先看它落在哪個 chunk、chunk 的費率是多少。

## RBF：哪幾條規則變了

把 [v30.0](https://github.com/bitcoin/bitcoin/blob/v30.0/doc/policy/mempool-replacements.md) 與 [v32.1](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/mempool-replacements.md) 的 `mempool-replacements.md` 對照：

| 規則                                                               | 30.x                                | 31.0 起                                  |
| ------------------------------------------------------------------ | ----------------------------------- | ---------------------------------------- |
| 1. 原交易須發出 BIP-125 訊號                                       | 已移除（full RBF）                  | 已移除                                   |
| 2. 不能加入新的未確認輸入                                          | 有                                  | **移除**                                 |
| 3. 總手續費不低於被替換交易的總和                                  | 有                                  | 不變                                     |
| 4. 多付的手續費要達到增量轉發費率（預設 0.1 sat/vB）× 替換交易大小 | 有                                  | 不變                                     |
| 5. 數量上限 100                                                    | 被替換的交易（含後代）不超過 100 筆 | 衝突交易分屬的**叢集**不超過 100 個      |
| 6. 費率條件                                                        | 費率高於所有直接衝突的交易          | 替換後記憶池的**手續費率圖必須嚴格變好** |

發行說明補充：對自成一個叢集的單筆交易，只要替換交易的手續費與費率都比原交易高就夠了。規則 6 的改變是重點：以前存在「規則都滿足、但記憶池變差」的替換，改用手續費率圖之後，發行說明說已排除所有已知的這類情況。這條看的是替換前後整個記憶池的手續費率圖，無法只從替換交易本身算出，所以單筆替換最好先用 [`testmempoolaccept`](/tech/bitcoin-core/testmempoolaccept/) 讓節點判斷。要注意，一次傳入多筆交易時，`testmempoolaccept` 不允許替換：[`validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp#L506) 的 `PackageTestAccept` 設定 `allow_replacement=false`，與記憶池裡的交易衝突的交易會直接以 `bip125-replacement-disallowed` 被拒絕（[第 834 行](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp#L834)）。package RBF 只有實際用 `submitpackage` 送出才知道結果。原理見[技術 › RBF](/tech/bitcoin-core/rbf/)。

## CPFP：carve-out 拿掉了

[CPFP](/tech/bitcoin-core/cpfp/) 本身仍然有效，而且更一致：在單純的一父一子叢集裡，子交易費率比父交易高時，兩者會被分在同一個 chunk，挖礦與驅逐都看 chunk 的費率。但 **CPFP carve-out 已移除**。它原本允許已達後代上限的交易包再多掛一筆子交易，條件是那筆子交易只有一個祖先、且不超過 10 kvB。31.0 發行說明寫明「沒有任何東西可以繞過叢集的數量上限」，需要類似功能的合約協定應改用 [TRUC 交易](/tech/bitcoin-core/v3-transactions/)與 sibling eviction。

依 [`truc_policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/truc_policy.h)，TRUC（nVersion=3）交易最多 10,000 vB，未確認 TRUC 交易的子交易最多 1,000 vB，祖先集與後代集（含自己）各最多 2 筆。TRUC 在 28.0 成為標準交易（[28.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-28.0.md)，#29496），同時加入了 sibling eviction（#29306）與 [Pay to Anchor](/tech/bitcoin-core/pay-to-anchor/) 輸出（#30352）；29.0 再加入 ephemeral dust（#30239），允許零手續費的交易帶一個塵埃輸出；要花這筆交易的任何未確認輸出，必須同時花掉那個塵埃輸出，所以它應該和花費它的交易放在同一個交易包裡。閃電網路錨點輸出與 carve-out 的關係，見[技術 › 錨點輸出](/tech/bitcoin-core/anchor-outputs/)。

## 交易包中繼與 package RBF

- **P2P 上的 1p1c**：28.0 起，費率太低的交易會和它的子交易配成「一父一子」交易包下載（#28970）。28.0 只允許 TRUC 父交易低於最低轉發費率；31.0 把這點擴大到非 TRUC 的一父一子交易包，父交易可以是零手續費（[#33892](https://github.com/bitcoin/bitcoin/pull/33892)）。子交易的其他未確認父交易必須已在記憶池裡，交易包才會被轉發。
- **`submitpackage`**：依 [`packages.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/packages.md)，交易包最多 25 筆、總權重 404,000，必須是「一個子交易加它的父交易」的形狀。
- **package RBF**：仍只限一父一子、且交易包在記憶池裡沒有其他祖先；父交易的費率要低於整個交易包的費率，替換後的手續費率圖要變好。28.0 要求被衝突的叢集大小都不超過 2（[28.0 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-28.0.md)，#28984），31.0 起的文件改成被衝突的叢集不超過 100 個，大小 2 的限制已刪除；v32.1 [`validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp#L1032) 的 `PackageRBFChecks` 也沒有檢查被衝突叢集的大小。

更完整的背景見[技術 › 交易包中繼](/tech/bitcoin-core/package-relay/)與[交易釘選](/tech/bitcoin-core/transaction-pinning/)。

## 錢包開發者要改的地方

1. **不要再依賴 BIP-125 訊號**。訊號自 [PR #30592](https://github.com/bitcoin/bitcoin/pull/30592) 起已不是替換的條件；32.1 更把 `bip125-replaceable` 從記憶池 RPC 拿掉（除非加 `-deprecatedrpc=bip125`），並將 `-walletrbf` 標為棄用（[32.1 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-32.1.md)）。把未確認交易當成隨時可能被替換。
2. **替換交易可以加入新的未確認輸入**，但只在 31.0 以上的節點成立。32.1 發布後仍受維護的 30.x 沒有叢集記憶池：[v30.5 的 `policy.h`](https://github.com/bitcoin/bitcoin/blob/v30.5/src/policy/policy.h) 仍是祖先、後代各 25 筆與 101 kvB 的限制，[替換規則](https://github.com/bitcoin/bitcoin/blob/v30.5/doc/policy/mempool-replacements.md)也還是舊的規則 2 與規則 6。網路上新舊節點並存，替換能否傳開，取決於路徑上的節點。
3. **未確認鏈保持短**。Bitcoin Core 自己的錢包在 [`spend.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/spend.cpp) 註明：選幣時刻意沿用較低的祖先／後代上限（預設 25），以免超過舊版節點的限制。自己寫錢包的人，可以參考這個保守做法。
4. **需要可靠 CPFP 的合約**：31.0 發行說明的建議是改用 TRUC 交易與 sibling eviction。錨點用 P2A 輸出、以一父一子交易包送出，則是本站依 28.0 以來的政策整理的搭配方式，不是發行說明的原話；`packages.md` 也說，一父一子的 package RBF 搭配 TRUC 可以讓手續費追加「更穩健」。
5. **大小欄位**：記憶池 RPC 的 `vsize` 是依 sigops 調整過的大小。32.1 起改用 `vsize_adjusted`（政策用）或 `vsize_bip141`（BIP-141 原始定義），`vsize` 已棄用（#32800）。
6. **手續費估算**：31.0 把估算器的最低桶從 1 sat/vB 降到 0.1 sat/vB，與預設 `minrelaytxfee` 一致；32.1 的 `estimatesmartfee` 再加入記憶池估算器，回傳兩者中較低的值（#34075）。見[技術 › 手續費估算](/tech/bitcoin-core/fee-estimation/)。

## 資料來源

- 發行說明：[31.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)、[32.1](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-32.1.md)、[28.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-28.0.md)、[29.0](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-29.0.md)；[31.0 發布頁](https://bitcoincore.org/en/releases/31.0/)
- 政策文件（v32.1）：[mempool-replacements.md](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/mempool-replacements.md)、[packages.md](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/packages.md)、[mempool-terminology.md](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/policy/mempool-terminology.md)；對照 [v30.0 的 mempool-replacements.md](https://github.com/bitcoin/bitcoin/blob/v30.0/doc/policy/mempool-replacements.md)
- 原始碼（v32.1）：[policy.h](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h)、[txgraph.h](https://github.com/bitcoin/bitcoin/blob/v32.1/src/txgraph.h)、[truc_policy.h](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/truc_policy.h)、[init.cpp](https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp)、[wallet/spend.cpp](https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/spend.cpp)、[validation.cpp](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp)；對照 [v30.5 的 policy.h](https://github.com/bitcoin/bitcoin/blob/v30.5/src/policy/policy.h)
- PR：[#33629](https://github.com/bitcoin/bitcoin/pull/33629)（cluster mempool）、[#33892](https://github.com/bitcoin/bitcoin/pull/33892)（一父一子交易包的低費率父交易）
- 二手整理：[Bitcoin Optech › Cluster mempool](https://bitcoinops.org/en/topics/cluster-mempool/)、[Optech 週報 2025-11-28](https://bitcoinops.org/en/newsletters/2025/11/28/#bitcoin-core-33629)
- [BIP-431（TRUC）](https://github.com/bitcoin/bips/blob/master/bip-0431.mediawiki)
