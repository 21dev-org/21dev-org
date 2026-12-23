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

## 常見誤解

「用了 LSP 就是把錢交給它」：資金非託管，但你的付款會經過 LSP，它看得到你的部分付款資訊；LSP 也可能主動關閉通道，資金會回到鏈上。

## 深入閱讀

- [LSP 入門](/learn/lightning/lsp/)
- [LSP 與 LSPS 規格](/tech/lightning/lsp/)
- [JIT 通道](/tech/lightning/jit-channels/)
