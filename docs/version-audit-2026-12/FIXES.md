# Version-audit fixes (target: Bitcoin Core v32.1)

Ledgers with quoted note lines and sources: docs/version-audit-2026-12/{A,B,C,D}.md

## Stale

1. 2,500 legacy sigops limit is "29.1 起", not "30.0 起" (v29.0 policy.h lacks MAX_TX_LEGACY_SIGOPS, v29.1 has it; 29.1 release notes #32521). Files: sigops.astro (~:28, ~:84), standardness.astro (~:164), Bc2SigopsCalc.astro (~:117), and any other "30.0" mention of this limit (grep 2,500 / 2500 / MAX_TX_LEGACY_SIGOPS).
2. Private broadcast privacy claim — 31.2 reworded it to best-effort and marked it experimental (rn-31.2.md:68; v32.1 init.cpp:717-719 "EXPERIMENTAL … best-effort concealment of the transaction's origin"). tor.astro already correct. Fix transaction-broadcast.astro (~:132), rpc-network.astro (~:129), sybil-attack.astro (~:102): say each tx uses its own short-lived connection and the origin is concealed on a best-effort basis (31.2 起標為實驗性，非保證). Grep for other "看不到你的 IP" / "無法被連結" / "連不起來" claims about private broadcast.
3. transaction-broadcast.astro (~:137) "32.1 修正了…洩漏 IP" → "31.1 起修正了…" (rn-31.1.md:44 fixes it; the same v2→v1 retry fix is also listed in rn-32.1.md:70).
4. package-relay.astro (~:104-105) "子交易若有多個未確認父交易則不支援" contradicts 30.0 (rn-30.0.md:120): since 30.0 the child may have other unconfirmed parents already in the mempool, but only one missing parent is fetched/bumped at a time; still not reliable in adversarial conditions. Keep consistent with the caption at ~:100.

## Incomplete

5. version-bits.astro (~:24, ~:61): "Core 31.2、32.1 起" → "Core 30.4、31.2、32.1 起" (rn-30.4.md:43 BIP 323).
6. vsize deprecation (rn-32.1.md:162; v32.1 rpc/mempool.cpp:441-443): testmempoolaccept.astro (~:40 sample add "vsize_adjusted", "vsize_bip141" with a 32.1 note; ~:165 r["vsize"] → r["vsize_adjusted"]), Bc4PolicyCheck.astro (~:186 add the two fields), package-relay.astro (~:136-137 submitpackage sample "vsize" → "vsize_adjusted" — verify submitpackage's field names in v32.1 rpc/mempool.cpp before changing).
7. estimatesmartfee samples add "estimator": "block_policy" (rn-32.1.md:207; v32.1 rpc/fees.cpp:73,135-136): fee-estimation.astro (~:33), mempool.astro (~:242), fees.astro (~:74). rpc-network.astro already has it — match its format.
8. inv-message.astro (~:156): since 32.1 a new tx first goes into global queues (inbound/outbound), taken out by rate limit in mining order, then into each connection's to-announce set (rn-32.1.md:61; v32.1 net_processing.cpp:2473-2492, 2383). transaction-broadcast.astro already describes it — keep wording consistent.
9. standardness.astro (~:223-224) error-string cell: since 30.0 mempool script failures return mempool-script-verify-flag-failed whenever the standard flags are used, including consensus-invalid ones; before 30.0 it was mandatory-script-verify-flag-failed (consensus) or non-mandatory-script-verify-flag (standard only) (rn-30.0.md:238; v32.1 validation.cpp:2118-2121).
10. logging.astro (~:140, 檔案大小與輪替): add one line — 29.1 起 info 以上訊息每個原始碼位置每小時最多寫 1 MiB，超過的暫停寫入檔案（終端機不受影響），只要有任何位置被暫停，每一行開頭都會加上 [*]（更正：原寫「恢復後才加」，依 logging.cpp 與 29.1 發布說明修正）；-logratelimit=0 關閉；debug 類別不受限 (verify against v32.1 logging.h:66-68, logging.cpp:489-491). Also logging.astro (~:100) comment: 檔名、行號與函式名 if v32.1 prints the function.
11. block-validation.astro (~:133-139 並行 card): one clause — 32.1 起 -prevoutfetchthreads（預設 8、上限 16，0 關閉）平行預讀輸入的 prevout (rn-32.1.md:293; v32.1 init.cpp:533).
12. -txospenderindex (31.0, rn-31.0.md:221; cannot be used with pruning — v32.1 init.cpp:1035): txindex.astro (~:208-209 optional-index list), leveldb.astro (~:62 index list).
13. rpc-blockchain.astro (~:173-199 "哪些查詢需要額外索引" table): add row gettxspendingprevout (已確認的花費) | -txospenderindex（31.0 起）| 沒有索引時只查得到 mempool 裡的花費 (rn-31.0.md:154; v32.1 rpc/mempool.cpp:982).
