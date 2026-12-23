export interface BookLink {
  label: string;
  url: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  /** 完整作者名單，以半形逗號分隔（BookCard 依逗號拆開顯示） */
  author: string;
  translator: string;
  /** 繁體中文譯本網址 */
  externalUrl: string;
  description: string;
  topics: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  /** 只在有第一手來源可查時才填 */
  pages?: number;
  year: number;
  /** 原著出版者 */
  publisher?: string;
  /** 原著出版時間（依版權頁或發布公告） */
  published?: string;
  /** 原著的公開來源（GitHub 儲存庫或官方頁面） */
  originalSource?: BookLink;
  /** 原著授權，連同查證來源 */
  license?: {
    label: string;
    url?: string;
    source: BookLink;
    note?: string;
  };
  /** 譯本的原始碼儲存庫 */
  translationRepo?: string;
  /** 譯本網站或儲存庫自己標示的授權；沒有標示就不填 */
  translationLicense?: {
    label: string;
    source: BookLink;
  };
  /** 已被哪一本（id）取代 */
  supersededBy?: string;
}

export const books: Book[] = [
  {
    id: 'mastering-bitcoin-3rd',
    title: '精通比特幣 第三版',
    subtitle: 'Mastering Bitcoin, 3rd Edition',
    author: 'Andreas M. Antonopoulos, David A. Harding',
    translator: 'Dr. Awesome Doge',
    externalUrl: 'https://bitcoinbook-3nd-zh.doge.tg/',
    description:
      '2023 年第三版的繁體中文全譯本：14 章加 3 篇附錄，從金鑰、地址、錢包、交易，到 Taproot、Tapscript、Schnorr 簽章、手續費追加與閃電網路。',
    topics: ['Taproot', 'Schnorr 簽章', '手續費', '錢包'],
    difficulty: 'intermediate',
    year: 2023,
    publisher: "O'Reilly Media",
    published: '2023 年 11 月（第三版）',
    originalSource: {
      label: 'github.com/bitcoinbook/bitcoinbook',
      url: 'https://github.com/bitcoinbook/bitcoinbook',
    },
    license: {
      label: 'CC BY-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: {
        label: '原著儲存庫 LICENSE',
        url: 'https://github.com/bitcoinbook/bitcoinbook/blob/develop/LICENSE',
      },
    },
    translationRepo: 'https://github.com/awesome-doge/bitcoinbook-3nd-zh',
    translationLicense: {
      label: 'CC BY-SA 4.0',
      source: { label: '譯本網站首頁', url: 'https://bitcoinbook-3nd-zh.doge.tg/' },
    },
  },
  {
    id: 'mastering-bitcoin',
    title: '精通比特幣 第二版',
    subtitle: 'Mastering Bitcoin, 2nd Edition',
    author: 'Andreas M. Antonopoulos',
    translator: 'Cypherpunks Core',
    externalUrl: 'https://mastering-bitcoin.doge.tg/',
    description:
      '2017 年第二版的譯本，已由第三版取代。內容涵蓋交易、錢包、腳本、隔離見證、網路與挖礦，但成書早於 Taproot 與 Schnorr 簽章。',
    topics: ['交易', '錢包', '隔離見證', '挖礦'],
    difficulty: 'intermediate',
    year: 2017,
    publisher: "O'Reilly Media",
    published: '2017 年 6 月（第二版）',
    originalSource: {
      label: 'github.com/bitcoinbook/bitcoinbook（second_edition_print3）',
      url: 'https://github.com/bitcoinbook/bitcoinbook/tree/second_edition_print3',
    },
    license: {
      label: 'CC BY-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: {
        label: '原著儲存庫 LICENSE',
        url: 'https://github.com/bitcoinbook/bitcoinbook/blob/develop/LICENSE',
      },
    },
    translationRepo: 'https://github.com/awesome-doge/bitcoinbook_2nd_zh',
    supersededBy: 'mastering-bitcoin-3rd',
  },
  {
    id: 'programming-bitcoin',
    title: 'Bitcoin 程式設計',
    subtitle: 'Programming Bitcoin',
    author: 'Jimmy Song',
    translator: 'Dr. Awesome Doge',
    externalUrl: 'https://programming-bitcoin-zh.doge.tg/',
    description:
      '用 Python 從有限體與橢圓曲線寫起，一路實作序列化、交易、Script、P2SH、區塊、網路、SPV 與隔離見證，每章附練習。',
    topics: ['Python', '橢圓曲線', '交易', 'Script'],
    difficulty: 'advanced',
    year: 2019,
    publisher: "O'Reilly Media",
    published: '2019 年 3 月（第一版）',
    originalSource: {
      label: 'github.com/jimmysong/programmingbitcoin',
      url: 'https://github.com/jimmysong/programmingbitcoin',
    },
    license: {
      label: 'CC BY-NC-ND 4.0（儲存庫 README 的說明）',
      url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
      source: {
        label: '原著儲存庫 README',
        url: 'https://github.com/jimmysong/programmingbitcoin#license',
      },
      note: '儲存庫沒有 LICENSE 檔，README 寫的是本書「出版後將以 CC-BY-NC-ND 授權」。',
    },
    translationRepo: 'https://github.com/awesome-doge/programming-bitcoin-zh',
    translationLicense: {
      label: 'CC BY-NC-ND 4.0',
      source: {
        label: '譯本儲存庫 README',
        url: 'https://github.com/awesome-doge/programming-bitcoin-zh',
      },
    },
  },
  {
    id: 'mastering-lightning',
    title: '精通閃電網路',
    subtitle: 'Mastering the Lightning Network',
    author: 'Andreas M. Antonopoulos, Olaoluwa Osuntokun, René Pickhardt',
    translator: 'Dr. Awesome Doge',
    externalUrl: 'https://lnbook-zh.doge.tg/',
    description:
      '閃電網路的技術專書：前半講概念、錢包與節點操作，後半逐層解說支付通道、HTLC、洋蔥路由、gossip、路徑搜尋、傳輸加密與發票。',
    topics: ['支付通道', 'HTLC', '洋蔥路由', '發票'],
    difficulty: 'advanced',
    year: 2021,
    publisher: "O'Reilly Media",
    published: '2021 年 12 月（第一版）',
    originalSource: {
      label: 'github.com/lnbook/lnbook',
      url: 'https://github.com/lnbook/lnbook',
    },
    license: {
      label: 'CC BY-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: {
        label: '原著儲存庫 LICENSE.md 與 README',
        url: 'https://github.com/lnbook/lnbook/blob/develop/LICENSE.md',
      },
      note: '同一儲存庫的 copyright.html（印刷版版權頁）寫的是 CC BY-NC-ND 4.0，與 LICENSE.md 不一致。',
    },
    translationRepo: 'https://github.com/awesome-doge/lnbook',
    translationLicense: {
      label: 'CC BY-SA 4.0',
      source: { label: '譯本網站「關於本書」', url: 'https://lnbook-zh.doge.tg/' },
    },
  },
  {
    id: 'blocksize-war',
    title: '區塊大小戰爭',
    subtitle: 'The Blocksize War',
    author: 'Jonathan Bier',
    translator: '未署名',
    externalUrl: 'https://the-blocksize-war.doge.tg/',
    description:
      '2015 年 8 月到 2017 年 11 月比特幣區塊大小之爭的編年史，共 21 章，2021 年 3 月出版，同時在 BitMEX Research 部落格逐週連載。',
    topics: ['歷史', '治理', '分叉', 'SegWit'],
    difficulty: 'beginner',
    year: 2021,
    publisher: '獨立出版（Amazon 販售），BitMEX Research 部落格同步連載',
    published: '2021 年 3 月',
    originalSource: {
      label: 'BitMEX Research 出版公告（Internet Archive 存檔）',
      url: 'https://web.archive.org/web/20250805204949/https://blog.bitmex.com/the-blocksize-war/',
    },
    translationRepo: 'https://github.com/awesome-doge/the-blocksize-war',
  },
  {
    id: 'bitcoin-whitepaper',
    title: '比特幣白皮書',
    subtitle: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    author: 'Satoshi Nakamoto',
    translator: 'Cypherpunks Core',
    externalUrl: 'https://cypherpunks-core.github.io/books/BitcoinWhitePaper/',
    description:
      '中本聰 2008 年發表的比特幣原始論文，共 9 頁：交易、時間戳伺服器、工作量證明、網路、激勵、簡化支付驗證與隱私。',
    topics: ['白皮書', '工作量證明', '歷史'],
    difficulty: 'intermediate',
    pages: 9,
    year: 2008,
    originalSource: { label: 'bitcoin.org/bitcoin.pdf', url: 'https://bitcoin.org/bitcoin.pdf' },
    translationRepo: 'https://github.com/cypherpunks-core/bitcoin_whitepaper_zh',
  },
  {
    id: 'lightning-whitepaper',
    title: '閃電網路白皮書',
    subtitle: 'The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments',
    author: 'Joseph Poon, Thaddeus Dryja',
    translator: 'Cypherpunks Core',
    externalUrl: 'https://cypherpunks-core.github.io/books/LightningNetworkWhitePaper/',
    description:
      '提出以可撤銷的承諾交易與 HTLC 把雙向支付通道連成網路的論文。lightning.network 上的版本是 2016 年 1 月 14 日的草稿 0.5.9.2。',
    topics: ['白皮書', '支付通道', 'HTLC'],
    difficulty: 'advanced',
    pages: 59,
    year: 2016,
    originalSource: {
      label: 'lightning.network/lightning-network-paper.pdf',
      url: 'https://lightning.network/lightning-network-paper.pdf',
    },
    translationRepo: 'https://github.com/cypherpunks-core/lightning_network_whitepaper_zh',
  },
];

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function getBooksByDifficulty(difficulty: Book['difficulty']): Book[] {
  return books.filter((book) => book.difficulty === difficulty);
}
