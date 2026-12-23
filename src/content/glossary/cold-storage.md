---
term: 冷儲存
termEn: Cold Storage
short: 冷儲存是讓私鑰在離線環境產生並保存、簽署時也不接觸連網裝置的保管方式，例如硬體錢包或完全離線的電腦。
aliases: [冷錢包, Cold Wallet]
category: wallet
difficulty: beginner
relatedTerms: [wallet, private-key, seed-phrase, psbt, multisig, hardware-wallet, hot-wallet]
---

冷儲存的重點是私鑰從不出現在連網的電腦或手機上。常見做法是硬體錢包：私鑰在裝置內產生，電腦只負責組交易，簽章在裝置裡完成；更嚴格的做法是用不曾連網的電腦，透過 QR 碼或記憶卡傳遞 PSBT。

冷儲存適合長期存放、不常動用的資金；日常小額支付則放在手機上的熱錢包。助記詞備份（紙本或鋼板）是冷儲存的一部分，要和裝置分開保管，並實際演練一次還原。

## 實例

Bitcoin Core 的離線簽章教學示範了完整流程（在 signet 測試網上）。離線電腦建立錢包，用 `exportwatchonlywallet` 匯出不含私鑰的觀察錢包；連網電腦匯入後負責收款與組交易。例子中觀察錢包收到 0.01，要付 0.009，產生一份 141 vB、手續費 14,100 sat 的 PSBT；離線電腦簽好後交回廣播，剩餘 1,000,000 − 900,000 − 14,100 = 85,900 sat。私鑰從頭到尾沒有離開離線電腦。

## 常見誤解

「幣存在硬體錢包裡」：幣一直在區塊鏈上，硬體錢包保管的只是簽章用的私鑰。裝置遺失或損壞時，只要助記詞還在，就能在新裝置上還原；反過來，助記詞外洩，冷儲存也保護不了你。

## 規格與原始碼

流程見 [`doc/offline-signing-tutorial.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md)，在裝置之間傳遞的 PSBT 格式見 [BIP 174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki)。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [安全基礎](/learn/basics/security-basics/)
- [硬體錢包與 Bitcoin Core](/tech/bitcoin-core/hardware-wallet/)
