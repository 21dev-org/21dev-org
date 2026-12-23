---
title: '閃電網路怎麼讀：本站章節導覽與對應的 BOLT 規格'
description: '閃電網路的入門內容已整理在「學習 › 閃電網路」。這篇給一條閱讀順序，並把每個概念對應到站內頁面與 BOLT 規格編號，方便查原文。'
date: 2026-01-28
updatedDate: 2026-12-23
author: '21dev.org 編輯部'
tags: ['lightning', 'layer2', 'BOLT', '入門']
difficulty: 'beginner'
readingTime: 5
---

這篇原本是一篇閃電網路概論。同樣的內容，本站在[閃電網路概覽](/learn/lightning/basics/)寫得更完整，也附了可以操作的通道餘額圖，所以這裡不再重寫一次，改成一份導覽：先讀什麼、每個概念對應哪一頁、規格原文在哪一份 BOLT。

## 一段話摘要

閃電網路用一筆鏈上交易把資金鎖進雙方共同控制的 2-of-2 輸出，開成**支付通道**；之後每次付款只是雙方簽一份新的餘額分配（承諾交易），並交出舊狀態的撤銷秘密，任何一方都能隨時把最新狀態送上鏈。沒有直接通道的兩個人，可以經過別人的通道轉送，**HTLC** 讓每一跳都綁在同一個雜湊原像上，付款要嘛整條成功、要嘛整條退回。代價是：收款需要入站容量、要保持線上或委託瞭望塔、開關通道仍要付鏈上手續費。

## 建議的閱讀順序

1. [閃電網路概覽](/learn/lightning/basics/)：為什麼要把付款搬到鏈下、通道和網路的整體圖像、和鏈上付款的比較。
2. [支付通道原理](/learn/lightning/channels/)：承諾交易、撤銷秘密，以及廣播舊狀態為什麼會被懲罰。
3. [HTLC 入門](/learn/lightning/htlc/)：跨節點付款怎麼做到中間節點拿不走錢。
4. [路由入門](/learn/lightning/routing/)：付款方怎麼在本地的通道圖上找路，洋蔥加密怎麼讓每個節點只看到相鄰兩跳。
5. [發票格式（BOLT 11）](/learn/lightning/invoices/)：一張發票裡寫了什麼。
6. [閃電網路服務商（LSP）](/learn/lightning/lsp/)：行動錢包的通道和入站容量通常由誰提供。

讀完這六篇，想看協定細節，再進[閃電網路技術文件](/tech/lightning/)。

## 概念、站內頁面與規格對照

閃電網路的規格叫 BOLT（Basis of Lightning Technology），由多個獨立實作共同遵守，原文在 [lightning/bolts](https://github.com/lightning/bolts) 儲存庫。

| 概念                         | 站內頁面                                                                                         | 規格                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 名詞與整份規格的索引         | [BOLT 規範概覽](/tech/lightning/bolt-overview/)                                                  | [BOLT 0](https://github.com/lightning/bolts/blob/master/00-introduction.md)      |
| 開通道、更新狀態、協商關閉   | [通道開設流程](/tech/lightning/channel-opening/)、[協商關閉](/tech/lightning/cooperative-close/) | [BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)     |
| 承諾交易與 HTLC 的腳本       | [承諾交易](/tech/lightning/commitment-tx/)                                                       | [BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)      |
| 洋蔥路由                     | [洋蔥路由](/tech/lightning/bolt-onion/)                                                          | [BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md)     |
| 單方面關閉後的鏈上處理       | [強制關閉](/tech/lightning/force-close/)                                                         | [BOLT 5](https://github.com/lightning/bolts/blob/master/05-onchain.md)           |
| 節點與通道的公告（通道圖）   | [Gossip 協定](/tech/lightning/gossip/)                                                           | [BOLT 7](https://github.com/lightning/bolts/blob/master/07-routing-gossip.md)    |
| 發票                         | [發票格式](/tech/lightning/bolt-invoice/)                                                        | [BOLT 11](https://github.com/lightning/bolts/blob/master/11-payment-encoding.md) |
| 可重複使用的收款碼（Offers） | [BOLT 12 Offers](/tech/lightning/bolt12-offers/)                                                 | [BOLT 12](https://github.com/lightning/bolts/blob/master/12-offer-encoding.md)   |

瞭望塔與通道備份見[瞭望塔協定](/tech/lightning/watchtower-protocol/)與[通道備份](/tech/lightning/channel-backup/)。

## 這次刪掉的內容

舊版有幾句說法沒有來源，或只在特定條件下成立，已經拿掉：「毫秒級確認」「手續費通常不到 1 聰」「理論上每秒數百萬筆」。付款速度取決於路徑上每個節點更新通道狀態的時間，手續費由轉送節點各自設定，吞吐量也沒有一個可以引用的單一數字。鏈上容量的實際算法見[閃電網路概覽](/learn/lightning/basics/)的「鏈上付款的瓶頸」一節。舊版列出的錢包名單也一併移除，改為說明挑選時要看的條件（託管與否、誰開通道、怎麼備份）見概覽頁的「錢包有哪幾種」。

## 延伸閱讀與來源

- [lightning/bolts](https://github.com/lightning/bolts)：BOLT 規格原文
- Joseph Poon、Thaddeus Dryja，[The Bitcoin Lightning Network](https://lightning.network/lightning-network-paper.pdf)（論文 PDF）
- 本站：[閃電網路概覽](/learn/lightning/basics/)、[閃電網路技術文件](/tech/lightning/)、[《精通閃電網路》書籍頁](/books/mastering-lightning/)
