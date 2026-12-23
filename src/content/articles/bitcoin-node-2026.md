---
title: '2026 年架設比特幣全節點指南'
description: '在 Linux 上安裝 Bitcoin Core 32.1：硬體怎麼挑、下載後如何用 SHA256SUMS 與 GPG 簽章驗證、第一次同步要多久、bitcoin.conf 的安全設定，以及磁碟不夠時的修剪模式。'
date: 2026-01-15
updatedDate: 2026-12-23
author: '21dev.org 編輯部'
tags: ['bitcoin-core', '全節點', '教學', '入門']
difficulty: 'beginner'
readingTime: 15
---

全節點會自己下載並驗證每一個區塊，不必相信任何人告訴你的餘額或交易狀態。這篇以 Linux（x86_64）為例，安裝截至 2026 年 12 月的最新版 Bitcoin Core 32.1。其他平台的下載檔與步驟見 [bitcoincore.org 下載頁](https://bitcoincore.org/en/download/)。

想先弄懂節點做什麼、要不要自己架，讀[執行一個全節點](/learn/basics/running-node/)。

## 硬體

| 項目   | 建議                                                                                                                                                                                                                       |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 儲存   | **2 TB SSD**。完整節點目前需要約 910 GB（[Bitcoin Core 32.1 的估計值](https://github.com/bitcoin/bitcoin/blob/v32.1/src/kernel/chainparams.cpp#L155-L156)：區塊 897 GB、鏈狀態 14 GB），每年還多約 80 GB；不要用傳統硬碟。 |
| 記憶體 | 8 GB 以上，同步時可以給更多快取                                                                                                                                                                                            |
| CPU    | 近年的 4 核心處理器                                                                                                                                                                                                        |
| 網路   | 第一次同步要下載約 900 GB；之後每月約數十到上百 GB，視連線數而定                                                                                                                                                           |

磁碟只有 1 TB 或更小？可以開修剪模式，只留最近的區塊，一樣完整驗證整條鏈（見下方「磁碟不夠時」）。

## 1. 下載

```bash
VER=32.1
wget https://bitcoincore.org/bin/bitcoin-core-$VER/bitcoin-$VER-x86_64-linux-gnu.tar.gz
wget https://bitcoincore.org/bin/bitcoin-core-$VER/SHA256SUMS
wget https://bitcoincore.org/bin/bitcoin-core-$VER/SHA256SUMS.asc
```

ARM 主機（例如 Raspberry Pi 5）改下載 `bitcoin-$VER-aarch64-linux-gnu.tar.gz`。

## 2. 驗證：這一步不要跳過

驗證分兩層。只做第一層，等於相信下載網站沒有被竄改。

**第一層：檔案和 SHA256SUMS 相符**

```bash
sha256sum --ignore-missing --check SHA256SUMS
# 應該看到：bitcoin-32.1-x86_64-linux-gnu.tar.gz: OK
```

**第二層：SHA256SUMS 確實由 Bitcoin Core 的建置者簽署**

Bitcoin Core 採用可重現建置，多位建置者各自編譯、各自簽署同一份 SHA256SUMS。先匯入他們的公鑰，再驗證簽章：

```bash
git clone https://github.com/bitcoin-core/guix.sigs
gpg --import guix.sigs/builder-keys/*
gpg --verify SHA256SUMS.asc SHA256SUMS
```

輸出會列出多個 `Good signature from "…"`。看到 `WARNING: This key is not certified with a trusted signature!` 是正常的：它只代表你沒有在 GPG 裡手動信任這些金鑰。要確認的是有好幾個你認得的建置者簽了名，而且沒有任何 `BAD signature`。

## 3. 安裝並啟動

```bash
tar xzf bitcoin-$VER-x86_64-linux-gnu.tar.gz
# 照發布說明複製 bin/ 與 libexec/：bitcoind、bitcoin-cli 在 bin/，
# 30.0 起新增的 bitcoin 指令會到 libexec/ 找 bitcoin-node 等程式
sudo cp -r bitcoin-$VER/bin bitcoin-$VER/libexec /usr/local/
bitcoind -daemon
bitcoin-cli getblockchaininfo   # 看同步進度：verificationprogress
```

## 4. 第一次同步（IBD）

節點要從創世區塊驗證到最新區塊。在 SSD 和一般寬頻上通常需要一到數天，瓶頸多半是磁碟與 CPU。可以先把快取調大，同步完再調回：

```ini
dbcache=4096   # 單位 MB；依可用記憶體調整
```

Bitcoin Core 預設會略過一段已知歷史區塊的腳本檢查（[assumevalid](/tech/bitcoin-core/assumevalid/)），其餘規則照常全部驗證。

## 5. 設定檔

`~/.bitcoin/bitcoin.conf` 的最小範例：

```ini
server=1        # 開放本機 RPC，給 bitcoin-cli 與錢包軟體用
txindex=0       # 不需要查任意交易就保持關閉，省空間
# prune=10000   # 磁碟不夠時打開，單位 MB（見下方）
```

**RPC 認證不要寫明文密碼**。只在本機使用時，`bitcoin-cli` 會自動讀取資料目錄裡的 `.cookie`，不用設任何帳密。需要讓別的程式連線時，用原始碼裡的 `share/rpcauth/rpcauth.py` 產生一行 `rpcauth=…` 放進設定檔，而不是 `rpcuser` / `rpcpassword`。RPC 埠不要對外開放。詳見 [RPC 指南](/tech/bitcoin-core/rpc-guide/)。

## 磁碟不夠時：修剪模式

```ini
prune=10000   # 保留約 10 GB 的區塊檔，最小 550
```

修剪節點一樣從頭驗證每個區塊，只是驗證完就刪掉舊的區塊檔。代價是不能提供歷史區塊給其他節點，也不能用 `txindex`，錢包若要掃描很久以前的交易會需要重新下載。細節見[修剪模式](/tech/bitcoin-core/pruning/)。

## 升級

新版本發布時，重複第 1 到 3 步（下載、兩層驗證、安裝），停掉 `bitcoind` 再啟動新版即可，區塊資料會沿用。先讀該版的發行說明，留意被移除或改名的設定。

## 延伸閱讀

- [Bitcoin Core 下載頁與驗證說明](https://bitcoincore.org/en/download/)
- [bitcoin-core/guix.sigs](https://github.com/bitcoin-core/guix.sigs)：建置者公鑰與簽章
- 本站：[執行一個全節點](/learn/basics/running-node/)、[初始區塊下載](/tech/bitcoin-core/ibd/)、[資料目錄](/tech/bitcoin-core/data-directory/)、[修剪模式](/tech/bitcoin-core/pruning/)
