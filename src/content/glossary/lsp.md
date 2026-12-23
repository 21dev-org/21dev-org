---
term: LSP
termEn: Lightning Service Provider
short: LSP 是替使用者開通道、提供入站流動性與日常維運的閃電網路服務節點，使用者仍自行持有金鑰，讓手機錢包也能直接收付閃電款項。
aliases: [閃電網路服務供應商]
category: lightning
difficulty: intermediate
relatedTerms: [lightning-network, channel, invoice, self-custody, inbound-liquidity]
---

新手機錢包在閃電網路上沒有任何通道，別人付不了錢給它，因為收款需要通道對面有資金（入站流動性）。LSP 就是專門解決這件事的節點：在你第一次收款時即時開一條通道給你（JIT channel），並從這筆款項中扣一筆開通道的費用，之後也負責轉發你的付款。

和託管錢包不同，通道裡屬於你的那部分由你的金鑰控制，LSP 無法單方面動用。LSPS 系列規格把「購買通道」（LSPS1）、「收款時開通道」（LSPS2）等互動標準化，讓錢包能換用不同的 LSP。

## 實例

LSPS2 規格範例裡的費率是「最低 546 聰，或首筆金額的百萬分之 1,200，取較高者」。只取這組費率來試算開通道費：

| 首筆款項     | 按比例計算 | 實際收取 | 你收到     |
| ------------ | ---------- | -------- | ---------- |
| 100,000 聰   | 120 聰     | 546 聰   | 99,454 聰  |
| 1,000,000 聰 | 1,200 聰   | 1,200 聰 | 998,800 聰 |

首筆低於 455,000 聰時，付的都是最低費用。實際費率由各家 LSP 報價，而且每份報價都有期限。

## 常見誤解

「用了 LSP 就是把錢交給它」：資金非託管，但你的付款會經過 LSP，它看得到你的部分付款資訊；LSP 也可能主動關閉通道，資金會回到鏈上。

「收款時開好的通道，馬上就和已確認的通道一樣安全」：JIT 通道在注資交易確認前就開始使用。LSPS2 預設由 LSP 承擔這段風險，錢包可以等注資交易確認後再交出原像；如果 LSP 標示 `client_trusts_lsp`，錢包就得先交出原像，等於信任它真的會廣播注資交易。

## 規格與原始碼

LSPS 系列已收進 bLIP：[bLIP 50](https://github.com/lightning/blips/blob/master/blip-0050.md) 是共用的傳輸層（LSPS0），[bLIP 51](https://github.com/lightning/blips/blob/master/blip-0051.md) 是購買通道（LSPS1），[bLIP 52](https://github.com/lightning/blips/blob/master/blip-0052.md) 是 JIT 通道（LSPS2），費用公式與兩種信任模型都寫在這一份。

## 深入閱讀

- [LSP 入門](/learn/lightning/lsp/)
- [LSP 與 LSPS 規格](/tech/lightning/lsp/)
- [JIT 通道](/tech/lightning/jit-channels/)
