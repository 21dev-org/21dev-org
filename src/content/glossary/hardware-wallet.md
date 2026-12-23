---
term: 硬體錢包
termEn: Hardware Wallet
short: 硬體錢包是專門用來產生與保管私鑰的小型裝置，交易在裝置內簽名、私鑰不離開裝置，並讓你在它的螢幕上親眼確認收款地址與金額。
aliases: [簽名裝置, Signing Device]
category: wallet
difficulty: beginner
relatedTerms: [cold-storage, wallet, psbt, seed-phrase, multisig]
---

使用時，電腦或手機上的錢包軟體只負責追蹤餘額、組出交易（通常是 PSBT），再交給硬體錢包簽名。即使電腦中了毒，攻擊者拿不到私鑰；若惡意軟體竄改了收款地址，你也能在裝置螢幕上發現不對。

選購與使用重點：向原廠或授權通路購買；初始化時由裝置自己產生助記詞；收款前在裝置上核對地址；付款前核對收款地址與金額；韌體只從官方來源更新。

## 常見誤解

「有硬體錢包就不用備份」：裝置可能損壞、遺失或被偷，真正的備份是助記詞。也不要相信「裝置附贈、已經印好的助記詞卡」，那組字別人早就知道了。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [硬體錢包接上 Bitcoin Core](/tech/bitcoin-core/hardware-wallet/)
