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

## 實例

LND 的提示與加密金鑰都從違約交易的 txid 算出來。拿一筆真的被懲罰過的承諾交易 [`3e762735…4f64`](https://mempool.space/tx/3e762735dc7eb040ef14685466679155d3eba8a62fed88a18803b698960b4f64) 套用 LND 的公式（僅示範計算，不代表當時用了瞭望塔）：

```text
提示 = SHA256(txid) 的前 16 位元組   d07d01dde9f9f518c302e74303311a8f
金鑰 = SHA256(txid ‖ txid)           6df4d91076170b8cbdafb81f873937030d8f45e096b5866dd8539030e6d80326
```

瞭望塔平時只看得到提示。每出現一個新區塊，它就為裡面的每筆交易計算提示並比對；比中了才有完整的 txid，也才算得出金鑰、解開懲罰交易。這條通道的時間鎖是 253 個區塊，約 1.8 天，瞭望塔必須在這段時間內讓懲罰交易確認。

BOLT 13 草案的算法不同：提示直接取 txid 的前 16 位元組，金鑰是 SHA256(txid)，所以兩邊的資料無法互通。

## 規格與原始碼

[LND `derivation.go`](https://github.com/lightningnetwork/lnd/blob/master/watchtower/blob/derivation.go)（提示與金鑰的計算）、[LND 瞭望塔說明](https://github.com/lightningnetwork/lnd/blob/master/docs/watchtower.md)、[BOLT 13 草案](https://github.com/sr-gi/bolt13/blob/master/13-watchtowers.md)、[rust-teos](https://github.com/talaia-labs/rust-teos)（含 Core Lightning 外掛）。

## 深入閱讀

- [Watchtowers 瞭望塔](/tech/lightning/watchtowers/)
- [Watchtower Protocol 瞭望塔協定](/tech/lightning/watchtower-protocol/)
