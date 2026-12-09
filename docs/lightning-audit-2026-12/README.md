# Lightning 規格稽核（2026-12）

固定版本：BOLTs `191462825ae341f0a27098765c075f01ca9bc6c2`（2026-10-19，含 `bolt-simple-taproot.md`）、bLIPs `ca04f374`（2026-07-17）、LUDs `913c49e5`（2026-08-06）。

1. **機械比對**（腳本，全部相符）：146 個訊息類型、25 個功能位元、22 個失敗代碼、BOLT 11 的 11 個欄位代號、BOLT 12 的 39 個 TLV 類型。
2. **步驟圖顏色**：依 `docs/SEQFLOW-COLOUR-RULES.md` 稽核 77 頁、83 張圖，補齊圖例。
3. **逐條稽核**（[A](A.md) BOLT 1/2/9/10、[B](B.md) BOLT 3/5、[C](C.md) BOLT 4/7/8、[D](D.md) BOLT 11/12＋bLIP＋LUD、[E](E.md) 不受 BOLT 管轄的 22 頁）：約 1,580 個說法、約 1,490 個正確，問題 93 列（部分重複）。修正規則見 [FIX-BRIEF.md](FIX-BRIEF.md)。

Taproot 通道狀態的統一寫法：「已以擴充規格文件（`bolt-simple-taproot.md`，尚未編號）併入 BOLT repo；功能位元 80/81（BOLT 9 尚未列出；舊實驗版 180/181）；目前只能開未公告通道」。
