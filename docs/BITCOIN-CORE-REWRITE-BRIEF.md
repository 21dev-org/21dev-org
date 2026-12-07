# Bitcoin Core 文件改寫規範（給改寫者）

目標：把 `src/pages/tech/bitcoin-core/*.astro` 的舊頁面改寫到新設計標準（見 `docs/DESIGN-REVIEW.md` 的評分標準）。
範本：`src/pages/tech/lightning/payment-lifecycle.astro` 與 `src/pages/tech/lightning/commitment-tx.astro`（已完成、評分最高，請先完整閱讀並模仿）。

## 每頁必須

1. 保留 frontmatter 的 `title`、`description`、`breadcrumbs`、`difficulty`、`prevPage`、`nextPage`（連結若失效才修）。可加 `tags`（如 `['BOLT 2']`）。
2. 開頭一個 `<TLDR tone="bitcoin">`，三點 ①②③，每點一句。
3. **至少一張互動圖**，從下列元件挑最適合的：
   - `SeqFlow`（`@/components/doc/SeqFlow.astro`）：節點之間的訊息往來（開通道、HTLC、關通道、gossip、onion、swap…）。`kind`: `normal` / `secret` / `fail` / `onchain`。
   - `ByteLayout`（`@/components/doc/ByteLayout.astro`）：序列化格式（區塊頭、交易、P2P 訊息、腳本）——可點選欄位、附範例 hex。
   - 需要更專門的互動時（mempool 排序、費率計算、UTXO 變化、難度調整…），可新增元件到 `src/components/doc/Bc<批次>Name.astro`（只能新增、不可修改共用元件），比照 `SeqFlow` 的寫法：`VizFrame` 外框、`astro:page-load` 初始化、`dataset.ready` 防重複、`onTeardown` 清理、尊重 `prefersReducedMotion()`、顏色只用 CSS 變數。
4. 用結構化元件取代塞在 `<pre>` 裡的假清單／流程：`Steps`（步驟）、`Compare`（比較）、`KeyFacts`（關鍵數字）、`Callout`（`@/components/ui/Callout.astro`，type: info / warning / success / danger / tip）。**真正的程式碼、訊息格式、腳本**仍用 `<pre><code>`。
5. 內文用乾淨的語意 HTML：`<h2>`、`<h3>`、`<p>`、`<ul>`、`<table>`，**不要**再加 `class="text-2xl font-bold text-[var(--text-primary)] …"` 這類樣式（全站 `.prose` 已處理）。移除 `text-yellow-600` 等舊連結色，連結直接 `<a href>`。
6. 文字精簡：重點靠圖。每頁 4–6 個 `<h2>`。
7. 結尾「延伸閱讀」`<ul>` 列 2–4 個站內相關頁（必須是存在的頁面）。

## 正確性

- 內容依據 BIP 原文（https://github.com/bitcoin/bips）、Bitcoin Core 原始碼與 release notes（https://github.com/bitcoin/bitcoin、https://bitcoincore.org/en/releases/），以及《精通比特幣》第三版（https://bitcoinbook-3nd-zh.doge.tg/）。Bitcoin Core 30.0（2025-10）起預設 `-datacarriersize` 為 100,000、允許多個 OP_RETURN 輸出。RPC 指令、預設值、版本號若無法確認，改為定性描述，不要寫死版本。不要發明數字；舊頁面的數字若無法確認，改成定性描述。
- 不要刪掉舊頁面中正確且有用的技術細節——轉成元件或表格保留。
- 繁體中文（台灣用語），術語保留英文原名。

## 檢查

- 每頁完成後 `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/tech/bitcoin-core/<slug>` 必須是 200，且 HTML 不含 `Internal server error`。
- 最後對自己改過的檔案跑 `npx prettier --write`。
- 不要 commit、不要切 branch、不要跑 `npm run build` 或 `astro check`（其他人同時在改）。
- 只改分配給你的頁面（與你新增的 `Bc*` 元件）。共用元件（SeqFlow、ByteLayout、Steps、Compare、KeyFacts、RouteMath、Callout、TLDR、VizFrame）一律不改。
