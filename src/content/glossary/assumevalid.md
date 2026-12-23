---
term: AssumeValid
termEn: AssumeValid
short: AssumeValid 是 Bitcoin Core 預設開啟的設定，初次同步時略過某個已知區塊之前歷史交易的腳本與簽章檢查，其餘共識規則仍完整驗證。
aliases: []
category: development
difficulty: advanced
relatedTerms: [ibd, assumeutxo, node, signature]
---

每個版本的 Bitcoin Core 都在原始碼裡寫入一個區塊雜湊。初次同步時，如果這個區塊位於節點自己找到、累積工作量最多的區塊頭鏈上，它之前的區塊就不檢查腳本與簽章；工作量、區塊結構、UTXO 是否存在、金額有沒有超支等規則仍會逐一驗證。驗證簽章是同步最花時間的部分，略過它能大幅縮短初次同步。

這個預設值只影響同步速度，不會讓節點接受無效的金額或不存在的幣。想要從頭檢查每個簽章，可以用 `-assumevalid=0` 關閉。

## 深入閱讀

- [AssumeValid：初次同步跳過簽章檢查](/tech/bitcoin-core/assumevalid/)
- [初始區塊下載](/tech/bitcoin-core/ibd/)
