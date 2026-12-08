# Nostr 文件改寫規範（給改寫者）

目標：把 `src/pages/tech/nostr/*.astro` 的舊頁面改寫到新設計標準（評分標準見 `docs/DESIGN-REVIEW.md`）。

## 資料來源（固定版本）

- **唯一事實依據**：`nostr-protocol/nips` 在 commit `7b2b4633a305db26e8356bb5454a6c190ad6083e`（2026-12-02）的檔案。本機副本：`/private/tmp/claude-501/s/267854199369/scratchpad/nips/NN.md`（不在時：`https://raw.githubusercontent.com/nostr-protocol/nips/7b2b4633a305db26e8356bb5454a6c190ad6083e/NN.md`）。
- **各 NIP 狀態**：`docs/nostr-nip-status.md`（取自上述 commit 的 README）。標為 unrecommended 的 NIP，頁面保留，但 TLDR 第一點就說明「官方已不建議使用」與建議替代（例如 NIP-04 → NIP-17）。NIP-33 已改名「可定址事件」併入 NIP-01，頁面保留並說明。
- **非 NIP 頁面**（clients、relays、relay-setup、client-dev 等）：提到具體專案、軟體、網站時，要實際查證仍存在且描述正確，否則改為定性描述。
- **舊頁面的說法如果在 NIP 原文找不到，刪掉**，不要保留。數字、欄位名、kind 編號、標籤名一律以原文為準。

## 範本

先完整閱讀並模仿：`src/pages/tech/bitcoin-core/leaf-versions.astro`、`src/pages/tech/bitcoin-core/transaction-pinning.astro`、`src/pages/tech/lightning/payment-lifecycle.astro`。

## 每頁必須

1. Frontmatter 保留 `title`、`description`、`breadcrumbs`、`difficulty`、`readingTime`，可加 `tags`（如 `['NIP-44']`）。**不要寫 `prevPage`／`nextPage`**：上一頁／下一頁由 `src/data/nostr-order.ts` 統一產生。
2. 開頭 `<TLDR>`（Nostr 一律用預設的 quantum／紫色語氣，不傳 `tone`），三點 ①②③，每點一句。
3. **至少一張互動圖**，優先使用共用元件：
   - `NsEventAnatomy`（`@/components/doc/NsEventAnatomy.astro`）：定義某個 kind／標籤的 NIP 幾乎都該用它。傳 `kind`、`content`、`tags=[{ tag: [...], note: '說明' }]`；id 與簽章會在建置時用公開測試金鑰真實算出。
   - `SeqFlow`：客戶端、中繼器、簽署器、錢包之間的訊息往來（REQ／EVENT／EOSE、AUTH、NIP-46、NWC、zap 流程…）。
   - `ByteLayout`：二進位格式（NIP-44 payload、NIP-19 TLV、NIP-49 ncryptsec…）。Nostr 頁面一律傳 `tone="quantum"`。
   - `Steps`、`Compare`、`KeyFacts`、`Callout`（info / warning / success / danger / tip）取代舊的手刻卡片與彩色方塊。
   - 真的需要專門互動時，新增元件 `src/components/doc/Ns<批次><名稱>.astro`（只能新增，不能改共用元件）。比照 `NsEventAnatomy`：`VizFrame tone="quantum"`、`astro:page-load` 初始化、`dataset.ready` 防重複、`onTeardown` 清理、尊重 `prefersReducedMotion()`。
4. **密碼學、編碼一律用 `@/lib/nostr`**（`DEMO_SECRET_B`、`serializeEvent`、`eventId`、`kindClass`、`signEvent`、`verifyEvent`、`schnorrSign`/`schnorrVerify`、`nip19Encode`/`nip19Decode`、`parseTlv`、`bech32Encode`/`bech32Decode`、`DEMO_SECRET`）。不要自己再寫 bech32、SHA-256、Schnorr。需要的函式不在裡面，就在回報中說明，不要自行加到 lib。
5. **範例值**：需要第二個人（收件者、被引用的作者）時用 `DEMO_SECRET_B`（BIP-340 測試向量 #2），不要自己挑其他私鑰。id、pubkey、sig、npub 等要嘛用 `@/lib/nostr` 以 `DEMO_SECRET` 算出，要嘛明確寫成佔位符（`<32-bytes-hex>`）。看起來很真的假 hex 算事實錯誤。任何讓使用者輸入金鑰的互動，預設值用 `DEMO_SECRET`，**絕不要求輸入真的 nsec**，並提示不要貼上自己的私鑰。
6. **不要對外連線**：互動圖不可在執行時連中繼器、抓圖片或 API（例如舊 nip-30 的範例圖 404）。範例 URL 用 `example.com` 這類保留網域，且不要讓瀏覽器真的去載入。
7. 內文用乾淨的語意 HTML：`<h2>`、`<h3>`、`<p>`、`<ul>`、`<table>`，**不要**加 `class="text-2xl …"`。**禁止原始色票**（`text-purple-500`、`bg-green-500/10` 等），只用設計 token：`var(--text-*)`、`var(--accent-ink)`、`var(--quantum-ink)`、`var(--ok-ink)`、`var(--danger-ink)`、`var(--border-*)`。小字的成功／錯誤色用 `--ok-ink`／`--danger-ink`。
8. 文字精簡，重點靠圖。每頁 4–6 個 `<h2>`。結尾「延伸閱讀」列 2–4 個站內相關頁（必須存在）。

## 互動圖的規則（Bitcoin Core 審查學到的）

- 用 `hidden` 屬性隱藏元素即可（全站已讓 `hidden` 在互動圖內一律生效），不要再自己加 `display` 類別去對抗它。
- `<textarea>` 的初始值不要依賴標籤內的文字（prettier 會加換行），在初始化時從 `data-*` 屬性設定 `value`。

- `SeqFlow` 使用 `fail`／`secret`／`onchain` 任一 kind，**必須**傳 `legend` 說明這張圖裡顏色的意思，而且要誠實：`secret` 只放在真的帶有秘密（私鑰、共享秘密、明文私訊）的步驟。
- 步驟順序與角色必須「照圖真的做得到」：誰送給誰、先後次序要能成立。
- 文字輸入要驗證：空值、亂碼、超長、錯誤大小寫、錯誤校驗碼都要有清楚的錯誤訊息（`@/lib/validate` 的 `reflect` 設定 `aria-invalid`），不要默默修正。
- 觸控目標至少 40px；寬表格放在可橫向捲動的容器內；375px 不可撐破頁面。

## 範本頁（試改後審查通過，照著做）

- `nip-19`、`nip-44`：每個說法都能追到 NIP 原文行號；範例在建置時算出；ByteLayout 直接展示 NIP 的測試向量；圖說誠實說明限制（例如「這裡沒有實作 ChaCha20」）。
- `nip-40`：內容很少的 NIP 長這樣——一張事件解剖圖、一個 Callout、兩段短清單。
- `nip-01`：事件解剖圖、kind 分類器、客戶端↔中繼器的 SeqFlow。

**不要照做的地方（審查發現）：**

- kind 1 的回覆與引用一律依 NIP-10 帶標記：`["e", <id>, <relay>, "root"|"reply", <pubkey>]`。NIP-01 的通用 `e` 形式不適用於 kind 1；NIP-10、18、25、27 的範例要特別注意。
- 規格同時寫 SHOULD 與 MAY 時，兩邊都要寫出來，不能只寫寬鬆的那邊。
- 行為取決於時間或事件之間關係的 NIP（例如 NIP-09 刪除、NIP-13 工作量證明、NIP-40 過期），除了事件解剖圖，最好再加一個小檢查器（輸入時間／難度，看結果）。
- `naddr` 只用於可定址（30000–39999）或可取代事件；一般事件用 `nevent`。

## 回報（每位改寫者）

1. 每頁一份「宣稱 → 出處」帳本：頁面上每個具體事實（kind 編號、標籤、欄位、數字、流程）對應到 `NN.md:行號`，寫進 `/private/tmp/claude-501/s/267854199369/scratchpad/ns/<批次>-ledger.md`。
2. 回報：改了哪些頁、新增哪些元件、哪些舊內容因查無出處被刪除、哪些 lib 功能不足。

## 檢查

- 每頁 `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/tech/nostr/<slug>` 必須 200，HTML 不含 `Internal server error`。
- 在內建瀏覽器（自己的分頁，結束時關掉）看 1366 與 375 寬、深淺兩種主題，逐一操作每張互動圖。
- 結束前對改過的檔案跑 `npx prettier --write`、`npm run lint`（0 errors）、`npx astro check`（0 errors）。
- 不要 commit、不要切 branch、不要跑 `npm run build`。只改分配給你的頁面與你新增的 `Ns*` 元件。
