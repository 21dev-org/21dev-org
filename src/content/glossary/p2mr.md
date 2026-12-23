---
term: P2MR
termEn: Pay-to-Merkle-Root
short: P2MR 是 BIP 360 提議的新輸出類型，結構類似 Taproot 但拿掉金鑰路徑，只承諾腳本樹的 Merkle 根，避免公鑰長期暴露在鏈上。
aliases: [BIP-360, bc1z]
category: protocol
difficulty: advanced
relatedTerms: [taproot, post-quantum-cryptography, quantum-computer, soft-fork, merkle-tree]
---

Taproot 輸出本身就是一把公鑰，量子電腦若能從公鑰推出私鑰，這些輸出從建立起就一直暴露。P2MR 輸出不含內部公鑰，只放 32 位元組的腳本樹 Merkle 根，花費時只能走腳本路徑。它使用 SegWit 第 2 版，主網地址以 bc1z 開頭，現有的 Tapscript 可以不經修改直接使用。

BIP 360 目前是草案，需要以軟分叉啟用，尚未在主網生效。它只防護「長時間暴露」的攻擊；交易在記憶池等待確認時公開的公鑰仍可能被攻擊，完整的防護還需要後量子簽章，BIP 360 本身並未加入這類演算法。

## 深入閱讀

- [BIP 360 導讀](/bips/bip-0360/)
- [比特幣的後量子遷移](/quantum/migration/)
