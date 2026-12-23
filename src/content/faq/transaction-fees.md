---
question: '比特幣手續費怎麼算？為什麼跟轉帳金額無關？'
short: '手續費 = 交易虛擬大小（vB）× 費率（sat/vB）。礦工的區塊空間有限，所以按交易占用的空間收費，與金額無關；輸入越多、地址類型越舊，交易越大越貴。'
category: transaction
order: 2
tags: [手續費, 交易, vByte]
---

比特幣手續費按**交易占用的區塊空間**計算，不按金額：

**手續費 = 虛擬大小（vB）× 費率（sat/vB）**

轉 1 BTC 和轉 0.001 BTC，若交易結構相同，手續費就一樣。

**為什麼跟金額無關**

每個區塊最多 400 萬權重單位（約 100 萬 vB），礦工能放進去的交易有限。對礦工來說，一筆交易的成本是它占掉的空間，所以挑交易時看的是每 vB 付多少聰。手續費本身沒有欄位明寫，是「輸入總額減輸出總額」。

**交易有多大**

大小主要取決於輸入數量、輸出數量與地址類型。以 1 個輸入、2 個輸出（付款加找零）為例：

- 傳統地址（1 開頭，P2PKH）：約 226 vB
- 原生 SegWit（bc1q）：約 141 vB
- Taproot（bc1p）：約 154 vB

SegWit 的簽章放在見證區，每位元組只算四分之一的重量，所以比傳統地址便宜。每多一個 bc1q 輸入約多 68 vB，這也是「零碎的小額 UTXO 花起來很貴」的原因。

**怎麼省**

1. 使用 bc1q 或 bc1p 地址。
2. 不急的交易選低費率，網路空閒時再發。
3. 在費率低時把零碎的小額 UTXO 合併。
4. 小額、頻繁的付款改用閃電網路。

Bitcoin Core 29.1 起，節點預設轉送的最低費率（-minrelaytxfee）從 1 sat/vB 降為 0.1 sat/vB；實際要多少才會被打包，看當下記憶池的競爭。

延伸閱讀：[交易手續費（技術頁）](/tech/bitcoin-core/fees/)、[虛擬位元組](/tech/bitcoin-core/vbytes/)、[手續費估算](/learn/intermediate/fee-estimation/)、[UTXO 模型](/learn/intermediate/utxo-model/)。

原始資料：[BIP-141：重量與虛擬大小定義](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)、[Bitcoin Core 29.1 版本說明（最低轉發費率）](https://bitcoincore.org/en/releases/29.1/)、[mempool.space 即時費率](https://mempool.space/)。
