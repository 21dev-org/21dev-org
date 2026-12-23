---
title: 'Bitcoin Core 32.1 發布：節點營運者要注意的變更'
description: '32.1 是 32.x 的第一個正式發布版，32.0 打了標籤但沒有發布。這篇依官方發行說明與安全公告，按已公開的漏洞、連線、RPC 伺服器、索引、錢包與挖礦整理節點營運者升級時要檢查的設定與預設值變更。'
date: 2026-12-23
author: '21dev.org 編輯部'
tags: ['bitcoin-core', '全節點', '節點營運', '升級']
difficulty: 'intermediate'
readingTime: 9
---

Bitcoin Core 32.1 在 2026 年 10 月 27 日發布（日期依 [bitcoincore.org 發布頁](https://bitcoincore.org/en/releases/32.1/)）。這篇是給已經在跑節點的人看的升級清單：哪些預設值變了、哪些設定會被拒絕、哪些檔案要重建。內容全部出自 [32.1 發行說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-32.1.md)，括號裡的編號是 bitcoin/bitcoin 的 PR。寫程式呼叫 RPC 的人要注意的欄位變更（PSBT 版本 2、`vsize` 拆成兩個欄位、`getdeploymentinfo` 拿掉 `taproot` 等），已整理在[2026 年下半年的比特幣協定動態](/blog/protocol-notes-2026-12/)，這裡只在跟營運有關時提到。

## 為什麼沒有 32.0

發行說明第一段只寫了一句：因為最後一刻的問題，32.0 雖然打了標籤，卻從未完整公告或發布。說明裡沒有交代是什麼問題，本文也不推測。對營運者來說，32.x 系列要裝的就是 32.1。

## 為什麼該升級：已公開的 7 個漏洞

32.1 發布後，官方在 10 月 28 日到 11 月 20 日之間公開了 7 個漏洞的細節（[安全公告列表](https://bitcoincore.org/en/security-advisories/)，核對日期 2026 年 12 月 23 日）。前四個由 32.1 修正，後三個早在 30.0 就修好，等 29.x 結束支援後才公開。

| 漏洞                                                                                | 嚴重度 | 影響                                                                                                       | 修正版本                              |
| ----------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [CVE-2026-117350](https://bitcoincore.org/en/2026/10/28/disclose-tcp-oom/)          | 中     | 惡意對等節點可用 TCP 緊急資料讓 Windows、macOS 或 BSD 節點耗盡記憶體；Linux 不受影響                       | 29.5、30.4、31.2、32.1                |
| [CVE-2026-117349](https://bitcoincore.org/en/2026/10/28/disclose-fpausesend-oom/)   | 中     | 假裝不支援 BIP 31 的對等節點，可讓待送佇列緩慢但無上限地成長                                               | 29.5、30.4、31.2、32.1                |
| [CVE-2026-117348](https://bitcoincore.org/en/2026/11/20/disclose-orphan-inv-stall/) | 中     | 重複宣告同一筆孤兒交易，讓節點暫時無法處理區塊與交易；影響 29.0 起的版本                                   | 30.5、31.3、32.1（29.x 不會修）       |
| [CVE-2026-117346](https://bitcoincore.org/en/2026/10/28/disclose-undo-overflow/)    | 低     | 復原檔（`rev*.dat`）過大時溢位，在 64 位元系統上難以實際利用；32 位元系統與把區塊存在 FAT32 的節點仍受影響 | 29.5、30.4、31.2、32.1（64 位元系統） |
| [CVE-2025-62861](https://bitcoincore.org/en/2026/11/10/disclose-cve-2025-62861/)    | 高     | 鏈重組時 TRUC 的 sibling eviction 造成記憶池不一致，礦工無法產生區塊範本；影響 28.0–28.2 與 29.0–29.1      | 30.0                                  |
| [CVE-2025-62859](https://bitcoincore.org/en/2026/11/10/disclose-cve-2025-62859/)    | 中     | 惡意對等節點可在某些條件下拖住區塊處理                                                                     | 29.2、30.0                            |
| [CVE-2025-62860](https://bitcoincore.org/en/2026/11/10/disclose-cve-2025-62860/)    | 中     | `-whitelist` 設成 IP 範圍時，經本機 Tor 進來的連線可能一併取得白名單權限                                   | 28.3、29.2、30.0                      |

如果暫時不想換到 32.x，至少要升到 **30.5 或 31.3**，這兩版才包含上表的全部修正。

## 升級之前

- **生命週期**：32.1 發布後，29.x 與更舊的版本進入「End of Life」，不再收到更新。還在 29.x 的節點，要升到仍受維護的版本。
- **支援的作業系統**：Linux 核心 3.17、macOS 14、Windows 10（1903 版）或更新。
- **升級步驟**：先關閉舊版，等它完全停止（有時要幾分鐘），再執行安裝程式（Windows）、複製 `/Applications/Bitcoin-Qt`（macOS），或在 Linux 上複製 **`bin/` 與 `libexec/` 兩個目錄**；[31.0 的說明](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-31.0.md)在 Linux 上只要求複製 `bitcoind`／`bitcoin-qt`，這一版多了 `libexec/`。下載後的驗證步驟見[2026 年架設比特幣全節點指南](/blog/bitcoin-node-2026/)。

## 連線與轉發

- **`-maxconnections` 預設從 125 提高到 200**（#28463）。多出的入站空間是給[只轉發區塊的連線](/tech/bitcoin-core/block-relay-only/)；新選項 `-inboundrelaypercent`（0 到 100，預設 50）限制轉發交易的對等節點最多占入站連線的一半，自動建立的出站連線數不變。自己設過 `-maxconnections` 的值不會被改，但這個比例照樣生效；要完全回到舊行為，設定 `-maxconnections=125 -inboundrelaypercent=100`。超過 2,000 的值會被限制並發出警告（#35919）。
- **交易轉發改用全域限速**（#34628）：原本按每個對等節點各自限速，改成一個全域的待送佇列。預設仍是每秒 14 筆（出站對等節點乘以 2.5），可用 `-txsendrate` 調整；另外加了每 10 分鐘 12 MB 交易的頻寬上限。佇列大小與限速狀態可以從 `getnetworkinfo` 查。
- **Tor**：節點自動建立的洋蔥服務，在 Tor 常駐程式支援時會啟用 PoW 防禦（#33414）。Tor 的設定見[技術 › Tor](/tech/bitcoin-core/tor/)。
- **I2P**：I2P 網路正在淘汰舊的 ElGamal（type 0）加密，bitcoind 最晚在 v34 移除支援（#35696）。早於 26.1 的版本會越來越只能連到舊式節點。
- **CJDNS**：專案正在討論是否移除 [CJDNS](/tech/bitcoin-core/cjdns/) 支援，理由是自 23.0 加入以來採用的節點很少（#36202）。有在用的人可以留意後續。
- **`-privatebroadcast`**：修正了 v2 傳輸失敗退回 v1 時可能不經 Tor、直接以 IPv4／IPv6 連線而洩漏 IP 位址的問題（#35410）；私密廣播佇列上限 10,000 筆（#35406），每筆交易最多嘗試送出 1,000 次（#35680）。

## RPC 伺服器

- **libevent 換成自己的 HTTP 伺服器**（#35182）。行為更貼近 RFC：標頭上限 8,192 位元組、拒絕欄位名稱含空白的標頭、拒絕「line folding」、多個值不同的 `Content-Length` 一律拒絕。自己寫的 RPC 客戶端或反向代理若送出不標準的標頭，升級後可能開始失敗。
- **新選項 `-rpcmaxconnections`（預設 16）** 限制同時連線的 HTTP 客戶端數，節點也會嘗試替 HTTP 伺服器預留檔案描述元。
- 不在 `-rpcallowip`（預設只有 localhost）允許範圍內的位址，現在會被直接斷線，不再收到 `403 Forbidden`（#35592）。監控腳本若靠 403 判斷權限問題，要改。
- `libevent` 日誌類別移除，`-debug=libevent` 只會發出棄用警告並被忽略，之後的版本會變成錯誤。新增 `mining` 類別：`CreateNewBlock(): block weight: ...` 這行改成只在 `-debug=mining` 時記錄。

RPC 的安全設定見[技術 › 節點安全](/tech/bitcoin-core/node-security/)。

## 驗證與索引

- **平行預取**（#35295）：連接區塊時，可以從 chainstate 資料庫平行預先讀取輸入的前序輸出。新選項 `-prevoutfetchthreads` 預設 8 個執行緒、最多 16 個，設為 0 停用。
- **`-txindex` 變小**（#35531）：完整重建後的[交易索引](/tech/bitcoin-core/txindex/)不到原本的一半。既有索引照常可用，但不重建就不會省空間。重建方式是停止節點、刪除 `<datadir>/indexes/txindex`、重新啟動，視硬體需要最多數小時，進度用 `getindexinfo` 查。**重建後舊版讀不了**，降級時會再用舊格式重建一次；要永久降級，先刪掉這個目錄，因為舊版不會回收新格式占用的空間。
- **`-txospenderindex` 也變小**（#35634、#35568），既有索引相容；要回收升級前資料的空間，同樣是刪除 `<datadir>/indexes/txospenderindex/` 後重建。
- **手續費估算的檔案位置**（#34075）：區塊估算器的資料改存 `fees/block_policy_estimates.dat`，啟動時會把舊的 `fee_estimates.dat` 搬過去；新的記憶池估算器存在 `fees/mempool_policy_estimator.dat`。備份或容器掛載點若寫死了舊路徑，要更新。

## 錢包

- **`-walletnotify` 與錢包名稱**（#36048）：在非 Windows 系統上，如果設定了 `-walletnotify`，已通過驗證、且有權建立錢包的 RPC 呼叫者，可以在錢包名稱裡放入正規表示式的替換字元，讓節點以節點行程的帳號執行任意指令。32.1 改為照字面代入錢包名稱。本站的建議是：同時符合「非 Windows、有開 `-walletnotify`、節點管理者以外也有人能透過 RPC 建立錢包」的節點，優先安排升級。
- 錢包名稱不能再是含 `..`、`.` 的相對路徑或 `/`（#34544），依賴這種寫法的要改用絕對路徑。
- `-walletrbf` 標為棄用，下一版移除（#34917）；`removeprunedfunds` 也棄用，要繼續用得加 `-deprecatedrpc=removeprunedfunds`（#35605）。
- 新 RPC `exportwatchonlywallet` 從描述式錢包匯出不含私鑰的[觀察錢包](/tech/bitcoin-core/watchonly/)檔，另一台節點用 `restorewallet` 匯入（#32489）。
- `getbalances` 的 `mine` 底下新增 `nonmempool`，列出不在記憶池裡的錢包交易造成的淨餘額變化（一定是負值，且通常高估），避免餘額看起來憑空少了一塊（#33671）。

## 挖礦與其他

- `-blockmaxweight` 小於 `-blockreservedweight` 時，啟動會直接被拒絕，不再默默調整（#33966）。
- `bitcoin-cli -addrinfo` 改成回傳全部已知位址，並要求節點是 v26.0 以上（#26988）。
- 新 RPC `exportasmap` 把建置時內嵌的 ASMap 資料寫成檔案（#33920）；`getnetworkinfo` 在啟用 `-asmap` 時回報 `asmap_version`，可以和 [asmap-data](https://github.com/bitcoin-core/asmap-data) 倉庫公布的雜湊比對（#36249）。原理見[技術 › ASMap](/tech/bitcoin-core/asmap/)。
- 下一個主要版本計畫在 clang-cl 支援就緒後，停止支援在 Windows 上用 MSVC 建置（[#36153](https://github.com/bitcoin/bitcoin/issues/36153)）。

## 一份最短的檢查表

1. 還在 29.x、30.4 以下或 31.2 以下的，先升級：上表的漏洞已經公開。
2. 確認升級時 Linux 的 `bin/` 與 `libexec/` 都換了。
3. 有自訂 `-maxconnections` 的，決定要不要一併設定 `-inboundrelaypercent`。
4. 有 RPC 客戶端、反向代理或監控腳本的，測試新的 HTTP 伺服器與 `-rpcallowip` 斷線行為。
5. 非 Windows、開了 `-walletnotify`、且不只管理者能透過 RPC 建立錢包的，優先升級。
6. 有 `-txindex` 的，挑個空檔重建以回收空間；記得重建後若降級，舊版會再用舊格式重建一次。

## 資料來源

- [Bitcoin Core 32.1 發布頁](https://bitcoincore.org/en/releases/32.1/)（發布日期 2026-10-27）
- [release-notes-32.1.md](https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-32.1.md)
- [bitcoin/bitcoin#28463](https://github.com/bitcoin/bitcoin/pull/28463)（入站連線容量）、[#34628](https://github.com/bitcoin/bitcoin/pull/34628)（交易轉發限速）、[#35182](https://github.com/bitcoin/bitcoin/pull/35182)（HTTP 伺服器）、[#35531](https://github.com/bitcoin/bitcoin/pull/35531)（txindex）、[#36048](https://github.com/bitcoin/bitcoin/pull/36048)（`-walletnotify`）
- [Bitcoin Core 安全公告與揭露政策](https://bitcoincore.org/en/security-advisories/)
