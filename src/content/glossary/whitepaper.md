---
term: 白皮書
termEn: Whitepaper
short: '比特幣白皮書是中本聰於 2008 年 10 月 31 日發表的九頁論文《Bitcoin: A Peer-to-Peer Electronic Cash System》，提出一套不需要可信第三方的點對點電子現金系統。'
aliases: [比特幣白皮書, Bitcoin Whitepaper]
category: basic
difficulty: beginner
relatedTerms: [bitcoin, genesis-block, proof-of-work, spv, satoshi-nakamoto]
---

白皮書發表在一個密碼學郵件論壇上，全文共 12 節。它要解決的問題是：沒有可信的第三方時，如何防止同一筆數位貨幣被花兩次。答案是把交易依序寫進以雜湊相連的區塊，再用工作量證明決定誰能出塊；誠實的算力佔多數時，攻擊者追上的機率隨確認數呈指數下降。

其他幾節也影響深遠：以 Merkle 樹壓縮舊交易、只下載區塊頭的簡化支付驗證（SPV），以及「公開交易、隱藏身分」的隱私模型。白皮書寫的是「最長鏈」，實作則是累積工作量最多的鏈。兩個月後的 2009 年 1 月 3 日，創世區塊誕生。

## 深入閱讀

- [比特幣與閃電網路白皮書](/books/whitepapers/)
- [比特幣歷史](/learn/basics/bitcoin-history/)
- [比特幣白皮書原文（PDF）](https://bitcoin.org/bitcoin.pdf)
