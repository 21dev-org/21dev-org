---
term: 瞭望塔
termEn: Watchtower
short: 瞭望塔是代替離線的閃電節點監看區塊鏈的服務，一旦對手廣播已撤銷的舊狀態，就替使用者廣播懲罰交易，取回通道內的資金。
aliases: [Watchtower, Watchtowers]
category: lightning
difficulty: intermediate
relatedTerms: [revocation, force-close, commitment-tx, channel, lightning-network]
---

閃電通道的安全前提是：對手廣播舊狀態時，你要在時間鎖到期前發現並回應。手機錢包或常離線的節點做不到，就把這件事交給瞭望塔。每次通道更新後，客戶端把預先簽好、加密過的懲罰交易交給瞭望塔，並附上由違約交易 txid 推導的提示；只有違約交易真的出現在鏈上，瞭望塔才解得開對應的資料，平時無從得知通道的餘額與交易內容。

目前沒有任何已併入的 BOLT 規格定義瞭望塔協定（社群草案稱為 BOLT 13），各實作的訊息格式並不互通：LND 內建瞭望塔與客戶端，Core Lightning 則透過外掛連接獨立的瞭望塔。使用多個瞭望塔可以降低單一服務失效的風險。

## 深入閱讀

- [Watchtowers 瞭望塔](/tech/lightning/watchtowers/)
- [Watchtower Protocol 瞭望塔協定](/tech/lightning/watchtower-protocol/)
