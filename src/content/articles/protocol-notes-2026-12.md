---
title: '2026 年下半年的比特幣協定動態'
description: '給開發者的整理：Bitcoin Core 32.1 與 31.x 維護版要注意的設定與 RPC 變更、BIP-360 P2MR 從 0.12.0 到 0.13.0 的來回、BIP-352 新增的掃描條件，以及 BOLT 11、BOLT 12 與 NIP-47 在下半年合併的規格修改。每一項都附原始出處。'
date: 2026-12-23
author: '21dev.org 編輯部'
tags: ['bitcoin-core', 'bip', '閃電網路', 'nostr', '開發']
difficulty: 'intermediate'
readingTime: 10
---

這篇整理 2026 年 7 月到 12 月之間，Bitcoin Core、BIP、閃電網路 BOLT 與 Nostr NIP 裡實際發布或合併的變更，只收有原始出處可以對照的項目。Bitcoin Core 的日期是 bitcoincore.org 發布頁上的日期，規格的日期是 BIP 本身的 Changelog 或 GitHub 上的合併日（UTC）。核對日期為 2026 年 12 月 23 日；規格仍在修改中的項目，以當天的版本為準。

## 先補兩件上半年的事

下半年的幾項變更建立在這兩件事上，所以先交代。

### Bitcoin Core 31.0（2026-04-19）：cluster mempool

31.0 重寫了記憶池（「cluster mempool」）。原本的祖先／後代數量與大小限制取消，改為限制「叢集」：彼此有父子關係的未確認交易算同一個叢集，預設最多 64 筆、虛擬大小最多 101 kB。RBF 改成替換後整個記憶池的手續費率圖必須嚴格變好才接受，CPFP carve-out 也移除了，需要類似功能的合約協定應改用 TRUC 交易與 sibling eviction。原理見[技術 › Cluster Mempool](/tech/bitcoin-core/cluster-mempool/)。

同一版把偵測到至少 4,096 MiB 記憶體的系統上的 `-dbcache` 預設值從 450 MiB 提高到 1,024 MiB。發行說明特別提醒，在容器裡偵測到的記憶體可能比實際可用的多，因此有記憶體不足的風險；要維持舊行為就設定 `-dbcache=450`。

### BIP-361（2026-04-17 修改）：Phase B 改為救援協定

BIP-361 在 2026-04-17 的修改改寫了 Phase B：原本是在預定高度之後，用 ECDSA／Schnorr 的花費一律無效，另有一個「待研究」的 Phase C 用來找回資金；修改後 Phase C 刪除，Phase B 改為收緊 ECDSA／Schnorr 的驗證條件，要求這類花費另外滿足一個量子安全的「救援協定」。BIP 舉了 BIP-32 強化衍生與 ZK-STARK 證明等方向，但**沒有規範具體機制**。時程不變：Phase A 在啟用後 160,000 個區塊（約 3 年），Phase B 在 Phase A 之後 2 年。BIP-361 的狀態是 Draft，類型是 Informational。各階段的整理見 [BIP-361](/bips/bip-0361/)。

## Bitcoin Core

### 31.x 維護版：`-privatebroadcast` 的修正

31.0 新增的 `-privatebroadcast` 讓 `sendrawtransaction` 只經由 Tor 或 I2P 廣播交易。31.1（2026-07-08）修正了它在某些情況下改走明網連線、洩漏 IP 位址的問題；31.2（2026-10-28）把這個功能標為實驗性（#36309），並把尚未從網路回傳的私密廣播佇列上限定為 10,000 筆。31.2 也依 BIP-323 不再把 nVersion 的第 5 到 28 位元當成軟分叉訊號。31.3（2026-11-20）只有一項網路處理的修改（#35878）。還在 31.0 上使用 `-privatebroadcast` 的節點，應升到 31.1 以上。

### 32.1（2026-10-27）

32.0 打了標籤，但因為最後一刻發現的問題沒有正式發布，直接由 32.1 發布。安裝與驗證步驟見[2026 年架設比特幣全節點指南](/blog/bitcoin-node-2026/)。節點營運者要注意的變更：

- **連線數**：`-maxconnections` 預設從 125 提高到 200，多出的入站空間給只轉發區塊的對等節點。新選項 `-inboundrelaypercent`（預設 50）限制會轉發交易的對等節點最多占入站連線的一半。自己設定過 `-maxconnections` 的值不會被改，但這個入站上限照樣適用；要回到舊行為，設定 `-maxconnections=125 -inboundrelaypercent=100`。超過 2,000 的值會被限制並發出警告。
- **錢包 RBF**：`-walletrbf` 已標為棄用，下一版移除；圖形介面「傳送」分頁裡啟用 RBF 的勾選框也拿掉了。
- **RPC 伺服器**：libevent 換成自己實作的 HTTP 伺服器，對標頭大小（8,192 位元組）、重複的 `Content-Length` 等邊界情況更嚴格。新選項 `-rpcmaxconnections`（預設 16）限制同時連線的 HTTP 客戶端數；不在 `-rpcallowip` 允許範圍內的地址會直接斷線，不再回傳 `403 Forbidden`。
- **`-walletnotify`**：在非 Windows 系統上，設定了 `-walletnotify` 時，有權建立錢包的 RPC 呼叫者可以用特製的錢包名稱，以節點行程的帳號執行任意指令；32.1 改成照字面處理錢包名稱（#36048）。
- **`-txindex`**：重建後的交易索引不到原本的一半大小，但舊版讀不了新格式。不重建就不會省下空間。

寫程式呼叫 RPC 的開發者要注意的變更：

- **PSBT 預設版本 2**：`createpsbt`、`walletcreatefundedpsbt`、`converttopsbt` 與 `psbtbumpfee` 預設產生版本 2 的 PSBT，可以用新的 `psbt_version` 參數指定版本。版本 2 的格式定義在 [BIP-370](https://github.com/bitcoin/bips/blob/master/bip-0370.mediawiki)；PSBT 的基本流程見[技術 › PSBT](/tech/bitcoin-core/psbt/)。串接其他工具時，要確認對方支援版本 2。
- **`getdeploymentinfo` 不再有 `taproot`**：要偵測 Taproot，改為假設它一律啟用，或檢查 `script_flags` 裡有沒有 `TAPROOT`。
- **`vsize` 棄用**：記憶池相關 RPC 回傳的 `vsize` 其實一直是依 sigops 調整過的大小，不是 BIP-141 的虛擬大小。新欄位 `vsize_adjusted` 與 `vsize_bip141` 分別對應這兩者。
- **手續費估算**：`estimatesmartfee` 現在同時用原本的區塊估算器與新的記憶池估算器，回傳兩者中較低的值；要舊行為，在 `options` 傳 `fee_rate_estimator: "block_policy"`。
- **欄位移除**：記憶池 RPC 不再回傳 `bip125-replaceable`，`getmempoolinfo` 不再回傳 `fullrbf`，除非以 `-deprecatedrpc=bip125` 或 `-deprecatedrpc=fullrbf` 啟動。
- **新 RPC**：`getopenrpcinfo` 回傳機器可讀、OpenRPC 1.4.1 格式的 RPC 描述，含參數與回傳結構。

## BIP

### BIP-360（P2MR）：0.13.0 恢復深度 0 的腳本執行

P2MR 是拿掉 key path、只保留腳本樹的 SegWit 版本 2 輸出（主網地址以 `bc1z` 開頭），狀態仍是 Draft。0.12.0（2026-06-18）曾把深度 0 的腳本樹（只有一片葉子）改成任何人可花費，理由是這種樹的見證比較小，可能誘使協定只用單一葉子、放棄合作花費路徑，削弱 Taproot 式的隱私誘因。0.13.0（2026-12-04）撤回這條規則，深度 0 的葉子照常執行腳本；BIP 註明錢包與轉發政策可以不鼓勵這種用法，但不影響共識有效性。照 0.12.x 寫的實作要更新：正向測試向量改成帶簽章的深度 0 花費，舊的不帶簽章見證變成無效案例。見 [BIP-360](/bips/bip-0360/)。

### BIP-352（靜默支付）：新增測試向量與掃描條件

1.1.2（2026-10-25）加入「帶 annex 的 Taproot key path 花費」測試向量，1.1.3（2026-10-28）加入兩組經過變造的 P2PKH 輸入的公鑰擷取向量。2026-11-05 合併的修改（沒有另升版本號）在必須掃描的條件裡加上第一條：交易必須共識有效。掃描演算法本來就假設這一點，測試向量也不含共識無效的交易，現在明文寫進規格。另外要留意，v0 規則不掃描花費 SegWit 版本大於 1 的輸出的交易，而 P2MR 用的是版本 2。原理見[學習 › 靜默支付](/learn/advanced/silent-payments/)，規格整理見 [BIP-352](/bips/bip-0352/)。

BIP-353（DNS 付款指示）下半年只有一處錯字修正，規格內容沒有改變。

## 閃電網路 BOLT

### BOLT 12：payer proof（2026-07-27，#1346）

一般的閃電付款證明（`payment_hash` 的原像）只能證明發票被付過，不能證明是誰付的；原像一旦公開，任何人都能宣稱自己付了款。BOLT 12 新增的 payer proof（人類可讀前綴 `lnp`）以發票的 TLV 串流為基礎，不能包含 `invreq_metadata`，其他欄位可以為了隱私省略，只留下驗證收款節點簽章所需的 Merkle 雜湊。證明本身再用請求發票時的 `invreq_payer_id` 簽章，因此只有當初請求發票、持有那把私鑰的一方做得出來。規格附了 `bolt12/payer-proof-test.json` 測試向量。Offers 的流程見[技術 › BOLT 12 Offers](/tech/lightning/bolt12-offers/)。

### BOLT 11：發票必須剛好一個 `p` 與一個 `s`（2026-10-19，#1357）

舊規則是付款方「SHOULD」使用第一個 `p` 欄位當付款雜湊，因此同一張簽過的發票，不同元件可能各取不同的付款雜湊。現在讀取方必須拒絕不是剛好一個 `p` 欄位與剛好一個 `s` 欄位的發票，付款方也必須使用那個 `p` 欄位。自己寫發票解析器的實作，要把重複或缺少 `p`、`s` 的發票當成錯誤。發票的欄位結構見[技術 › BOLT 11 發票](/tech/lightning/bolt-invoice/)。

## Nostr NIP

### NIP-47（Nostr Wallet Connect）：核心規格精簡（2026-08-01，#2419）

NIP-47 只保留三種事件（info 13194、request 23194、response 23195）與五個指令：`pay_invoice`、`make_invoice`、`lookup_invoice`、`get_balance`、`get_info`。`pay_keysend`、`list_transactions`、hold invoice 的三個指令，以及通知事件（kind 23196／23197），都從 NIP 本文移除；NIP 改為指向 [nostr-wallet-connect/nwc](https://github.com/nostr-wallet-connect/nwc) 倉庫裡的選用擴充規格。錢包服務支援哪些擴充，用 info 事件的 `extensions` 標籤列出。依賴通知或 `list_transactions` 的客戶端，不能再只照 NIP-47 本文實作。見 [NIP-47](/tech/nostr/nip-47/)。

## 資料來源

- Bitcoin Core 發布頁：[31.0](https://bitcoincore.org/en/releases/31.0/)、[31.1](https://bitcoincore.org/en/releases/31.1/)、[31.2](https://bitcoincore.org/en/releases/31.2/)、[31.3](https://bitcoincore.org/en/releases/31.3/)、[32.1](https://bitcoincore.org/en/releases/32.1/)
- Bitcoin Core 發行說明原文：[release-notes-31.0.md](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)、[release-notes-32.1.md](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-32.1.md)
- [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)（Changelog）與[修改紀錄](https://github.com/bitcoin/bips/commits/master/bip-0360.mediawiki)
- [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) 與 2026-04-17 的修改 [ab2ebe2c](https://github.com/bitcoin/bips/commit/ab2ebe2c)
- [BIP-352](https://github.com/bitcoin/bips/blob/master/bip-0352.mediawiki)（Changelog）與掃描條件的修改 [bbb2794d](https://github.com/bitcoin/bips/commit/bbb2794d)；[BIP-353](https://github.com/bitcoin/bips/blob/master/bip-0353.mediawiki)；[BIP-323](https://github.com/bitcoin/bips/blob/master/bip-0323.mediawiki)；[BIP-370](https://github.com/bitcoin/bips/blob/master/bip-0370.mediawiki)
- BOLT：[lightning/bolts#1346](https://github.com/lightning/bolts/pull/1346)（payer proof）、[lightning/bolts#1357](https://github.com/lightning/bolts/pull/1357)（BOLT 11 的 `p`／`s` 欄位）、[12-offer-encoding.md](https://github.com/lightning/bolts/blob/master/12-offer-encoding.md)、[11-payment-encoding.md](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md)
- NIP：[nostr-protocol/nips#2419](https://github.com/nostr-protocol/nips/pull/2419)、[47.md](https://github.com/nostr-protocol/nips/blob/master/47.md)
