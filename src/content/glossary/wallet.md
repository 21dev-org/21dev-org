---
term: 錢包
termEn: Wallet
short: 錢包是管理私鑰的軟體或裝置，負責產生收款地址、追蹤屬於你的 UTXO，並在付款時建立與簽署交易，比特幣本身一直留在區塊鏈上。
aliases: [比特幣錢包, Bitcoin Wallet]
category: wallet
difficulty: beginner
relatedTerms: [private-key, seed-phrase, address, utxo, cold-storage, hot-wallet, hd-wallet]
---

錢包可以依兩個問題分類。誰保管私鑰？交易所或託管服務代管的是託管錢包，你自己保管的是自主保管錢包。私鑰是否連網？手機與電腦上的熱錢包方便日常使用，硬體錢包等冷儲存適合長期存放。

現代錢包幾乎都是 HD 錢包：從一組助記詞推導出所有金鑰，每次收款用新地址，備份只要抄下助記詞一次。錢包還要知道哪些區塊與交易和自己有關，所以會連接自己的節點，或向錢包公司的伺服器查詢；後者會讓伺服器知道你的地址。

## 常見誤解

「錢包裡存著比特幣」：錢包裡只有金鑰與紀錄。手機壞掉不等於幣不見，只要有助記詞就能在別的錢包還原；反過來，助記詞被別人拿到，你的錢包還在手上，幣也可能已經被轉走。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [HD 錢包](/learn/intermediate/hd-wallets/)
- [Bitcoin Core 的錢包類型](/tech/bitcoin-core/wallet-types/)
