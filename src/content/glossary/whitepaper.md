---
term: 白皮書
termEn: Whitepaper
short: '比特幣白皮書是中本聰於 2008 年 10 月 31 日發表的九頁論文《Bitcoin: A Peer-to-Peer Electronic Cash System》，提出一套不需要可信第三方的點對點電子現金系統。'
aliases: [比特幣白皮書, Bitcoin Whitepaper]
category: basic
difficulty: beginner
relatedTerms: [bitcoin, genesis-block, proof-of-work, spv, satoshi-nakamoto]
---

白皮書發表在 Cryptography 郵件列表上，全文 9 頁，共 12 節。它要解決的問題是：沒有可信的第三方時，如何防止同一筆數位貨幣被花兩次。答案是把交易依序寫進以雜湊相連的區塊，再用工作量證明決定誰能出塊；誠實的算力佔多數時，攻擊者追上的機率隨確認數呈指數下降。

其他幾節也影響深遠：以 Merkle 樹壓縮舊交易、只下載區塊頭的簡化支付驗證（SPV），以及「公開交易、隱藏身分」的隱私模型。白皮書寫的是「最長鏈」，實作則是累積工作量最多的鏈。兩個月後的 2009 年 1 月 3 日，創世區塊誕生。

## 實例

白皮書的 PDF 就存在比特幣區塊鏈裡。交易 [`54e48e5f…e713`](https://mempool.space/tx/54e48e5f5c656b26c3bca14a8c95aa583d07ebe84dde3b7dd4a78f4e4186e713)（區塊 230,009，2013 年 4 月）有 948 個輸出，檔案內容被切成小段，偽裝成多簽腳本裡的公鑰。把這些資料依序接起來，得到的檔案與 bitcoin.org 上的完全相同：

```text
大小     184,292 位元組
SHA-256  b1674191a88ec5cdd733e4240a81803105dc412d6c6708d53ab94fc248f4f553
```

下載 PDF 後自己算一次 SHA-256，就能確認手上的檔案沒有被改過。這份檔案內部記錄的建立日期是 2009 年 3 月 24 日，晚於 2008 年 10 月的發表日期。

## 常見誤解

「白皮書寫明總量 2,100 萬枚」：全文沒有這個數字，第 6 節只提到「預先決定的數量」的幣進入流通後，獎勵可以完全改由手續費支付。2,100 萬枚來自程式碼裡的區塊補貼規則。

## 規格與原始碼

[白皮書 PDF](https://bitcoin.org/bitcoin.pdf)、[發表郵件](https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html)、[`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp)（`GetBlockSubsidy` 決定發行量）。

## 深入閱讀

- [比特幣與閃電網路白皮書](/books/whitepapers/)
- [比特幣歷史](/learn/basics/bitcoin-history/)
- [比特幣白皮書原文（PDF）](https://bitcoin.org/bitcoin.pdf)
