---
term: UTXO
termEn: Unspent Transaction Output
short: UTXO 是尚未被花費的交易輸出，比特幣沒有帳戶餘額，你的餘額就是所有你能花的 UTXO 加總，每筆花費都必須整筆用掉再找零。
aliases: [未花費交易輸出]
category: transaction
difficulty: intermediate
relatedTerms: [transaction, input, output, script, coinjoin]
---

每個全節點維護一份 UTXO 集合（Bitcoin Core 稱為 chainstate），驗證新交易時只需確認它花的輸出都在集合裡。交易被確認後，它花掉的 UTXO 從集合移除，它產生的新輸出加入集合。

UTXO 很像紙鈔：手上有一張 1 BTC 的 UTXO，要付 0.3 BTC，就得整張花掉，產生 0.3 BTC 給對方、約 0.7 BTC 減手續費找零回自己。錢包選擇用哪些 UTXO 的過程稱為幣選擇（coin selection），會影響手續費與隱私。

## 實例

高度 170 的交易 `f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16` 只有一個輸入：高度 9 的 coinbase 留下的 50 BTC UTXO。它產生兩個新輸出，10 BTC 付給對方、40 BTC 找零回自己，手續費為 0。這筆交易被確認後，那個 50 BTC 的 UTXO 從集合中移除，兩個新輸出加入。

## 為什麼重要

節點驗證一筆交易時，只需要查 UTXO 集合，不必翻整條鏈的歷史，這也是修剪節點能只留最近區塊仍完整驗證的原因。

## 常見誤解

「錢包裡有一個餘額數字」：鏈上沒有這個數字，它是錢包加總出來的。許多零碎的小額 UTXO 在手續費高時可能不值得花，適合在費率低時整理合併，但合併也會把它們的關聯公開。

## 規格與原始碼

Bitcoin Core 的 UTXO 快取與資料結構在 [`src/coins.h`](https://github.com/bitcoin/bitcoin/blob/v31.0/src/coins.h)；交易可在 [mempool.space](https://mempool.space/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16) 查看。

## 深入閱讀

- [UTXO 模型](/learn/intermediate/utxo-model/)
- [UTXO 集合](/tech/bitcoin-core/utxo-set/)
- [幣選擇](/learn/intermediate/coin-selection/)
