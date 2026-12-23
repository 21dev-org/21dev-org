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

實務上的雙花風險分兩種。未確認的交易可以被付更高手續費的衝突交易取代（Bitcoin Core 28.0 起，不論原交易有沒有標示 RBF，預設都接受符合手續費規則的替換）；已確認的交易只能靠區塊重組推翻，需要大量算力，而且每多一個確認，成功率就大幅下降。

## 實例

2013 年 3 月 11 日，高度 225,430 的一個大區塊被 0.8 版接受、被部分舊版拒絕，鏈因此分裂。當時約六成算力在新版那條鏈上，兩個大礦池主動降版，才讓全網回到舊版相容的鏈，新版那條鏈上的區塊全部作廢。事後報告記錄了至少一筆成功的大額雙花，由測試可行性的人所為，並無惡意。

## 常見誤解

「雙花代表比特幣被駭」：雙花攻擊不會偽造新幣，也不能花別人的幣，只能改寫攻擊者自己剛付出去的那筆。防禦方法就是等足夠的確認數。

## 規格與原始碼

問題與解法見 [比特幣白皮書](https://bitcoin.org/bitcoin.pdf) 第 2 節，2013 年事件的報告是 [BIP 50](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)。節點檢查輸入是否仍未花費的程式在 [`src/consensus/tx_verify.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/tx_verify.cpp) 的 `CheckTxInputs`。

## 深入閱讀

- [雙花與確認](/tech/bitcoin-core/double-spend/)
- [51% 攻擊](/tech/bitcoin-core/51-attack/)
- [Full-RBF](/tech/bitcoin-core/full-rbf/)
