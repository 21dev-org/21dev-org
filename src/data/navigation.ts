export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavSection {
  title: string;
  description?: string;
  links: NavLink[];
}

export interface MegaMenuItem {
  label: string;
  href: string;
  featured?: {
    title: string;
    description: string;
    href: string;
    image?: string;
  };
  sections: NavSection[];
}

export const navigation: MegaMenuItem[] = [
  {
    label: '學習',
    href: '/learn/',
    featured: {
      title: '開始學習比特幣',
      description: '從零開始理解比特幣的完整指南',
      href: '/learn/basics/what-is-bitcoin',
    },
    sections: [
      {
        title: '入門基礎',
        links: [
          { label: '什麼是比特幣', href: '/learn/basics/what-is-bitcoin' },
          { label: '比特幣如何運作', href: '/learn/basics/how-bitcoin-works' },
          { label: '錢包使用指南', href: '/learn/basics/wallet-guide' },
        ],
      },
      {
        title: '進階知識',
        links: [
          { label: 'UTXO 模型', href: '/learn/intermediate/utxo-model' },
          { label: '交易結構', href: '/learn/intermediate/transaction-structure' },
          { label: '腳本系統基礎', href: '/learn/intermediate/script-basics' },
        ],
      },
      {
        title: '深入技術',
        links: [
          { label: 'Script 語言', href: '/learn/advanced/script-language' },
          { label: 'Taproot 升級', href: '/learn/advanced/taproot' },
        ],
      },
    ],
  },
  {
    label: '書籍',
    href: '/books/',
    featured: {
      title: '精選翻譯書籍',
      description: '社群翻譯的經典比特幣技術書籍',
      href: '/books/',
    },
    sections: [
      {
        title: '核心經典',
        links: [
          { label: '精通比特幣 第二版', href: '/books/mastering-bitcoin' },
          { label: '精通比特幣 第三版', href: '/books/mastering-bitcoin-3rd' },
          { label: 'Bitcoin 程式設計', href: '/books/programming-bitcoin' },
        ],
      },
      {
        title: '閃電網路',
        links: [{ label: '精通閃電網路', href: '/books/mastering-lightning' }],
      },
      {
        title: '歷史與白皮書',
        links: [
          { label: '區塊大小戰爭', href: '/books/blocksize-war' },
          { label: '白皮書', href: '/books/whitepapers' },
        ],
      },
    ],
  },
  {
    label: '技術',
    href: '/tech/',
    sections: [
      {
        title: 'Bitcoin Core',
        description: '比特幣核心協議與開發',
        links: [
          { label: '架構概述', href: '/tech/bitcoin-core/' },
          { label: '參與開發', href: '/tech/bitcoin-core/contribute' },
        ],
      },
      {
        title: '閃電網路',
        description: 'Layer 2 擴展方案',
        links: [
          { label: '運作原理', href: '/tech/lightning/' },
          { label: '實作指南', href: '/tech/lightning/implementations' },
        ],
      },
      {
        title: 'Nostr',
        description: '去中心化社交協議',
        links: [
          { label: '協議介紹', href: '/tech/nostr/' },
          { label: '協議詳解', href: '/tech/nostr/protocol' },
          { label: '客戶端', href: '/tech/nostr/clients' },
        ],
      },
    ],
  },
  {
    label: '量子安全',
    href: '/quantum/',
    featured: {
      title: '量子威脅總覽',
      description: '橢圓曲線被攻破了嗎？用互動圖表看懂真相與遷移路線',
      href: '/quantum/',
    },
    sections: [
      {
        title: '原理',
        links: [
          { label: '橢圓曲線互動實驗室', href: '/quantum/elliptic-curves' },
          { label: 'Shor 演算法', href: '/quantum/shor' },
          { label: 'Grover 與挖礦', href: '/quantum/grover' },
        ],
      },
      {
        title: '風險',
        links: [
          { label: '哪些比特幣會曝險', href: '/quantum/exposure' },
          { label: '量子資源估算', href: '/quantum/resources' },
          { label: '謠言查核', href: '/quantum/fact-check' },
        ],
      },
      {
        title: '對策',
        links: [
          { label: '後量子簽章', href: '/quantum/post-quantum-signatures' },
          { label: 'BIP-360 / 361 遷移', href: '/quantum/migration' },
        ],
      },
    ],
  },
  {
    label: 'BIPs',
    href: '/bips/',
    sections: [
      {
        title: '核心 BIPs',
        links: [
          { label: 'BIP-0001: BIP 流程', href: '/bips/bip-0001' },
          { label: 'BIP-0032: HD 錢包', href: '/bips/bip-0032' },
          { label: 'BIP-0039: 助記詞', href: '/bips/bip-0039' },
          { label: 'BIP-0044: 派生路徑', href: '/bips/bip-0044' },
        ],
      },
      {
        title: 'SegWit & Taproot',
        links: [
          { label: 'BIP-0141: SegWit', href: '/bips/bip-0141' },
          { label: 'BIP-0173: Bech32', href: '/bips/bip-0173' },
          { label: 'BIP-0340: Schnorr', href: '/bips/bip-0340' },
          { label: 'BIP-0341: Taproot', href: '/bips/bip-0341' },
        ],
      },
    ],
  },
  {
    label: '資源',
    href: '/glossary/',
    featured: {
      title: '比特幣術語詞典',
      description: '200+ 專有名詞中文解釋',
      href: '/glossary/',
    },
    sections: [
      {
        title: '參考資源',
        links: [
          { label: '術語詞典', href: '/glossary/' },
          { label: '常見問題 FAQ', href: '/faq/' },
          { label: '線上工具', href: '/tools/' },
        ],
      },
      {
        title: '歷史與人物',
        links: [
          { label: '比特幣大事記', href: '/timeline/' },
          { label: '重要人物', href: '/notable-figures/' },
        ],
      },
      {
        title: '更多',
        links: [
          { label: '文章', href: '/blog/' },
          { label: '最近更新', href: '/updates' },
          { label: '活動', href: '/events/' },
          { label: '影片', href: '/videos/' },
        ],
      },
    ],
  },
];

export const simpleNavItems: NavLink[] = [];

export const secondaryNav = [
  { label: '關於', href: '/about' },
  { label: '貢獻', href: '/contribute' },
];

export const footerNav = {
  resources: {
    title: '資源',
    links: [
      { label: '學習中心', href: '/learn/' },
      { label: '書籍資源', href: '/books/' },
      { label: '術語詞典', href: '/glossary/' },
      { label: '常見問題', href: '/faq/' },
      { label: '線上工具', href: '/tools/' },
      { label: '文章', href: '/blog/' },
    ],
  },
  technology: {
    title: '技術',
    links: [
      { label: 'Bitcoin Core', href: '/tech/bitcoin-core/' },
      { label: '閃電網路', href: '/tech/lightning/' },
      { label: 'Nostr', href: '/tech/nostr/' },
      { label: 'BIP 文件', href: '/bips/' },
      { label: '量子安全', href: '/quantum/' },
    ],
  },
  community: {
    title: '社群',
    links: [
      { label: '貢獻指南', href: '/contribute' },
      {
        label: 'Signal 群組',
        href: 'https://signal.group/#CjQKIKEW5NtKmgLKX9JOei4GOaTCl1enEIOpFC1R6vjm5_RCEhD3TXZew1_1HSLkD9sh8r5K',
      },
    ],
  },
  about: {
    title: '關於',
    links: [
      { label: '關於我們', href: '/about' },
      { label: 'GitHub', href: 'https://github.com/21dev-org' },
    ],
  },
};
