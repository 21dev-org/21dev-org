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

## 實例

[創世區塊](https://mempool.space/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f)的 nonce 是 2,083,236,893，區塊雜湊是 `000000000019d668…0a8ce26f`。其他欄位不動、nonce 加 1 再算一次，得到 `9b227a4a5daa0cba…71a41b1c`，和原本毫無關聯，也不符合難度要求。

一台 200 TH/s 的礦機試完 2^32 個 nonce 只要約 21.5 微秒。BIP 320 把區塊版本的 16 個位元讓給礦機變動，組合增加到 2^48 種，也只夠用約 1.4 秒。[高度 840,000](https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5) 的版本是 `0x2a5fe000`，扣掉版本位元固定的 `0x20000000`，剩下的 `0x0a5fe000` 全部落在這 16 個位元內。

## 常見誤解

「nonce 是隨機產生的」：挖礦時 nonce 通常是依序遞增，重點在於不重複，不在隨機。密碼學裡另有一種 nonce，例如 Schnorr 簽章用的秘密 nonce，那種必須無法預測、絕不能重複使用，否則私鑰會外洩，兩者不要混為一談。

## 規格與原始碼

欄位定義是 [`src/primitives/block.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/primitives/block.h) 的 `nNonce`；版本位元的用法見 [BIP 320](https://github.com/bitcoin/bips/blob/master/bip-0320.mediawiki)，草案 [BIP 323](https://github.com/bitcoin/bips/blob/master/bip-0323.mediawiki) 提議擴大到 24 個位元。

## 深入閱讀

- [區塊頭逐欄拆解](/tech/bitcoin-core/block-header/)
- [挖礦技術細節](/tech/bitcoin-core/mining/)
