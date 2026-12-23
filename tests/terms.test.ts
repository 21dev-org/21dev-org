import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Taiwan usage across the site's own text. Glossary `aliases:` lines are
 * exempt (they hold variant spellings on purpose, so search finds them).
 * Quotes of other people's words are not expected in these files.
 */
const BANNED: [RegExp, string][] = [
  [/運行/, '執行'],
  [/設置/, '設定'],
  [/默認/, '預設'],
  [/信息/, '資訊／訊息'],
  [/網絡/, '網路'],
  [/軟件/, '軟體'],
  [/質量/, '品質'],
  [/密鑰/, '金鑰'],
  [/校驗/, '檢查碼'],
  [/智能合約/, '智慧合約'],
  [/數位簽名|Schnorr 簽名|ECDSA 簽名|多重簽名|門檻簽名|聚合簽名|適配器簽名/, '…簽章'],
  [/交易池/, '記憶池'],
  [/套件中繼/, '交易包中繼'],
  [/區塊標頭/, '區塊頭'],
  [/表情包/, '迷因圖'],
  [/信號/, '訊號'],
  [/(?<!網)域名/, '網域'],
  [/派生/, '衍生'],
  // 位址 stays for network addresses (IP／onion／節點位址); wallet addresses are 地址
  [/(錢包|收款|比特幣|Taproot|SegWit|P2[A-Z]+|找零|Bech32m?|閃電)位址/, '地址'],
  [/(IP|IPv[46]|onion|Tor|I2P|網路|節點) ?地址/, '位址'],
  [/用戶端/, '客戶端'],
  [/默克爾/, 'Merkle'],
  [/回滾/, '撤銷／退回'],
  [/最低中繼費/, '最低轉發費率'],
  [/簽名/, '簽章（名詞）／簽署（動詞）'],
  [/通用消息/, '通用訊息'],
  [/(^|[^推])導出/, '匯出（export）或推導出（derive）'],
];

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : /\.(astro|ts|md|mdx)$/.test(n) ? [p] : [];
  });

describe('terms: Taiwan usage', () => {
  it('no banned or drifting terms outside glossary aliases', () => {
    const hits: string[] = [];
    for (const file of walk('src')) {
      readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (/^aliases:/.test(line)) return;
          for (const [re, use] of BANNED) {
            const m = line.match(re);
            if (m) hits.push(`${file}:${i + 1} 「${m[0]}」→ ${use}`);
          }
        });
    }
    expect(hits).toEqual([]);
  });
});
