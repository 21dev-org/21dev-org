# 設計審查標準與紀錄

改版目標：全站每個模板達到 **9.5 / 10**。本文件固定評分標準與抽樣頁面，讓每一輪的分數可以互相比較。

## 評分標準（每項 0–10，取平均）

1. **層級**：一眼看出頁面重點；標題、導言、內文層級清楚，中文行長 ≤ 40 字。
2. **對齊與節奏**：內容左緣與頁首 logo 對齊；區塊間距使用同一套節奏（py-20/28）。
3. **一致性**：只用設計 token（`--accent`、`--quantum`、`--text-*`、`--border-*`）；圓角 12 / 18 / 28；不出現 Tailwind 原生紅黃綠藍。
4. **對比**：所有文字 ≥ 4.5:1（大字 ≥ 3:1），淺深兩色主題都量測。
5. **視覺化**：每篇教學／技術文章至少一張互動圖或圖解（`VizFrame`），不用 `<pre>` 排版清單或時間線。
6. **互動品質**：控制項有 hover / focus / pressed 狀態；動畫 ≤ 700ms、尊重 `prefers-reduced-motion`；換頁後重新掛載、離開時清理。
7. **行動版**：375px 無橫向捲動、無被遮擋內容、表格可捲動、觸控目標 ≥ 40px。
8. **事實**：數字來自 `src/data/quantum.ts` 等資料檔並附來源與日期。

## 固定抽樣頁面（每輪同一組，1366px 深＋淺色，加 375px）

| 模板           | 頁面                                                                       |
| -------------- | -------------------------------------------------------------------------- |
| 首頁           | `/`                                                                        |
| 專題樞紐       | `/quantum/`                                                                |
| 專題章節       | `/quantum/exposure`、`/quantum/shor`                                       |
| 新學習文章     | `/learn/intermediate/blockchain`、`/learn/intermediate/keys-and-addresses` |
| 舊學習文章     | `/learn/intermediate/utxo-model`、`/learn/basics/what-is-bitcoin`          |
| 技術文件（舊） | `/tech/bitcoin-core/mempool`、`/tech/lightning/htlc`、`/tech/nostr/nip-01` |
| 樞紐頁         | `/learn/`、`/tech/`、`/bips/`                                              |
| BIP            | `/bips/bip-0141`                                                           |
| 人物           | `/notable-figures/pieter-wuille`                                           |
| 術語           | `/glossary/taproot`                                                        |
| 工具           | `/tools/script-decoder`                                                    |

## 分數紀錄（獨立審查者，嚴格評分）

| 輪次 | 日期       | 新模板  | 舊模板  | 全站  | 備註                     |
| ---- | ---------- | ------- | ------- | ----- | ------------------------ |
| 1    | 2026-12-07 | 8.2–8.4 | 5.6–6.5 | ≈ 7.0 | 舊頁沿用舊標記           |
| 2    | 2026-12-07 | 8.0–8.4 | 6.0–7.6 | ≈ 7.6 | 修正對比、清單、樞紐頁   |
| 3    | 2026-12-07 | 7.0–8.0 | 5.0–6.5 | 6.7   | 換了更大、更多舊頁的抽樣 |

### Lightning 區塊（`tech/lightning`，107 頁全數改寫）

固定抽樣：樞紐頁、payment-lifecycle、commitment-tx、splicing、htlc、mpp、sphinx、bolt12-offers、gossip、watchtowers。

| 輪次   | 區塊平均 | 最佳頁            | 備註                               |
| ------ | -------- | ----------------- | ---------------------------------- |
| 改寫前 | ≈ 6      | —                 | 清單塞在 `<pre>`，無互動圖         |
| L1     | ≈ 7.9    | commitment-tx 8.5 | 全部改寫、每頁至少一張互動圖       |
| L2     | ≈ 8.2    | commitment-tx 8.8 | 行動版時序圖、搜尋正規化、規格修正 |
| L3     | ≈ 8.5    | commitment-tx 9.1 | 描述改寫；同輪發現計算器回歸，已修 |

### Bitcoin Core 區塊（`tech/bitcoin-core`，162 頁全數改寫）

固定抽樣：樞紐頁、block-header、transaction、mempool、taproot、difficulty、version-handshake、compact-blocks、descriptors、rbf、pruning。

| 輪次 | 區塊平均                           | 最佳頁                                            | 備註                                                                                     |
| ---- | ---------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| BC1  | ≈ 8.6                              | taproot 8.9                                       | 全部改寫、67 個自訂互動元件                                                              |
| BC2  | ≈ 8.8                              | taproot / version-handshake / compact-blocks 9.1  | nBits 精確計算、ByteLayout 換行、31.0 來源                                               |
| BC3  | ≈ 9.0                              | block-header / rbf 9.2                            | 描述符解析、29.1 手續費事實、圖文同欄寬                                                  |
| BC4  | ≈ 9.0                              | block-header 9.3                                  | 剪枝不可逆、描述符語境規則；之後再修一輪（未重評）                                       |
| BC5  | 抽樣 9.36／保留組 9.20             | —                                                 | 共用輸入驗證（validate.ts）、樞紐頁扁平排序搜尋                                          |
| BC6  | 抽樣 9.35／保留組 9.31、9.22       | —                                                 | BIP 383、getaddr 方向、MINIMALDATA 等事實修正；SeqFlow 圖例                              |
| BC7  | 抽樣 9.45／保留組 9.43、9.44、9.37 | hub / rbf / cluster-mempool / coinstatsindex 9.50 | 對照 Core v30.0 原始碼修正日誌等級與 getaddr 時機；之後修 SeqFlow 對比、圖內清單樣式外洩 |

| BC8 | 抽樣 9.41／保留組 9.40、9.42、9.45、新保留組 9.20 | block-header / transaction / taproot 等 11 頁 9.50 | SeqFlow 未到步驟對比仍不足、kind 被當配色用；之後全面稽核 52 頁 SeqFlow 圖例、修 4 處經原始碼確認的事實錯誤 |

| BC9 | A 9.48／B 9.45／C 9.48／D 9.47／E 9.48／新保留組 F 9.45 | 多數頁 9.48（僅行動版扣分） | 剩 UTXO 圖透明度對比、淺色 --danger 小字、verifychain 等級事實；之後加 --danger-ink、修 40px 目標 |

| BC10 | A 9.54／B 9.55／C 9.55／D 9.55／E 9.54／F 9.55／新保留組 G 9.53 | 多數頁 9.55 | 注意：本輪審查者把未列項目預設為 9.6（BC9 為 9.5），換算回 BC9 基準約 9.46，**不能算達標**；這輪首次逐頁讀正文查事實。之後補 32.0 事實（maxconnections 200、協議 70017、快照 935k/965k）、--ok-ink、頁尾／麵包屑 40px |

保留組（holdout）每輪換新的隨機頁，避免只把抽樣頁修到滿分。

| BC11 | 新保留組 12 頁首評 9.41（4 major／8 minor／0 blocker） | median-time-past 9.51 | 首次採「無預設分、逐項附證據」；之後修表格行內 code 撐破欄寬（全站）、閃電釘選攻擊方向、32.1 PSBT v2、reindex/chainparams/headers 事實 |
| BC12 | 其餘 82 頁分 7 批審查（各批 8.70–9.25，71 個高於 nit）；最後保留組 12 頁首評 9.51（6 minor／0 major／0 blocker；此審查者對無問題項給 9.5–9.6，批次審查者給約 9.0，分數**不可與前幾輪直接比較**，可比的是問題數：BC11 保留組 4 major／8 minor → BC12 0 major／6 minor） | ping-pong 9.55 | 全部修正後才跑保留組。共用修正：上下頁改由單一閱讀順序產生（原 93 頁單向）、樞紐搜尋結果移出 sticky 工具列、Compare 內 code 換行、SeqFlow 標籤框自動寬度與圖例、ByteLayout 鍵盤分頁、麵包屑與難度標籤 AA。保留組 6 個 minor（4 個事實、2 個標題）已修。**未達標**：保留組仍有 minor；Core 已無從未審過的頁面可當下一個保留組；約 57 頁只有 BC11 之前的審查，修完的 82 頁也沒有修後重評 |

| BC13 | 舊審查頁隨機抽 12 頁重審（標為重審，非首評）：1 major／7 minor | softforks、witness-program 9.48 | 全部修正；major 為 sigops 頁漏掉單筆交易 2,500 個舊式 sigops 的政策上限。結論：舊頁面最常見的問題是版本更新造成的過時事實，改以版本比對處理 |
| BC14 | 版本比對：30.0–32.1 共 11 份發布說明，另延伸查 29.1、29.2；4 處過時、11 處不完整，合併後修 13 處 | — | 不是評分輪。帳本與每條判定見 docs/version-audit-2026-12/ |

| NS1 | Nostr 改版：75 頁依 nips@7b2b4633 重寫（試改 4 頁審查 1 major／7 minor 後才量產）；改寫前抽出的保留組 12 頁首評：**0 major／3 minor**／8 nit | keys、nip-57、nip-58、nip-72 9.51 | 審查者以獨立 Python 重算所有 id、簽章、zap 收據、參與證明，全部相符。3 個 minor 已修（relay-setup 漏列 EVENT／NOTICE、手機表格方法名斷字、參與證明檢查器默默去空白）。依規則仍未達標（保留組仍有 minor），但為各輪最佳首評 |

| LN1 | Lightning 規格稽核（BOLTs@1914628、bLIPs@ca04f37、LUDs@913c49e，約 1,580 個說法、93 列問題已處理：1 列判定稽核本身有誤、數列部分採用；約 15 個重建的步驟流程只有修正者自查，保留組未涵蓋）＋ 77 頁步驟圖顏色稽核；修正前抽出的保留組 12 頁首評：**0 major／7 minor**／9 nit | channel-reserve、offers-refunds 9.44 | 7 個 minor 已修（粉塵與 Lightning Address 計算器默默修正輸入、手機表格識別碼斷字、LND zero-conf 版本 0.15.1、已消失的 lspd、LSPS1 閃電付款為 hold invoice、程式碼區塊當清單）。依規則未達標 |

**評分規則（BC11 起）**：不設預設分數，每項分數都要附證據；「達標」定義為：全新保留組的第一次審查沒有任何高於 nit 等級的問題。各輪新保留組的首評分數：BC7 9.37、BC8 9.20、BC9 9.45、BC10 ≈ 9.45、BC11 9.41、BC12 9.51。

Lighthouse（`astro preview`，2026-12-07）：首頁桌面、`/quantum/exposure` 行動版皆為 Accessibility 100 / Best Practices 100 / SEO 100。

## 尚未達標的部分

約 450 篇舊技術文件（`/tech/**`、部分 `/learn/**`、`/bips/**`、`/glossary/**`）只靠全站 CSS 改善，標記本身仍是舊的：清單與時間線寫在 `<pre>` 裡、沒有互動圖、hero 區空白。CSS 已到極限，接下來要逐區改寫標記：

1. 建立共用元件：步驟（Steps）、時間線（Timeline）、規格表（SpecTable）、圖解外框（已有 `VizFrame`）。
2. 用 codemod 處理重複樣式（例如 546 個相同的卡片 div）。
3. 先完整改寫一個區塊（建議 `tech/lightning`，最薄的一區）當範本並評分，再按區塊平行展開。
