---
term: CoinJoin
termEn: CoinJoin
short: CoinJoin 是多位使用者把各自的輸入合併成一筆交易、通常產生多個等額輸出的隱私技術，讓外人難以判斷哪個輸入付給哪個輸出。
aliases: [混幣]
category: security
difficulty: advanced
relatedTerms: [transaction, utxo, input, output]
---

區塊鏈分析常假設「同一筆交易的所有輸入屬於同一人」。CoinJoin 打破這個假設：例如五個人各拿一個輸入，交易產生五個金額相同的輸出，外人無法從鏈上判斷哪個輸出屬於誰。每個人只簽自己的輸入，過程中不需要把幣交給別人保管。

常見實作：Wasabi 使用 WabiSabi 協定，官方協調者已於 2024 年 6 月停止，使用者需自選協調者；Whirlpool 的官方協調者隨 Samourai 案於 2024 年 4 月關閉；JoinMarket 採做市商模式，沒有中央協調者，但主要實作 joinmarket-clientserver 已於 2026 年 11 月封存，README 警告有未修補的漏洞、不應再使用。

## 常見誤解

「混過一次就匿名了」：不等額的找零輸出、之後把混過與沒混過的幣合併花用，都會重新暴露關聯。匿名集的大小也取決於同一輪真正獨立的參與者數量。

## 深入閱讀

- [CoinJoin 入門](/learn/advanced/coinjoin/)
- [CoinJoin 技術細節](/tech/bitcoin-core/coinjoin/)
