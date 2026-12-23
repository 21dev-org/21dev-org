---
term: 洋蔥路由
termEn: Onion Routing
short: 洋蔥路由是閃電網路傳遞付款指示的加密方式，付款方把每一跳的指示層層加密，每個節點只解得開自己那層，只知道上一跳與下一跳。
aliases: [Onion Routing, Sphinx, 洋蔥封包, Onion Packet]
category: lightning
difficulty: advanced
relatedTerms: [routing, lightning-network, htlc, bolt]
---

BOLT 4 採用 Sphinx 封包格式。付款方為每一跳與該節點的公鑰做 ECDH，推導出各層的加密金鑰，再由最後一跳往前逐層包起來。每個節點剝掉一層，讀出要轉給誰、轉多少、時間鎖多長，再把剩下的封包往下傳。封包中存放各跳資料的欄位合計固定為 1300 位元組，未用到的部分以亂數填滿，節點無法從長度判斷自己在路徑的哪個位置、離收款方多遠。

付款失敗時，出錯的節點把錯誤訊息加密後沿原路送回，只有付款方解得開。洋蔥路由保護的是路徑資訊，但同一筆 HTLC 付款的所有跳都使用相同的付款雜湊，串通的節點仍可藉此關聯，這是 PTLC 想解決的問題。

## 實例

BOLT 4 的[測試向量](https://github.com/lightning/bolts/blob/master/bolt04/onion-test.json)有 5 跳，各跳的資料長 19、83、19、19、275 位元組，每跳再附 32 位元組的 HMAC，合計 575 位元組。欄位固定是 1,300 位元組，所以有 725 位元組是填充。整個封包固定為 1,366 位元組：版本 1、臨時公鑰 33、各跳資料 1,300、HMAC 32。

第一跳解開後讀到 `1202023a98040205dc06080000000000000001`：轉發 15,000 毫聰（`3a98`）、時間鎖高度 1500（`05dc`）、下一條通道的編號是 1。後面還有四跳這件事，它無從得知。

## 常見誤解

「閃電網路的洋蔥路由就是 Tor」：兩者原理相近，保護的東西不同。BOLT 4 的洋蔥隱藏付款路徑，直接相連的節點仍看得到你的 IP 位址；想隱藏 IP 位址，要另外讓節點透過 Tor 連線。

## 規格與原始碼

封包格式、金鑰推導與錯誤回傳都在 [BOLT 4](https://github.com/lightning/bolts/blob/master/04-onion-routing.md)。

## 深入閱讀

- [洋蔥路由](/tech/lightning/bolt-onion/)
- [Sphinx 洋蔥封包](/tech/lightning/sphinx/)
