---
term: BOLT
termEn: Basis of Lightning Technology
short: BOLT 是閃電網路的協定規格文件系列，定義節點之間的訊息、交易格式、洋蔥路由、通道公告與發票編碼，讓不同實作能夠互通。
aliases: [BOLTs, 閃電網路規格]
category: lightning
difficulty: intermediate
relatedTerms: [lightning-network, invoice, bolt12, onion-routing, channel]
---

目前的規格依編號分工：BOLT 1 基本訊息、BOLT 2 通道的建立與關閉、BOLT 3 交易與腳本格式、BOLT 4 洋蔥路由、BOLT 5 鏈上交易處理、BOLT 7 節點與通道的公告、BOLT 8 加密傳輸、BOLT 9 功能旗標、BOLT 10 DNS 引導、BOLT 11 發票、BOLT 12 Offers。清單中沒有 BOLT 6。

LND、Core Lightning、Eclair、LDK 等實作都依循同一套 BOLT，所以不同軟體的節點可以互開通道、互相轉送付款。新功能通常先以功能旗標試行，取得多個實作支援後才併入規格；不屬於核心規格的可選擴充，則另以 bLIP 文件描述。

## 深入閱讀

- [BOLT 規範概覽](/tech/lightning/bolt-overview/)
