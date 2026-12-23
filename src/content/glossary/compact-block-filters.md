---
term: 緊湊區塊過濾器
termEn: Compact Block Filters
short: 緊湊區塊過濾器是 BIP 157/158 定義的輕錢包同步方式，全節點為每個區塊產生腳本過濾器，錢包下載後在本地比對，不必透露自己的地址。
aliases: [BIP-157, BIP-158, Neutrino, Block Filters, GCS 過濾器]
category: protocol
difficulty: advanced
relatedTerms: [spv, node, block, address]
---

BIP 158 的基本過濾器收錄區塊中每個輸出的腳本（OP_RETURN 輸出除外），以及區塊內交易花掉的前一個輸出的腳本，以 Golomb 編碼集合壓縮，參數為 P = 19、M = 784931。錢包拿自己的腳本比對：比對不到就一定與自己無關；比對到了可能是誤判，再下載整個區塊確認。BIP 157 定義節點之間傳遞這些過濾器的 P2P 訊息。

較早的 BIP 37 布隆過濾器做法相反，是錢包把自己的過濾器交給節點，等於把地址透露給對方。改由節點產生同一份過濾器給所有人下載，節點就無從得知錢包在找什麼。Bitcoin Core 以 `-blockfilterindex=1` 建立索引，加上 `-peerblockfilters=1` 才會提供給其他節點。

## 實例

BIP 158 的測試向量裡，testnet 創世區塊有 285 位元組，過濾器只有 4 位元組：`019dfca8`，開頭的 `01` 表示集合裡有 1 個腳本。誤判率約是 1/784,931，隨錢包監看的腳本數增加：監看 1,000 個腳本時，平均每 785 個不相關的區塊會誤判一次，多下載一個區塊。

## 規格與原始碼

過濾器的內容與編碼見 [BIP 158](https://github.com/bitcoin/bips/blob/master/bip-0158.mediawiki)，P2P 訊息見 [BIP 157](https://github.com/bitcoin/bips/blob/master/bip-0157.mediawiki)；參數 `BASIC_FILTER_P` 與 `BASIC_FILTER_M` 在 [`src/blockfilter.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/blockfilter.h)。

## 深入閱讀

- [緊湊區塊過濾器（BIP 157/158）](/tech/bitcoin-core/compact-block-filters/)
- [BIP 158 導讀](/bips/bip-0158/)
- [BIP 157 導讀](/bips/bip-0157/)
