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

## 深入閱讀

- [洋蔥路由](/tech/lightning/bolt-onion/)
- [Sphinx 洋蔥封包](/tech/lightning/sphinx/)
