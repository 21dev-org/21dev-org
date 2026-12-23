---
term: AssumeValid
termEn: AssumeValid
short: AssumeValid 是 Bitcoin Core 預設開啟的設定，初次同步時略過某個已知區塊之前歷史交易的腳本與簽章檢查，其餘共識規則仍完整驗證。
aliases: []
category: development
difficulty: advanced
relatedTerms: [ibd, assumeutxo, node, signature]
---

每個版本的 Bitcoin Core 都在原始碼裡寫入一個區塊雜湊。初次同步時，一個區塊要同時符合幾個條件才會略過腳本與簽章檢查：它是這個指定區塊的祖先（或就是該區塊）、位於累積工作量最多的區塊頭鏈上、該鏈的工作量達到軟體內建的下限，而且上面已疊了相當於兩週以上的工作量。即使略過，工作量、區塊結構、UTXO 是否存在、金額有沒有超支等規則仍會逐一驗證。驗證簽章是同步最花時間的部分，略過它能大幅縮短初次同步。

這個預設值只影響同步速度，不會讓節點接受無效的金額或不存在的幣。想要從頭檢查每個簽章，可以用 `-assumevalid=0` 關閉。

## 實例

Bitcoin Core 32.1 主網的預設值是高度 [966,143](https://mempool.space/block/00000000000000000000748969ec33043c0e52a763c6dd5193861f559f2c72e3) 的區塊。假設鏈頂在高度 981,312，前面 966,143 個區塊略過簽章檢查，後面 15,169 個區塊的每個簽章都會驗證。

## 常見誤解

「assumevalid 會強制節點跟隨某條鏈」：它不影響選鏈。如果另一條有效的鏈累積工作量更多，節點照樣跟過去，只是得逐一驗證上面的簽章。這和早期的檢查點不同，檢查點會直接拒絕與它衝突的鏈。

## 規格與原始碼

預設值是 [`src/kernel/chainparams.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp) 的 `defaultAssumeValid`，略過腳本檢查的條件在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp) 的 `ConnectBlock`。

## 深入閱讀

- [AssumeValid：初次同步跳過簽章檢查](/tech/bitcoin-core/assumevalid/)
- [初始區塊下載](/tech/bitcoin-core/ibd/)
