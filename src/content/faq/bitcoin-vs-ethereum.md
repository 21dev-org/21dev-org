---
question: "比特幣跟以太坊差在哪裡？"
short: "技術上主要差在：比特幣用工作量證明、UTXO 模型與刻意受限的腳本，發行上限固定；以太坊自 2022 年 9 月 15 日改用權益證明，採帳戶模型與通用智慧合約，ETH 沒有固定上限，淨發行量由發行與銷毀共同決定。"
category: technical
order: 6
tags: [以太坊, 比較, 共識]
---

兩者都是公開區塊鏈，但設計目標不同。以下只比較可查證的技術差異，不評斷優劣，也不構成投資建議。

**共識機制**

- 比特幣：工作量證明。礦工花費電力計算雜湊，平均約 10 分鐘一個區塊。
- 以太坊：2022 年 9 月 15 日完成「合併」（The Merge）後改用權益證明。驗證者質押 ETH 參與出塊，每個時槽（slot）12 秒。

**帳本模型**

- 比特幣：UTXO 模型。每筆交易花掉舊的輸出、產生新的輸出，餘額是你能花的輸出總和。
- 以太坊：帳戶模型。每個帳戶有一個餘額與狀態，交易直接修改帳戶狀態。

**可程式化程度**

- 比特幣的腳本刻意受限，沒有迴圈，主要用來表達「誰在什麼條件下能花這筆錢」，例如多簽、時間鎖、Taproot 腳本路徑。複雜應用多放在閃電網路等第二層。
- 以太坊的 EVM 是通用的執行環境，可部署任意智慧合約，代幣、借貸、交易所等應用直接在鏈上執行，按運算量（gas）收費。

**發行政策**

- 比特幣：補貼每 210,000 塊減半，總量收斂到約 2,100 萬枚，規則由每個節點執行。
- 以太坊：沒有固定總量上限。新發行給驗證者，部分手續費會被銷毀（EIP-1559），淨供給隨網路使用量增減。

**升級方式**

比特幣傾向以向後相容的軟分叉升級（例如 SegWit、Taproot），間隔常以年計；以太坊依路線圖定期進行硬分叉升級。

延伸閱讀：[UTXO 模型](/learn/intermediate/utxo-model/)、[腳本基礎](/learn/intermediate/script-basics/)、[軟分叉](/tech/bitcoin-core/softforks/)、[區塊補貼](/tech/bitcoin-core/block-subsidy/)、[什麼是比特幣](/learn/basics/what-is-bitcoin/)。

原始資料：[ethereum.org：The Merge](https://ethereum.org/en/roadmap/merge/)、[ethereum.org：ETH 發行與銷毀](https://ethereum.org/en/roadmap/merge/issuance/)、[比特幣白皮書](https://bitcoin.org/bitcoin.pdf)。
