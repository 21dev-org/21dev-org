---
term: 雙花
termEn: Double Spend
short: 雙花是把同一筆 UTXO 花費兩次的企圖，區塊鏈保證最終只有一筆花費被寫入，風險在於收款時那筆是否已被確認。
aliases: [雙重支付, Double Spending]
category: security
difficulty: beginner
relatedTerms: [confirmation, consensus, transaction, rbf, utxo, 51-attack, reorg]
---

數位資料可以任意複製，數位貨幣最基本的問題就是如何防止同一筆錢被花兩次。比特幣的做法是：每個 UTXO 只能被花一次，全網節點依同一條鏈的順序決定哪一筆花費有效，衝突的另一筆會被拒絕。

實務上的雙花風險分兩種。未確認的交易可以被付更高手續費的衝突交易取代（Bitcoin Core 28.0 起預設接受任何此類替換）；已確認的交易只能靠區塊重組推翻，需要大量算力，而且每多一個確認，成功率就大幅下降。

## 常見誤解

「雙花代表比特幣被駭」：雙花攻擊不會偽造新幣，也不能花別人的幣，只能改寫攻擊者自己剛付出去的那筆。防禦方法就是等足夠的確認數。

## 深入閱讀

- [雙花與確認](/tech/bitcoin-core/double-spend/)
- [51% 攻擊](/tech/bitcoin-core/51-attack/)
- [Full-RBF](/tech/bitcoin-core/full-rbf/)
