/**
 * What a commit that changed many pages actually did, in one sentence, keyed
 * by full SHA. Shown on /updates/ and in /updates.xml where such a commit is a
 * single entry. A commit without a note shows its type and page count only.
 */
export const updateNotes: Record<string, string> = {
  adfefda599ca7594115eeef446ee78027dbfb68a:
    '事實更正有三處：潛艇交換的時間鎖順序、節點所需硬碟、CVE-2025-62861 的修正版本。其餘頁面是用語與標題統一（靜默支付、中繼資料、粉塵門檻）。',
  b5c47eb19a8ed30b45893627ddaef4b0f6276b49:
    '更正 Schnorr 專利到期日、avoid_reuse 的適用範圍與白皮書表格中 z 的定義，並修復兩則圖說裡消失的腳本符號。',
  e512b796c0355010e6e53bf5738f3da91e8db570:
    'Bitcoin Core 頁逐句對照 32.1 版原始碼與發布說明，修正不符之處。',
  d638c5dcfce770b663697c65dcc9ac49ba787fa5: 'Nostr 頁逐句對照目前的 NIP 原文，修正不符之處。',
  '30166ecbfadd5e516504fb90f97b5ec590a43f87':
    '學習頁與閃電網路頁裡標了日期的說法重新查證，更新錢包、LSP 與節點軟體的現況。',
  ca685ff6788fd5985d953c126295ce25ccb29001: '詞典其餘詞條補上實例、常見誤解與規格出處。',
  '432ee836bb9d0c7cc8a45479db6b5cf5fd34e52f':
    '節點的網路位址統一寫作「位址」，與收款用的「地址」分開。',
  '24fc49dfc02280845210430faffa1498b21d8d0e':
    '區塊時間戳改寫為以節點自己的時鐘檢查；版本位元訊號、v2 傳輸、RBF 與區塊補貼等說法標明版本或日期。',
  '00b1d65a1035b15880ccb44d1deee2e2a2f38d75':
    '會隨時間改變的說法標明對應的 Bitcoin Core 版本、BIP 狀態或日期。',
  '28b032ce9fa9f25d77c1d07f02c2f44f25194d1a':
    '功能位表補齊 BOLT 9 的項目，HTLC 上限補上 zero_fee_commitments 通道的 114 個，並標明各提案進度的日期。',
  f112b8d9c6008ac1f48c0961d5e427c2cef99b5b: '「key」的譯名統一為「金鑰」，並調整相關標題。',
  '7b2ff5c337e1a4e52ae396e7c4c2e16450345056': '內容較短的閃電網路頁補上圖解與 BOLT、bLIP 出處。',
  '9f019a63d9097ea6f32e09ca8dd86a97cb1e6465': '學習頁的階段名稱與難度標籤統一。',
  aaeb1f3683d4a6ef7c535d22905d945176928c78:
    '學習中心的閃電網路頁重寫：加上重點摘要、互動圖與規格出處，並修正金額單位的範例。',
  d0cc2965e9188f019818be333591a0df92febeae: 'BIP 解說依 BIP 原文重寫，加入互動圖解。',
  '09ebff8f0fd660a72906842e7992653a5513132e': 'BIP 解說依 BIP 原文重寫，加入互動圖解。',
  f7b568e03c229d92788c67affdf5b1ee35939c6a: 'BIP 解說依 BIP 原文重寫，加入互動圖解。',
  bb20ff2c2661fea083ae781e695a30c44c5b50f4: 'BIP 解說依 BIP 原文重寫，加入互動圖解。',
  b205858c14b84d42d0692f9d1fbcc824782bdcbb:
    '依 BOLT、bLIP 與 LUD 原文逐條核對閃電網路頁，修正不符的地方。',
  '0995994e22e370a2dbca3c10f25cd44cfc7f154e': '閃電網路步驟圖的顏色意義統一。',
  '7970ddd7572854d396f16236a5837c4f54038cfe':
    '閃電網路頁重新排定閱讀順序，上一頁與下一頁依此連結。',
  '47d14f22756bb1e3145780f525cb29ed4882ad14': 'Nostr 頁依 NIP 原文重寫，加入可操作的圖解。',
  e5cadadd942c45980d06be389589e6f04582e818: 'Nostr 頁依 NIP 原文重寫，加入可操作的圖解。',
  '2dd0e2127df63ee8c73f0b9e8664de8dfa696514': 'Nostr 頁依 NIP 原文重寫，加入可操作的圖解。',
  '14fa5d05ce8315467c145e560868b83ef1e51d5c': 'Nostr 頁依 NIP 原文重寫，加入可操作的圖解。',
  fd031168f6930dcace7a7e2eac0bc155f57316de: 'Nostr 頁依 NIP 原文重寫，加入可操作的圖解。',
  c88484f39b0286b9ca66c21cde88adbe21ef169e:
    '依 Bitcoin Core 30.0 到 32.1 的發布說明逐條核對並修正。',
};
