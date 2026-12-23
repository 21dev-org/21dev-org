---
term: 共識
termEn: Consensus
short: 共識指所有全節點各自執行同一套驗證規則，並在合法分支中跟隨累積工作量最多的鏈，因此不需中央機構也能對帳本一致。
aliases: [共識機制, Consensus Mechanism]
category: protocol
difficulty: intermediate
relatedTerms: [proof-of-work, node, blockchain, soft-fork, fork]
---

共識規則決定什麼是合法的區塊與交易：簽章必須有效、不能花不存在或已花過的幣、區塊重量不超過 4,000,000、補貼不超過當期上限等。每個全節點獨立檢查，不合規則的區塊就算算力再大也會被拒絕。

在多條合法分支之間，節點選擇累積工作量最多的那條，不是區塊數最多的那條。規則可以透過軟分叉收緊；放寬規則則是硬分叉，未升級的節點會分道揚鑣。

## 實例

2015 年 7 月 4 日，BIP 66 達到 95% 門檻生效後，一個未升級的礦工挖出不合新規則的區塊。約一半算力當時沒有完整驗證就接著往下挖，在無效區塊上疊出一條 6 個區塊的分支，持續約一小時四十分。執行新規則的節點從一開始就拒絕它，最後整條分支作廢，那些礦工白挖了；只看區塊頭的輕量錢包則可能顯示不算數的確認。

## 常見誤解

「記憶池規則也是共識」：最低轉發費率、粉塵門檻、OP_RETURN 大小這類是各節點的政策（policy），只影響交易怎麼轉發；違反政策但符合共識的交易，被礦工放進區塊後所有節點仍會接受。

## 規格與原始碼

共識規則沒有單一的規格文件，主要實作在 [`src/validation.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/validation.cpp)、[`src/consensus/tx_check.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/consensus/tx_check.cpp) 與 [`src/script/interpreter.cpp`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/script/interpreter.cpp)；政策規則另外放在 [`src/policy/policy.h`](https://github.com/bitcoin/bitcoin/blob/v32.1/src/policy/policy.h)。

## 深入閱讀

- [共識規則](/tech/bitcoin-core/consensus/)
- [記憶池政策](/tech/bitcoin-core/mempool-policy/)
- [軟分叉的啟用方式](/tech/bitcoin-core/softforks/)
