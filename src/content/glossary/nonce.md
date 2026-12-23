---
term: Nonce
termEn: Nonce
short: Nonce 是區塊頭裡一個 32 位元的欄位，礦工不斷更換它的值來改變區塊雜湊，直到找到低於目標值的結果為止。
aliases: [隨機數]
category: mining
difficulty: intermediate
relatedTerms: [mining, hash, block, difficulty, proof-of-work]
---

Nonce 是「只用一次的數」（number used once）。區塊頭其他欄位固定時，礦工從 0 開始逐一嘗試 nonce，每換一個值就得到完全不同的雜湊。

32 位元只有約 43 億種可能，現代礦機每秒數百 TH 的速度，不到一毫秒就試完。所以礦工還會改變其他欄位：coinbase 交易裡的 extraNonce（改變 Merkle 根）、時間戳，以及區塊版本裡允許調整的位元（version rolling），重新得到一整批可試的組合。

## 常見誤解

「nonce 是隨機產生的」：挖礦時 nonce 通常是依序遞增，重點在於不重複，不在隨機。密碼學裡另有一種 nonce，例如 Schnorr 簽名用的秘密 nonce，那種必須無法預測、絕不能重複使用，否則私鑰會外洩，兩者不要混為一談。

## 深入閱讀

- [區塊頭逐欄拆解](/tech/bitcoin-core/block-header/)
- [挖礦技術細節](/tech/bitcoin-core/mining/)
