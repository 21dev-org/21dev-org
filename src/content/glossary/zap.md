---
term: Zap
termEn: Zap
short: Zap 是 NIP-57 定義的 Nostr 閃電打賞，付款方送出 kind 9734 的打賞請求以取得發票，收款方的錢包服務在發票付清後發布 kind 9735 的收據事件。
aliases: [Zaps, 打賞, 閃電打賞, NIP-57]
category: protocol
difficulty: intermediate
relatedTerms: [nostr, lightning-address, invoice, nostr-event]
---

收款方在個人資料中填寫支援 Nostr 的 LNURL 或閃電地址。付款方的客戶端簽一筆打賞請求，但不發布到中繼器，而是送到收款方的 LNURL 服務換取發票；付款完成後，該服務以自己的金鑰簽一份打賞收據，發布到請求中指定的中繼器，其他人就能在貼文下看到打賞紀錄。

NIP-57 明確說明，打賞收據不是付款證明，它只代表某個服務開出了發票，並聲稱發票已付清；實作不誠實時，收據可能是假的。客戶端應確認收據確實由收款方 LNURL 服務公布的公鑰簽署。

## 深入閱讀

- [NIP-57：Zaps 閃電打賞](/tech/nostr/nip-57/)
