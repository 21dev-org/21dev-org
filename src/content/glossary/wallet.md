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

## 實例

同一組助記詞在不同的推導標準下，會得到完全不同的地址。以 BIP 39 公開的測試助記詞（11 個 abandon 加上 about，沒有密語）為例，每種標準的第一個收款地址是：

| 標準   | 路徑            | 第一個地址                                                       |
| ------ | --------------- | ---------------------------------------------------------------- |
| BIP 44 | m/44'/0'/0'/0/0 | `1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA`                             |
| BIP 49 | m/49'/0'/0'/0/0 | `37VucYSaXLCAsxYyAPfbSi9eh4iEcbShgf`                             |
| BIP 84 | m/84'/0'/0'/0/0 | `bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu`                     |
| BIP 86 | m/86'/0'/0'/0/0 | `bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr` |

還原後餘額顯示為 0 時，先確認新錢包用的是不是同一種標準。另一個原因是掃描範圍：BIP 44 規定連續 20 個地址都沒用過就停止尋找，跳過太多地址之後收到的款項可能不會自動出現。這組助記詞人人都知道，絕對不要存入資金。

## 常見誤解

「錢包裡存著比特幣」：錢包裡只有金鑰與紀錄。手機壞掉不等於幣不見，只要有助記詞就能在別的錢包還原；反過來，助記詞被別人拿到，你的錢包還在手上，幣也可能已經被轉走。

## 規格與原始碼

[BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)（助記詞）、[BIP 44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)（帳戶結構與地址間隔上限）、[BIP 49](https://github.com/bitcoin/bips/blob/master/bip-0049.mediawiki)、[BIP 84](https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki)、[BIP 86](https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki)。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [HD 錢包](/learn/intermediate/hd-wallets/)
- [Bitcoin Core 的錢包類型](/tech/bitcoin-core/wallet-types/)
