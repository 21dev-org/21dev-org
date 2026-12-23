---
term: 潛艇交換
termEn: Submarine Swap
short: 潛艇交換是讓鏈上比特幣與閃電網路付款互相交換的原子交換，兩邊以同一個付款雜湊鎖定，一方取款時公開原像，另一方就能取回對應的資金。
aliases: [Submarine Swap, Loop In, Loop Out, Reverse Swap, 反向交換]
category: lightning
difficulty: advanced
relatedTerms: [htlc, preimage, inbound-liquidity, timelock, lightning-network]
---

以鏈上換閃電為例：使用者把幣存進一個鏈上 HTLC 輸出，條件是「出示原像即可取走，否則逾時後退還使用者」；交換服務先在閃電網路上付款給使用者的發票，取得原像，再用它取走鏈上的幣。任一方中途停止，資金都能靠時間鎖退回，不需要信任對方。

反方向（閃電換鏈上，也稱 Loop Out 或反向交換）常用來取得入站流動性：把閃電通道的餘額付出去，換回鏈上的幣，通道對側就多出可收款的空間。鏈上那一步要付手續費，也要等確認，適合不急的金額調整。

## 實例

一筆反向交換的鏈上領款 [`9aa1cbf6…d2bf`](https://mempool.space/tx/9aa1cbf695946e98bb01a07e96ab947787747c920ac1f31e6d21dc2c4898d2bf)（區塊 981,274，136 vB）。5,000,150 聰先鎖進 P2WSH 輸出，領款方出示原像，扣掉 150 聰手續費，拿到 5,000,000 聰。見證裡的腳本是：

```text
OP_SIZE 32 OP_EQUAL
OP_IF
  OP_HASH160 072f8d76dd551dce1281c8e26e8fa4703ff6664b OP_EQUALVERIFY <領款方公鑰>
OP_ELSE
  OP_DROP 981342 OP_CHECKLOCKTIMEVERIFY OP_DROP <退款方公鑰>
OP_ENDIF
OP_CHECKSIG
```

見證裡公開的原像是 `05e15ec5…f88a4efe`，做 HASH160 正好等於腳本裡的值；它的 SHA-256 `35223c07…d9c5a39c` 就是閃電那一側的付款雜湊。如果沒有人領款，服務方要等鏈高達到 981,342（68 個區塊之後）才能拿回資金。這個結構與開源函式庫 boltz-core 的反向交換腳本相同。

## 規格與原始碼

[boltz-core 的反向交換腳本](https://github.com/BoltzExchange/boltz-core/blob/master/lib/swap/ReverseSwapScript.ts)、[BIP 65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki)（`OP_CHECKLOCKTIMEVERIFY`）、[BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md)（通道內 HTLC 的對照）。潛艇交換本身沒有 BOLT 規格。

## 深入閱讀

- [潛艇交換（Submarine Swaps）](/tech/lightning/submarine-swaps/)
- [Lightning Loop](/tech/lightning/lightning-loop/)
