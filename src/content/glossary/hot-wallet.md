---
term: 熱錢包
termEn: Hot Wallet
short: 熱錢包是私鑰存放在連網裝置上的錢包，例如手機或電腦上的錢包 App，隨時可以付款，但暴露在惡意程式與裝置遺失的風險下。
aliases: [手機錢包, 軟體錢包]
category: wallet
difficulty: beginner
relatedTerms: [wallet, cold-storage, seed-phrase, hardware-wallet, self-custody]
---

「熱」指的是私鑰所在的裝置會連上網路。熱錢包方便：掃 QR 碼就能付款，適合日常小額支出與閃電網路付款。代價是攻擊面大，手機裡的惡意 App、釣魚網站、被盜的雲端備份都可能讓私鑰外洩。

常見做法是分層：熱錢包只放近期會花的金額，像皮夾裡的現金；長期存放的資金放在冷儲存或多簽。熱錢包同樣要抄下助記詞備份，並確認它是自主保管（你持有助記詞），而不是交易所帳戶裡的餘額。

## 實例

桌面錢包 Electrum 在 3.0.4 版之前有個典型的熱錢包漏洞：程式會在本機開一個 JSON-RPC 介面，惡意網頁可以透過瀏覽器連進去。官方發布說明指出，沒有設密碼的錢包可能因此被偷；3.0.4 沒有完全修好，3.0.5 才補齊。使用者不必安裝任何東西，只要開著錢包瀏覽到惡意網頁就可能受害。

## 常見誤解

「交易所 App 就是我的熱錢包」：交易所帳戶裡的比特幣由交易所保管，你看到的是對方帳上的數字。能匯出或抄寫助記詞的錢包，才是由你自己保管的熱錢包。

「錢包設了密碼就和冷錢包一樣安全」：密碼保護的是存在磁碟上的檔案，付款時仍要解鎖。Bitcoin Core 的 `walletpassphrase "密碼" 60` 會把解密金鑰放在記憶體裡 60 秒；官方文件也提醒，攻擊者裝了鍵盤側錄程式就能取得密碼。

## 規格與原始碼

Electrum 的事件見[發布說明](https://github.com/spesmilo/electrum/blob/master/RELEASE-NOTES)與 [issue #3374](https://github.com/spesmilo/electrum/issues/3374)；Bitcoin Core 的錢包加密見 [`doc/managing-wallets.md`](https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md)。

## 深入閱讀

- [錢包選擇指南](/learn/basics/wallet-guide/)
- [安全基礎](/learn/basics/security-basics/)
