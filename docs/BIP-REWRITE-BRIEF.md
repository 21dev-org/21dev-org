# BIP 解說頁改版規範（給改寫者）

目標：把 `src/pages/bips/bip-XXXX.astro` 改寫到新設計標準（評分標準見 `docs/DESIGN-REVIEW.md`）。

## 資料來源（固定版本）

- **唯一事實依據**：`bitcoin/bips` commit `0eb2775bd8fffe05fabc61a6a263db0f9f503a1a`（2026-12-07）。本機副本：`/private/tmp/claude-501/s/267854199369/scratchpad/bips-repo/`。
- BIP 的狀態、類型、作者、日期、取代關係由 `src/data/bips.ts` 提供（`scripts/sync-bip-metadata.py` 依上述 commit 產生，BIP 3 流程）。頁面內文**不要**再寫狀態字眼（Final、Proposed 這類舊用語一律不出現）；版面會顯示，已關閉的 BIP 版面會自動顯示取代者。
- 舊頁面的說法在 BIP 原文（或其引用的規格）找不到，就刪掉。
- 涉及 Bitcoin Core 實作行為時，以 v32.1 為準，並優先連到站內已查證的 `/tech/bitcoin-core/` 頁面，避免兩處說法不一致。

## 每頁必須

1. 只保留 `<BipLayout number={N}>`（上一頁／下一頁依編號自動產生）。
2. 開頭 `<TLDR>`（比特幣頁用 `tone="bitcoin"`）三點，每點一句。
3. **至少一張互動圖**。優先重用站內已查證的元件（`src/components/doc/Bc*.astro`、`ByteLayout`、`SeqFlow`、`KeyFacts`、`Compare`、`Steps`），例如 BIP-340 可用 Schnorr 相關元件、BIP-173/350 用 Bech32 解碼器、BIP-380 系列用描述符解析器。需要新元件時新增 `src/components/doc/Bp<批次><名稱>.astro`（只能新增）。
4. 測試向量：BIP 附有測試向量時，互動圖的預設值用原文向量，並註明出處。
5. 乾淨的語意 HTML（不要 `class="text-2xl …"`、不要原始色票）；每頁 4–6 個 `<h2>`；結尾「延伸閱讀」連 2–4 個站內頁（優先連對應的 Bitcoin Core／Lightning 頁）。
6. 步驟圖顏色依 `docs/SEQFLOW-COLOUR-RULES.md`。
7. 文字輸入要用 `@/lib/validate` 驗證，不可默默修正。

## 回報

每頁一份「說法 → BIP 原文行號」帳本寫到 `/private/tmp/claude-501/s/267854199369/scratchpad/bp/<批次>-ledger.md`；回報新增元件、刪掉的無出處內容。

## 檢查

共用伺服器 `http://127.0.0.1:4321`（不要自己開）。工具：`(0,eval)(await fetch('/__audit.js').then(r=>r.text()))` 後 `window.__audit.summarize(await window.__audit.run([...],{width:1366}))` 與 `{width:375}`；`(0,eval)(await fetch('/__seqflow.js').then(r=>r.text())); await window.__seqflowCheck([...])`。結束前 `npx prettier --write`、`npm run lint`（0 errors）、`npx astro check`（0 errors）。不要 commit。

## 第一波之前補充（必守）

- **共用檔案不要改**：`src/data/bips.ts`、版面、`src/lib/` 與其他批次的元件。版面標題下的一句話來自 `bips.ts` 的 `summary`；請在回報中為每一頁提供**一句有 BIP 原文行號出處的新 `summary`**，由主持人套用。
- 新元件一律用你這批的前綴（例如 `Bp2…`），不要與其他批次撞名。
- `astro check` 若有錯誤出在別人的檔案，不是你的，回報即可。
