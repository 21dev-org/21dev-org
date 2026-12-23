// 比特幣大事件資料結構
export interface BitcoinMilestone {
  id: string;
  date: string; // 格式: "YYYY-MM-DD"
  title: string;
  titleEn?: string;
  description: string;
  category: 'genesis' | 'technical' | 'adoption' | 'regulatory' | 'market' | 'community';
  significance: 'critical' | 'major' | 'notable';
  relatedBips?: string[];
  links?: {
    label: string;
    url: string;
  }[];
  blockHeight?: number;
}

// 特殊節日資料結構
export interface BitcoinHoliday {
  id: string;
  date: string; // 格式: "MM-DD" (每年固定日期)
  name: string;
  nameEn?: string;
  description: string;
  origin?: string;
  icon?: string;
  celebrationIdeas?: string[];
}

// 比特幣歷史大事件
export const bitcoinMilestones: BitcoinMilestone[] = [
  // ===== 前比特幣時代 (Pre-Bitcoin Era) =====
  {
    id: 'chaum-blind-signatures',
    date: '1982-08-01',
    title: 'David Chaum 發明盲簽章',
    titleEn: 'David Chaum Invents Blind Signatures',
    description:
      "David Chaum 的論文〈Blind Signatures for Untraceable Payments〉在 1982 年 8 月的 Crypto '82 會議發表（論文集 1983 年出版，此處日期以月計），提出讓付款無法被追蹤的盲簽章，成為後來電子現金研究的基礎。",
    category: 'genesis',
    significance: 'notable',
    links: [
      {
        label: '論文（Springer）',
        url: 'https://link.springer.com/chapter/10.1007/978-1-4757-0602-4_18',
      },
    ],
  },
  {
    id: 'digicash',
    date: '1989-01-01',
    title: 'DigiCash 成立',
    titleEn: 'DigiCash Founded',
    description:
      'David Chaum 於 1989 年在阿姆斯特丹創立 DigiCash（此處日期以年計），開發以盲簽章為基礎的電子現金系統 eCash；公司於 1998 年申請破產。',
    category: 'genesis',
    significance: 'notable',
    links: [{ label: '了解 David Chaum', url: '/notable-figures/david-chaum' }],
  },
  {
    id: 'cypherpunks-list',
    date: '1992-09-01',
    title: '密碼龐克郵件列表成立',
    titleEn: 'Cypherpunks Mailing List Founded',
    description:
      'Eric Hughes、Timothy May 和 John Gilmore 於 1992 年 9 月發起密碼龐克郵件列表（確切日期說法不一，此處以月計），成為討論隱私技術與數位現金的主要社群。',
    category: 'genesis',
    significance: 'major',
  },
  {
    id: 'cypherpunk-manifesto',
    date: '1993-03-09',
    title: '密碼龐克宣言',
    titleEn: "A Cypherpunk's Manifesto",
    description:
      'Eric Hughes 發表《密碼龐克宣言》，宣告「隱私是電子時代開放社會的必要條件」，為比特幣的哲學理念奠定基礎。',
    category: 'genesis',
    significance: 'major',
    links: [{ label: '閱讀宣言', url: 'https://www.activism.net/cypherpunk/manifesto.html' }],
  },
  {
    id: 'hashcash',
    date: '1997-03-28',
    title: 'HashCash 發明',
    titleEn: 'HashCash Invented',
    description:
      'Adam Back 在密碼龐克郵件列表宣布 Hashcash，以工作量證明（Proof of Work）提高大量寄送垃圾郵件的成本；比特幣挖礦沿用了這個概念。',
    category: 'genesis',
    significance: 'critical',
    links: [{ label: '原始公告', url: 'http://www.hashcash.org/papers/announce.txt' }],
  },
  {
    id: 'b-money',
    date: '1998-11-01',
    title: 'b-money 提案',
    titleEn: 'b-money Proposal',
    description:
      'Wei Dai 於 1998 年 11 月發表 b-money 提案（此處日期以月計），描述一個匿名、分散式的電子現金系統；比特幣白皮書引用了這份提案。',
    category: 'genesis',
    significance: 'major',
    links: [{ label: 'b-money 原文', url: 'http://www.weidai.com/bmoney.txt' }],
  },
  {
    id: 'bit-gold',
    date: '1998-12-01',
    title: 'Bit Gold 構想',
    titleEn: 'Bit Gold Conception',
    description:
      'Nick Szabo 於 1998 年構想 Bit Gold（此處日期以年計，2005 年才在部落格公開發表全文），結合工作量證明與數位稀缺性，常被視為比特幣的前身之一。',
    category: 'genesis',
    significance: 'major',
    links: [{ label: 'Bit Gold 原文', url: 'https://nakamotoinstitute.org/library/bit-gold/' }],
  },
  {
    id: 'rpow',
    date: '2004-08-15',
    title: 'RPOW 系統發布',
    titleEn: 'RPOW System Released',
    description:
      'Hal Finney 發布可重複使用工作量證明（Reusable Proofs of Work，RPOW）系統，讓工作量證明代幣可以在使用者之間轉讓。',
    category: 'genesis',
    significance: 'major',
    links: [{ label: 'RPOW 說明', url: 'https://nakamotoinstitute.org/library/rpow/' }],
  },

  // ===== 2008 =====
  {
    id: 'domain-registered',
    date: '2008-08-18',
    title: 'bitcoin.org 域名註冊',
    titleEn: 'bitcoin.org Domain Registered',
    description:
      'bitcoin.org 網域透過 anonymousspeech.com 匿名註冊，約兩個半月後白皮書在此網域發布。',
    category: 'genesis',
    significance: 'major',
  },
  {
    id: 'whitepaper',
    date: '2008-10-31',
    title: '比特幣白皮書發布',
    titleEn: 'Bitcoin Whitepaper Published',
    description:
      '中本聰在 Cryptography 郵件列表發布《Bitcoin: A Peer-to-Peer Electronic Cash System》，描述以工作量證明解決雙重支付的點對點電子現金系統。',
    category: 'genesis',
    significance: 'critical',
    links: [
      { label: '白皮書 PDF', url: 'https://bitcoin.org/bitcoin.pdf' },
      {
        label: '郵件列表公告',
        url: 'https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html',
      },
      { label: '閱讀白皮書', url: '/books/whitepapers' },
      { label: '了解中本聰', url: '/notable-figures/satoshi-nakamoto' },
    ],
  },

  // ===== 2009 =====
  {
    id: 'genesis-block',
    date: '2009-01-03',
    title: '創世區塊誕生',
    titleEn: 'Genesis Block Mined',
    description:
      '中本聰挖出創世區塊（區塊 0），其 coinbase 內容引用當天《泰晤士報》頭條：「Chancellor on brink of second bailout for banks」。',
    category: 'genesis',
    significance: 'critical',
    links: [
      {
        label: '區塊 0',
        url: 'https://mempool.space/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f',
      },
    ],
    blockHeight: 0,
  },
  {
    id: 'first-version',
    date: '2009-01-08',
    title: 'Bitcoin v0.1 發布',
    titleEn: 'Bitcoin v0.1 Released',
    description:
      '中本聰於美東時間 1 月 8 日在 Cryptography 郵件列表宣布 Bitcoin v0.1 釋出，首版只支援 Windows。',
    category: 'genesis',
    significance: 'critical',
    links: [
      {
        label: 'v0.1 發布公告',
        url: 'https://www.metzdowd.com/pipermail/cryptography/2009-January/014994.html',
      },
    ],
  },
  {
    id: 'first-transaction',
    date: '2009-01-12',
    title: '首筆比特幣交易',
    titleEn: 'First Bitcoin Transaction',
    description:
      '中本聰在區塊 170 向 Hal Finney 轉出 10 BTC，這是已知第一筆人與人之間的比特幣交易。Hal Finney 在兩天前於 Twitter 寫下「Running bitcoin」。',
    category: 'genesis',
    significance: 'critical',
    links: [
      {
        label: '區塊 170',
        url: 'https://mempool.space/block/00000000d1145790a8694403d4063f323d499e655c83426834d4ce2f8dd4a2ee',
      },
      { label: '了解 Hal Finney', url: '/notable-figures/hal-finney' },
    ],
    blockHeight: 170,
  },
  {
    id: 'first-exchange-rate',
    date: '2009-10-05',
    title: '首次匯率定價',
    titleEn: 'First Exchange Rate',
    description:
      'New Liberty Standard 公布首個比特幣匯率：1 美元 = 1,309.03 BTC，依挖礦所需電費計算。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'NLS 2009 匯率頁（存檔）',
        url: 'https://web.archive.org/web/20220926164707/http://newlibertystandard.wikifoundry.com/page/2009%20Exchange%20Rate',
      },
    ],
  },
  {
    id: 'first-btc-fiat',
    date: '2009-10-12',
    title: '首筆法幣交易',
    titleEn: 'First Fiat Transaction',
    description:
      'Martti Malmi 透過 PayPal 向 New Liberty Standard 出售 5,050 BTC，得到 5.02 美元，常被視為第一筆比特幣與法幣的交易。',
    category: 'market',
    significance: 'major',
  },
  {
    id: 'bitcointalk-launch',
    date: '2009-11-22',
    title: 'Bitcointalk 論壇創立',
    titleEn: 'Bitcointalk Forum Launched',
    description:
      '中本聰宣布新的 Bitcoin Forum 上線（後改名 Bitcointalk），論壇由 Martti Malmi 協助架設，至今仍是比特幣早期歷史的主要資料來源。',
    category: 'community',
    significance: 'major',
    links: [
      { label: '中本聰開站文', url: 'https://satoshi.nakamotoinstitute.org/posts/bitcointalk/5/' },
    ],
  },
  {
    id: 'btc-version-0.2',
    date: '2009-12-16',
    title: 'Bitcoin v0.2 發布',
    titleEn: 'Bitcoin v0.2 Released',
    description:
      '中本聰發布 Bitcoin 0.2，新增 Linux 版本（Martti Malmi 移植）、多核心挖礦與 Tor 代理支援。',
    category: 'technical',
    significance: 'notable',
    links: [
      { label: '0.2 發布公告', url: 'https://satoshi.nakamotoinstitute.org/posts/bitcointalk/25/' },
    ],
  },

  // ===== 2010 =====
  {
    id: 'bitcoin-market',
    date: '2010-02-06',
    title: '首個比特幣交易所',
    titleEn: 'First Bitcoin Exchange',
    description:
      'Bitcointalk 使用者 dwdollar 架設的 Bitcoin Market 成立，是最早的比特幣兌換網站之一，交易於 2010 年 3 月 17 日開始。',
    category: 'market',
    significance: 'major',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/Bitcoin_Market' }],
  },
  {
    id: 'pizza-day',
    date: '2010-05-22',
    title: 'Bitcoin Pizza Day',
    titleEn: 'Bitcoin Pizza Day',
    description:
      'Laszlo Hanyecz 以 10,000 BTC 換得兩個披薩，這是已知最早用比特幣購買實體商品的交易。',
    category: 'adoption',
    significance: 'critical',
    links: [
      {
        label: '披薩交易',
        url: 'https://mempool.space/tx/a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d',
      },
    ],
  },
  {
    id: 'mtgox-launch',
    date: '2010-07-17',
    title: 'Mt.Gox 交易所成立',
    titleEn: 'Mt.Gox Exchange Launched',
    description:
      'Jed McCaleb 將 mtgox.com 改為比特幣交易所，之後由 Mark Karpelès 接手；2013 年前後它一度是交易量最大的比特幣交易所。',
    category: 'market',
    significance: 'major',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/Mt._Gox' }],
  },
  {
    id: 'value-overflow',
    date: '2010-08-15',
    title: '價值溢出漏洞',
    titleEn: 'Value Overflow Bug',
    description:
      '一筆交易利用整數溢位漏洞在區塊 74,638 憑空產生約 1,844 億枚比特幣。修正版 0.3.10 隨即發布，修正後的鏈約 8 小時後在區塊 74,691 超越含錯誤交易的鏈。',
    category: 'technical',
    significance: 'major',
    links: [
      { label: 'CVE-2010-5139', url: 'https://nvd.nist.gov/vuln/detail/CVE-2010-5139' },
      {
        label: '區塊 74638',
        url: 'https://mempool.space/block/000000000069e1affe7161ab4bcbeacebb4ddf155b50e807f42de971b688a09b',
      },
    ],
    blockHeight: 74638,
  },
  {
    id: 'gpu-mining',
    date: '2010-09-18',
    title: 'GPU 挖礦程式開源',
    titleEn: 'GPU Miner Source Released',
    description:
      'puddinpop 以 MIT 授權公開其 Windows CUDA 挖礦程式原始碼；在此之前 ArtForz 已自 2010 年 7 月起私下以 GPU 挖礦。',
    category: 'technical',
    significance: 'notable',
    links: [{ label: 'Bitcoin Wiki 歷史頁', url: 'https://en.bitcoin.it/wiki/History' }],
  },
  {
    id: 'slush-pool',
    date: '2010-11-27',
    title: '首個礦池成立',
    titleEn: 'First Mining Pool',
    description:
      'slush 宣布 Bitcoin Pooled Mining（後稱 Slush Pool，2022 年改名 Braiins Pool），是第一個公開的比特幣礦池，於 2010 年 12 月 16 日挖到第一個區塊。',
    category: 'technical',
    significance: 'major',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/Slush_Pool' }],
  },
  {
    id: 'wikileaks-btc',
    date: '2010-12-05',
    title: 'WikiLeaks 事件與比特幣',
    titleEn: 'WikiLeaks and Bitcoin',
    description:
      'WikiLeaks 遭 PayPal 等支付業者停止服務後，社群討論是否鼓勵它接受比特幣捐款。中本聰回覆呼籲 WikiLeaks 不要使用比特幣，認為這個年輕的專案還承受不起這種關注。',
    category: 'community',
    significance: 'notable',
    links: [
      { label: '中本聰原文', url: 'https://satoshi.nakamotoinstitute.org/posts/bitcointalk/523/' },
    ],
  },
  {
    id: 'satoshi-last-post',
    date: '2010-12-12',
    title: '中本聰最後論壇發言',
    titleEn: "Satoshi's Last Forum Post",
    description:
      '中本聰在 Bitcointalk 發表 0.3.19 版說明（加入 DoS 防護、移除 safe mode），這是已知最後一篇論壇文章。',
    category: 'community',
    significance: 'critical',
    links: [
      {
        label: '最後一篇文章',
        url: 'https://satoshi.nakamotoinstitute.org/posts/bitcointalk/543/',
      },
    ],
  },

  // ===== 2011 =====
  {
    id: 'silk-road',
    date: '2011-01-01',
    title: 'Silk Road 上線',
    titleEn: 'Silk Road Launches',
    description:
      '暗網市場 Silk Road 約於 2011 年初上線（美國檢方起訴書稱約 2011 年 1 月建立，此處日期以月計），以比特幣作為支付方式，使比特幣的匿名性受到廣泛討論。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'SDNY 起訴新聞稿',
        url: 'https://www.justice.gov/usao/nys/pressreleases/February14/RossUlbrichtIndictmentPR.php',
      },
    ],
  },
  {
    id: 'parity-with-usd',
    date: '2011-02-09',
    title: '比特幣首次達到 1 美元',
    titleEn: 'Bitcoin Reaches $1 USD',
    description: '比特幣在 Mt.Gox 首次觸及 1 美元，與美元平價。',
    category: 'market',
    significance: 'major',
    links: [{ label: 'Bitcoin Wiki 歷史頁', url: 'https://en.bitcoin.it/wiki/History' }],
  },
  {
    id: 'time-cover',
    date: '2011-04-16',
    title: '《時代》雜誌網站報導比特幣',
    titleEn: 'TIME Magazine Covers Bitcoin',
    description:
      '《時代》雜誌 Techland 專欄刊出 Jerry Brito 的〈Online Cash Bitcoin Could Challenge Governments, Banks〉，是比特幣早期的主流媒體報導之一。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: 'TIME 原文（存檔）',
        url: 'https://web.archive.org/web/20260418013501/https://techland.time.com/2011/04/16/online-cash-bitcoin-could-challenge-governments/',
      },
    ],
  },
  {
    id: 'satoshi-last-email',
    date: '2011-04-23',
    title: '中本聰最後郵件',
    titleEn: "Satoshi's Last Email",
    description:
      '中本聰在給 Mike Hearn 的郵件中寫道已「轉向其他事情」（moved on to other things），這是已知最後幾封私人郵件之一。',
    category: 'community',
    significance: 'critical',
    links: [
      {
        label: 'Mike Hearn 公開的郵件',
        url: 'https://plan99.net/~mike/satoshi-emails/thread5.html',
      },
    ],
  },
  {
    id: 'bitpay-founded',
    date: '2011-05-01',
    title: 'BitPay 成立',
    titleEn: 'BitPay Founded',
    description:
      '比特幣支付處理商 BitPay 於 2011 年 5 月成立（此處日期以月計），讓商家接受比特幣付款並可結算為法幣。',
    category: 'adoption',
    significance: 'notable',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/BitPay' }],
  },
  {
    id: 'gavin-cia',
    date: '2011-06-01',
    title: 'Gavin Andresen 向 CIA 介紹比特幣',
    titleEn: 'Gavin Andresen Presents to CIA',
    description:
      '比特幣首席開發者 Gavin Andresen 於 2011 年 6 月受 In-Q-Tel 邀請，在中央情報局（CIA）總部的新興技術研討會介紹比特幣（確切日期未公開，此處以月計）；4 月 27 日已在論壇公開這項行程。',
    category: 'regulatory',
    significance: 'notable',
  },
  {
    id: 'first-1000',
    date: '2011-06-08',
    title: '價格首次突破 30 美元',
    titleEn: 'Price Reaches $30',
    description:
      'Mt.Gox 價格於 6 月 8 日達到 31.91 美元的高點，短短數月內從 1 美元上漲約 30 倍，之後數日即大幅回落。',
    category: 'market',
    significance: 'notable',
    links: [{ label: 'Bitcoin Wiki 歷史頁', url: 'https://en.bitcoin.it/wiki/History' }],
  },
  {
    id: 'mtgox-hack-2011',
    date: '2011-06-19',
    title: 'Mt.Gox 遭駭客攻擊',
    titleEn: 'Mt.Gox Hacked',
    description:
      'Mt.Gox 的管理帳號遭盜用，攻擊者大量拋售使該平台價格在數分鐘內從約 17.5 美元跌至 0.01 美元，使用者資料庫同時外洩。',
    category: 'market',
    significance: 'major',
    links: [{ label: 'Bitcoin Wiki 歷史頁', url: 'https://en.bitcoin.it/wiki/History' }],
  },
  {
    id: 'eff-accepts-btc',
    date: '2011-06-20',
    title: 'EFF 停止接受比特幣捐款',
    titleEn: 'EFF Stops Accepting Bitcoin',
    description:
      '電子前線基金會（EFF）在試收比特幣捐款數個月後宣布停止，理由是法律狀態不明，並將累積的比特幣轉給 Bitcoin Faucet。',
    category: 'adoption',
    significance: 'notable',
    links: [{ label: 'EFF 公告', url: 'https://www.eff.org/deeplinks/2011/06/eff-and-bitcoin' }],
  },
  {
    id: 'bip-process',
    date: '2011-08-19',
    title: 'BIP 流程建立',
    titleEn: 'BIP Process Established',
    description:
      'Amir Taaki 提出 BIP-0001，建立比特幣改進提案（Bitcoin Improvement Proposal）流程，作為協定變更的標準化提案格式。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0001'],
  },

  // ===== 2012 =====
  {
    id: 'bip32-hd-wallets',
    date: '2012-02-11',
    title: 'HD 錢包標準',
    titleEn: 'HD Wallets Standard',
    description:
      'Pieter Wuille 提出 BIP-32 階層確定性錢包（HD Wallet）標準，可從單一種子推導出整棵金鑰樹。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0032'],
  },
  {
    id: 'btc-magazine',
    date: '2012-05-01',
    title: 'Bitcoin Magazine 創刊',
    titleEn: 'Bitcoin Magazine Launched',
    description:
      '由 Mihai Alisie 與 Vitalik Buterin 等人創辦的《Bitcoin Magazine》第一期付印，是最早專門報導比特幣的刊物之一。',
    category: 'community',
    significance: 'notable',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/Bitcoin_Magazine' }],
  },
  {
    id: 'coinbase-founded',
    date: '2012-06-01',
    title: 'Coinbase 成立',
    titleEn: 'Coinbase Founded',
    description:
      'Brian Armstrong 與 Fred Ehrsam 於 2012 年創立 Coinbase（此處日期以月計），後來成為美國最大的加密貨幣交易所之一。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'Coinbase S-1 公開說明書',
        url: 'https://www.sec.gov/Archives/edgar/data/1679788/000162828021003168/coinbaseglobalincs-1.htm',
      },
    ],
  },
  {
    id: 'bitcoin-foundation',
    date: '2012-09-27',
    title: '比特幣基金會成立',
    titleEn: 'Bitcoin Foundation Founded',
    description: '比特幣基金會成立，宣稱宗旨為推動比特幣的標準化、保護與推廣。',
    category: 'community',
    significance: 'notable',
    links: [{ label: 'Bitcoin Wiki', url: 'https://en.bitcoin.it/wiki/Bitcoin_Foundation' }],
  },
  {
    id: 'wordpress-btc',
    date: '2012-11-15',
    title: 'WordPress 接受比特幣',
    titleEn: 'WordPress Accepts Bitcoin',
    description:
      'WordPress.com 宣布可用比特幣購買升級服務，理由是讓 PayPal 無法服務的地區的使用者也能付款。',
    category: 'adoption',
    significance: 'notable',
    links: [
      {
        label: 'WordPress.com 公告',
        url: 'https://en.blog.wordpress.com/2012/11/15/pay-another-way-bitcoin/',
      },
    ],
  },
  {
    id: 'first-halving',
    date: '2012-11-28',
    title: '第一次減半',
    titleEn: 'First Halving',
    description: '區塊 210,000 起區塊補貼從 50 BTC 減為 25 BTC，這是比特幣第一次減半。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: '區塊 210000',
        url: 'https://mempool.space/block/000000000000048b95347e83192f69cf0366076336c639f9b7228e9ba171342e',
      },
    ],
    blockHeight: 210000,
  },

  // ===== 2013 =====
  {
    id: 'cyprus-crisis',
    date: '2013-03-16',
    title: '賽普勒斯銀行危機',
    titleEn: 'Cyprus Banking Crisis',
    description:
      '歐元集團同意對賽普勒斯紓困，條件包括對所有銀行存款一次性課稅；該法案於 3 月 19 日遭國會否決，銀行隨後停業至 3 月 28 日，事件讓銀行存款風險受到廣泛討論。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: '歐洲穩定機制回顧',
        url: 'https://www.esm.europa.eu/publications/safeguarding-euro/crisis-cyprus-no-negotiating-power-no-credibility',
      },
    ],
  },
  {
    id: 'fincen-guidance',
    date: '2013-03-18',
    title: 'FinCEN 虛擬貨幣指引',
    titleEn: 'FinCEN Virtual Currency Guidance',
    description:
      '美國金融犯罪執法網路（FinCEN）發布 FIN-2013-G001 指引，將可兌換虛擬貨幣的兌換商與管理者定義為貨幣傳輸業者，須遵守貨幣服務業（MSB）規範。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'FinCEN 指引',
        url: 'https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-persons-administering',
      },
    ],
  },
  {
    id: 'winklevoss-etf-filing',
    date: '2013-07-01',
    title: 'Winklevoss 兄弟提交比特幣 ETF 申請',
    titleEn: 'Winklevoss Bitcoin ETF Attempt',
    description:
      'Winklevoss Bitcoin Trust 向 SEC 提交 S-1 註冊申請，是第一個比特幣 ETF 申請；SEC 於 2017 年否決其上市規則變更。',
    category: 'adoption',
    significance: 'notable',
    links: [
      {
        label: 'SEC S-1 文件',
        url: 'https://www.sec.gov/Archives/edgar/data/1579346/000119312513279830/d562329ds1.htm',
      },
    ],
  },
  {
    id: 'bip39-mnemonic',
    date: '2013-09-10',
    title: '助記詞標準',
    titleEn: 'Mnemonic Standard',
    description: 'BIP-39 提出助記詞標準，讓使用者以 12 至 24 個英文單字備份錢包種子。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0039'],
  },
  {
    id: 'silk-road-shutdown',
    date: '2013-10-02',
    title: 'Silk Road 被關閉',
    titleEn: 'Silk Road Shutdown',
    description:
      'FBI 於 10 月 1 日在舊金山逮捕 Silk Road 經營者 Ross Ulbricht，2 日查封網站並扣押相關比特幣。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'SDNY 新聞稿',
        url: 'https://www.justice.gov/usao/nys/pressreleases/February14/RossUlbrichtIndictmentPR.php',
      },
    ],
  },
  {
    id: 'first-btc-atm',
    date: '2013-10-29',
    title: '全球首台比特幣 ATM',
    titleEn: 'First Bitcoin ATM',
    description:
      'Robocoin 製造的比特幣 ATM 在加拿大溫哥華 Waves 咖啡店啟用，常被稱為全球第一台比特幣 ATM。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2014/02/20/robocoin-rolling-out-first-bitcoin-atm-in-the-us.html',
      },
    ],
  },
  {
    id: 'first-1000-usd',
    date: '2013-11-27',
    title: '價格首次突破 1,000 美元',
    titleEn: 'Price Reaches $1,000',
    description: '比特幣在 Mt.Gox 首次突破 1,000 美元，當日最高約 1,030 美元。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2013/11/27/bitcoin-hits-1000-for-first-time.html',
      },
    ],
  },
  {
    id: 'china-ban-1',
    date: '2013-12-05',
    title: '中國人民銀行禁令',
    titleEn: 'PBOC Bitcoin Ban',
    description:
      '中國人民銀行等五部會發布《關於防範比特幣風險的通知》，禁止金融與支付機構經營比特幣相關業務，但個人仍可自擔風險買賣。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'TechNode 報導',
        url: 'https://technode.com/2013/12/05/china-central-bank-warns-financial-institutions-of-bitcoin-risks/',
      },
    ],
  },

  // ===== 2014 =====
  {
    id: 'overstock-btc',
    date: '2014-01-09',
    title: 'Overstock 接受比特幣',
    titleEn: 'Overstock Accepts Bitcoin',
    description:
      '美國電商 Overstock.com 開始透過 Coinbase 接受比特幣付款，自稱是第一家這樣做的大型網路零售商。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'TechCrunch 報導',
        url: 'https://techcrunch.com/2014/03/04/overstock-com-exceeds-1m-in-bitcoin-transactions-in-two-months/',
      },
    ],
  },
  {
    id: 'mtgox-collapse',
    date: '2014-02-25',
    title: 'Mt.Gox 倒閉',
    titleEn: 'Mt.Gox Collapse',
    description:
      'Mt.Gox 網站於 2 月 25 日停止運作，28 日申請破產保護，宣稱遺失約 85 萬枚比特幣（後來找回約 20 萬枚）。',
    category: 'market',
    significance: 'critical',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2014/02/25/bitcoins-mt-gox-disappears-insolvency-feared.html',
      },
    ],
  },
  {
    id: 'bip44',
    date: '2014-04-24',
    title: 'BIP-44 多幣種錢包',
    titleEn: 'BIP-44 Multi-Account',
    description: 'BIP-44 定義 HD 錢包的多幣種、多帳戶推導路徑結構，成為錢包推導路徑的常用標準。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0044'],
  },
  {
    id: 'hal-finney-passes',
    date: '2014-08-28',
    title: 'Hal Finney 逝世',
    titleEn: 'Hal Finney Passes Away',
    description:
      '比特幣先驅 Hal Finney 因漸凍症（ALS）辭世，享年 58 歲。Hal Finney 是第一筆比特幣交易的接收者，遺體依本人意願由 Alcor 冷凍保存。',
    category: 'community',
    significance: 'major',
    links: [
      { label: 'Alcor 紀錄', url: 'https://alcor.org/Library/html/casesummary1436.html' },
      { label: '了解 Hal Finney', url: '/notable-figures/hal-finney' },
    ],
  },
  {
    id: 'microsoft-btc',
    date: '2014-12-11',
    title: 'Microsoft 接受比特幣',
    titleEn: 'Microsoft Accepts Bitcoin',
    description:
      '微軟開始接受比特幣儲值，供美國使用者購買 Windows、Windows Phone 與 Xbox 商店的數位內容，由 BitPay 處理付款。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2014/12/11/microsoft-starts-accepting-bitcoin.html',
      },
    ],
  },

  // ===== 2015 =====
  {
    id: 'bitstamp-hack',
    date: '2015-01-04',
    title: 'Bitstamp 遭駭客攻擊',
    titleEn: 'Bitstamp Hacked',
    description:
      'Bitstamp 的營運熱錢包遭入侵，損失不到 19,000 枚比特幣（當時約 500 萬美元），交易所暫停服務數日後恢復。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'TechCrunch 報導',
        url: 'https://techcrunch.com/2015/01/05/bitstamp-bitcoin-exchange-hack/',
      },
    ],
  },
  {
    id: 'lightning-whitepaper',
    date: '2015-02-28',
    title: '閃電網路白皮書',
    titleEn: 'Lightning Network Whitepaper',
    description:
      'Joseph Poon 與 Thaddeus Dryja 發表閃電網路論文 0.5 版初稿（網際網路檔案館最早存檔為 2015 年 3 月 1 日，確切日期未經確認），提出以支付通道網路在鏈下轉移比特幣。現行版本為 2016 年 1 月的 0.5.9.2 版。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: '0.5 版初稿（存檔）',
        url: 'https://web.archive.org/web/20150301065655/http://lightning.network/lightning-network-paper-DRAFT-0.5.pdf',
      },
      { label: '閱讀白皮書', url: 'https://lightning.network/lightning-network-paper.pdf' },
    ],
  },
  {
    id: 'bitlicense',
    date: '2015-06-03',
    title: 'BitLicense 定案',
    titleEn: 'BitLicense Finalized',
    description:
      '紐約州金融服務署（NYDFS）發布 BitLicense 最終版規則，是美國第一個專門規範虛擬貨幣業者的州級執照制度。',
    category: 'regulatory',
    significance: 'notable',
    links: [
      {
        label: 'Lawsky 發布說明（存檔）',
        url: 'https://web.archive.org/web/2015/https://medium.com/@BenLawsky/the-final-nydfs-bitlicense-framework-d4e333588f04',
      },
    ],
  },
  {
    id: 'ethereum-launch',
    date: '2015-07-30',
    title: '以太坊主網上線',
    titleEn: 'Ethereum Mainnet Launch',
    description:
      '以太坊主網上線，引入可執行任意程式的智慧合約平台；這不是比特幣的事件，但影響了整個加密貨幣生態。',
    category: 'community',
    significance: 'notable',
    links: [
      { label: '以太坊官方公告', url: 'https://blog.ethereum.org/2015/07/30/ethereum-launches' },
    ],
  },
  {
    id: 'scaling-debate-begins',
    date: '2015-08-15',
    title: '區塊大小辯論開始',
    titleEn: 'Block Size Debate Begins',
    description:
      'Mike Hearn 與 Gavin Andresen 推出 Bitcoin XT，提議提高區塊大小上限，區塊大小爭議由此全面升溫。',
    category: 'community',
    significance: 'major',
    links: [
      {
        label: 'Mike Hearn〈Why is Bitcoin forking?〉（存檔）',
        url: 'https://web.archive.org/web/2015/https://medium.com/faith-and-future/why-is-bitcoin-forking-d647312d22c1',
      },
      { label: '閱讀《區塊大小戰爭》', url: '/books/blocksize-war' },
    ],
  },
  {
    id: '21-inc-computer',
    date: '2015-09-21',
    title: '21 Inc 比特幣電腦發布',
    titleEn: '21 Inc Bitcoin Computer Released',
    description:
      '21 Inc 發表內建比特幣挖礦晶片的「21 Bitcoin Computer」，售價 399 美元；公司後來轉型為 Earn.com，2018 年被 Coinbase 收購。',
    category: 'adoption',
    significance: 'notable',
    links: [
      {
        label: 'TechCrunch 報導',
        url: 'https://techcrunch.com/2015/09/21/21-announces-the-bitcoin-computer-a-mini-mining-machine-coupled-with-a-payment-system/',
      },
    ],
  },
  {
    id: 'bip65-cltv',
    date: '2015-12-14',
    title: 'CHECKLOCKTIMEVERIFY 啟用',
    titleEn: 'CLTV Activation',
    description:
      'BIP-65 自區塊 388,381 起強制執行，新增 OP_CHECKLOCKTIMEVERIFY 絕對時間鎖，為支付通道等協定提供基礎。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0065'],
    links: [
      {
        label: '區塊 388381',
        url: 'https://mempool.space/block/000000000000000004c2b624ed5d7756c508d90fd0da2c7c679febfa6c4735f0',
      },
    ],
    blockHeight: 388381,
  },

  // ===== 2016 =====
  {
    id: 'mike-hearn-leaves',
    date: '2016-01-14',
    title: 'Mike Hearn 退出比特幣',
    titleEn: 'Mike Hearn Leaves Bitcoin',
    description:
      'Bitcoin XT 開發者 Mike Hearn 發表〈The resolution of the Bitcoin experiment〉，宣稱比特幣實驗已失敗並表示已賣出所有比特幣。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: 'Mike Hearn 原文（存檔）',
        url: 'https://web.archive.org/web/2016/https://blog.plan99.net/the-resolution-of-the-bitcoin-experiment-dabb30201f7',
      },
    ],
  },
  {
    id: 'hong-kong-agreement',
    date: '2016-02-21',
    title: '香港共識會議',
    titleEn: 'Hong Kong Roundtable Agreement',
    description:
      '部分比特幣開發者與礦業代表在香港會面並發表聲明，同意先部署 SegWit、再研議提高區塊大小的硬分叉；這份協議後來未被落實，引發更多爭議。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: '會議聲明（存檔）',
        url: 'https://web.archive.org/web/20160402120259/https://medium.com/@bitcoinroundtable/bitcoin-roundtable-consensus-266d475a61ff',
      },
      { label: '閱讀《區塊大小戰爭》', url: '/books/blocksize-war' },
    ],
  },
  {
    id: 'bip68-csv',
    date: '2016-07-04',
    title: '相對時間鎖啟用',
    titleEn: 'CSV Activation',
    description:
      'BIP-68/112/113 自區塊 419,328 起啟用，引入相對時間鎖（OP_CHECKSEQUENCEVERIFY），是閃電網路通道所需的基礎。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0068', 'bip-0112', 'bip-0113'],
    links: [
      {
        label: '區塊 419328',
        url: 'https://mempool.space/block/000000000000000004a1b34462cb8aeebd5799177f7a29cf28f2d1961716b5b5',
      },
    ],
    blockHeight: 419328,
  },
  {
    id: 'second-halving',
    date: '2016-07-09',
    title: '第二次減半',
    titleEn: 'Second Halving',
    description: '區塊 420,000 起區塊補貼從 25 BTC 減為 12.5 BTC。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: '區塊 420000',
        url: 'https://mempool.space/block/000000000000000002cce816c0ab2c5c269cb081896b7dcb34b8422d6b74ffa1',
      },
    ],
    blockHeight: 420000,
  },
  {
    id: 'bitfinex-hack',
    date: '2016-08-02',
    title: 'Bitfinex 遭駭客攻擊',
    titleEn: 'Bitfinex Hacked',
    description:
      'Bitfinex 遭駭，約 119,754 枚比特幣被盜（當時約 7,100 萬美元）；美國司法部於 2022 年逮捕兩名涉嫌洗錢者並查扣大部分贓款。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: '美國司法部新聞稿',
        url: 'https://www.justice.gov/opa/pr/two-arrested-alleged-conspiracy-launder-45-billion-stolen-cryptocurrency',
      },
    ],
  },
  {
    id: 'compact-blocks',
    date: '2016-08-23',
    title: 'Compact Blocks（BIP-152）隨 Bitcoin Core 0.13.0 發布',
    titleEn: 'Compact Blocks (BIP-152)',
    description:
      'Bitcoin Core 0.13.0 實作 BIP-152 緊湊區塊傳遞，節點只需傳送區塊中對方尚未持有的交易，大幅縮短區塊傳播時間與頻寬。',
    category: 'technical',
    significance: 'notable',
    relatedBips: ['bip-0152'],
    links: [{ label: '0.13.0 發布說明', url: 'https://bitcoincore.org/en/releases/0.13.0/' }],
  },
  {
    id: 'segwit-proposal',
    date: '2016-10-27',
    title: 'Bitcoin Core 0.13.1 發布，開始部署 SegWit',
    titleEn: 'Bitcoin Core 0.13.1: SegWit Deployment',
    description:
      'Bitcoin Core 0.13.1 發布，納入隔離見證（SegWit）軟分叉的 BIP9 部署，礦工自 2016 年 11 月 15 日起可發出支援訊號。SegWit 最早由 Pieter Wuille 於 2015 年 12 月提出。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0141'],
    links: [{ label: '0.13.1 發布說明', url: 'https://bitcoincore.org/en/releases/0.13.1/' }],
  },

  // ===== 2017 =====
  {
    id: 'uasf-bip148',
    date: '2017-03-12',
    title: 'BIP-148 UASF 提出',
    titleEn: 'BIP-148 UASF Proposed',
    description:
      'BIP-148 提出使用者啟用軟分叉（UASF）：支援的節點自 2017 年 8 月 1 日起拒絕未發出 SegWit 訊號的區塊，以此推動 SegWit 啟用。',
    category: 'community',
    significance: 'major',
    relatedBips: ['bip-0148'],
  },
  {
    id: 'japan-btc-legal',
    date: '2017-04-01',
    title: '日本《資金結算法》修正案生效',
    titleEn: 'Japan Payment Services Act Amendment Takes Effect',
    description:
      '日本修正後的《資金結算法》生效，將虛擬貨幣定義為一種支付手段（並非法定貨幣），交易所須向金融廳登記。',
    category: 'regulatory',
    significance: 'major',
    links: [
      { label: '金融廳登記業者名單', url: 'https://www.fsa.go.jp/en/news/2017/20170930-1/02.pdf' },
    ],
  },
  {
    id: 'bch-fork',
    date: '2017-08-01',
    title: 'Bitcoin Cash 硬分叉',
    titleEn: 'Bitcoin Cash Hard Fork',
    description:
      '因區塊大小爭議，Bitcoin Cash（BCH）在區塊 478,558（兩條鏈最後的共同區塊）之後分出，選擇提高區塊大小上限而不採用 SegWit。同日也是 BIP-148 UASF 預定生效日。',
    category: 'community',
    significance: 'critical',
    links: [
      {
        label: '區塊 478558',
        url: 'https://mempool.space/block/0000000000000000011865af4122fe3b144e2cbeea86142e8ff2fb4107352d43',
      },
    ],
    blockHeight: 478558,
  },
  {
    id: 'segwit-lock-in',
    date: '2017-08-09',
    title: 'SegWit 鎖定',
    titleEn: 'SegWit Locked In',
    description:
      '7 月下旬礦工先以 BIP-91 強制 SegWit 訊號；SegWit 的訊號於區塊 479,707 達到 95% 門檻，並自區塊 479,808 起進入鎖定（LOCKED_IN）狀態。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0141', 'bip-0091'],
    links: [
      {
        label: '區塊 479808',
        url: 'https://mempool.space/block/0000000000000000012e6060980c6475a9a8e62a1bf44b76c5d51f707d54522c',
      },
    ],
    blockHeight: 479808,
  },
  {
    id: 'segwit-activation',
    date: '2017-08-24',
    title: 'SegWit 啟用',
    titleEn: 'SegWit Activation',
    description:
      '隔離見證（Segregated Witness）自區塊 481,824 起啟用，修正交易延展性問題，也讓閃電網路等第二層協定更容易實作。',
    category: 'technical',
    significance: 'critical',
    relatedBips: ['bip-0141', 'bip-0143', 'bip-0144'],
    links: [
      {
        label: '區塊 481824',
        url: 'https://mempool.space/block/0000000000000000001c8018d9cb3b742ef25114f27563e3fc4a1902167f9893',
      },
    ],
    blockHeight: 481824,
  },
  {
    id: 'segwit2x-cancelled',
    date: '2017-11-08',
    title: 'SegWit2X 取消',
    titleEn: 'SegWit2X Cancelled',
    description:
      'Segwit2x 主導者 Mike Belshe 在郵件列表宣布暫停原定 11 月的 2MB 硬分叉，理由是缺乏足夠共識。',
    category: 'community',
    significance: 'major',
    links: [
      {
        label: 'Segwit2x 郵件列表公告（存檔）',
        url: 'https://web.archive.org/web/20240323184752/https://lists.linuxfoundation.org/pipermail/bitcoin-segwit2x/2017-November/000685.html',
      },
    ],
  },
  {
    id: 'cboe-futures',
    date: '2017-12-10',
    title: 'CBOE 推出比特幣期貨',
    titleEn: 'CBOE Bitcoin Futures Launch',
    description:
      '芝加哥期權交易所（Cboe）於美東時間 12 月 10 日晚間推出以現金結算的比特幣期貨（代號 XBT），是美國受監管交易所第一個比特幣期貨。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2017/12/10/bitcoin-futures-set-to-trade-on-cboe-sunday-evening.html',
      },
    ],
  },
  {
    id: 'first-20k',
    date: '2017-12-17',
    title: '價格首次接近 20,000 美元',
    titleEn: 'Price Reaches $20,000',
    description:
      '比特幣在 12 月 17 日達到約 19,783 美元，創下當時的歷史高點，隨後在 2018 年大幅下跌。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2018/08/07/bitcoin-market-share-near-level-when-price-hit-record-high.html',
      },
    ],
  },
  {
    id: 'cme-futures',
    date: '2017-12-18',
    title: 'CME 比特幣期貨',
    titleEn: 'CME Bitcoin Futures',
    description:
      '芝加哥商品交易所（CME）於美東時間 12 月 17 日晚間推出比特幣期貨（代號 BTC，每口 5 BTC，現金結算），18 日為第一個完整交易日。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2017/12/17/worlds-largest-futures-exchange-set-to-launch-bitcoin-futures-sunday-night.html',
      },
    ],
  },

  // ===== 2018 =====
  {
    id: 'south-korea-regulations',
    date: '2018-01-11',
    title: '韓國加密貨幣監管風波',
    titleEn: 'South Korea Crypto Regulation Scare',
    description:
      '南韓法務部長表示正準備禁止交易所交易加密貨幣的法案，市場大跌；政府隨後淡化此說，改為自 1 月 30 日起禁止以匿名帳戶交易。',
    category: 'regulatory',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2018/01/11/south-korea-cryptocurrency-justice-ministry-softened-stance.html',
      },
    ],
  },
  {
    id: 'lightning-pizza',
    date: '2018-02-25',
    title: '首筆閃電網路披薩交易',
    titleEn: 'First Lightning Pizza Purchase',
    description:
      'Laszlo Hanyecz 在 lightning-dev 郵件列表分享以閃電網路支付、由朋友代為向店家下單的兩個披薩，向 2010 年的披薩交易致意。',
    category: 'adoption',
    significance: 'notable',
    links: [
      {
        label: 'lightning-dev 原文（存檔）',
        url: 'https://web.archive.org/web/20231114193327/https://lists.linuxfoundation.org/pipermail/lightning-dev/2018-February/001044.html',
      },
    ],
  },
  {
    id: 'bech32-adoption',
    date: '2018-02-26',
    title: 'Bitcoin Core 0.16.0：錢包全面支援 SegWit',
    titleEn: 'Bitcoin Core 0.16.0: Full SegWit Wallet Support',
    description:
      'Bitcoin Core 0.16.0 發布，圖形介面與 RPC 錢包預設產生 SegWit 地址，並支援 Bech32（BIP-173）原生 SegWit 地址。',
    category: 'technical',
    significance: 'notable',
    relatedBips: ['bip-0173'],
    links: [{ label: '0.16.0 發布說明', url: 'https://bitcoincore.org/en/releases/0.16.0/' }],
  },
  {
    id: 'lightning-mainnet',
    date: '2018-03-15',
    title: '閃電網路主網上線',
    titleEn: 'Lightning Network Mainnet',
    description: 'Lightning Labs 發布 lnd 0.4-beta，首次建議在比特幣主網上使用（仍標示為 beta）。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: 'lnd v0.4-beta',
        url: 'https://github.com/lightningnetwork/lnd/releases/tag/v0.4-beta',
      },
      { label: '閃電網路資源', url: '/learn/lightning/' },
    ],
  },
  {
    id: 'bear-market-low',
    date: '2018-12-15',
    title: '熊市低點約 3,100 美元',
    titleEn: 'Bear Market Low Near $3,100',
    description: '比特幣於 2018 年 12 月中旬跌至約 3,100 美元，較 2017 年 12 月高點下跌超過 80%。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2019/05/09/bitcoin-hits-6000-for-the-first-time-since-november.html',
      },
    ],
  },

  // ===== 2019 =====
  {
    id: 'proof-of-keys-2019',
    date: '2019-01-03',
    title: '首個密鑰證明日',
    titleEn: 'First Proof of Keys Day',
    description:
      'Trace Mayer 發起「密鑰證明日」（Proof of Keys），呼籲使用者在創世區塊紀念日把比特幣從交易所提領到自己掌握私鑰的錢包。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: 'Bitcoin Magazine',
        url: 'https://bitcoinmagazine.com/culture/video-trace-mayer-on-proof-of-keys-sovereignty-and-bitcoin-privacy',
      },
    ],
  },
  {
    id: 'lightning-torch',
    date: '2019-01-19',
    title: '閃電火炬傳遞',
    titleEn: 'Lightning Torch',
    description:
      'hodlonaut 發起「閃電火炬」接力：每位接手者在同一筆款項上再加 10,000 聰後傳給下一人，至 4 月結束時經過 56 個國家、278 位參與者。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: 'Bitcoin Magazine',
        url: 'https://bitcoinmagazine.com/technical/lightning-torchs-bitcoin-payment-is-running-a-worldwide-marathon',
      },
    ],
  },
  {
    id: 'quadrigacx-collapse',
    date: '2019-02-05',
    title: 'QuadrigaCX 交易所倒閉',
    titleEn: 'QuadrigaCX Collapse',
    description:
      '加拿大交易所 QuadrigaCX 在創辦人 Gerald Cotten 過世後停止營運並申請債權人保護。安大略證券委員會 2020 年報告指出客戶損失約 1.69 億加元，主因是 Cotten 的詐欺交易，而非遺失冷錢包金鑰。',
    category: 'market',
    significance: 'notable',
    links: [{ label: 'OSC 調查報告', url: 'https://www.osc.ca/quadrigacxreport/' }],
  },
  {
    id: 'bitfinex-tether-scandal',
    date: '2019-04-25',
    title: '紐約檢察長對 Bitfinex 與 Tether 採取法律行動',
    titleEn: 'Bitfinex-Tether Scandal',
    description:
      '紐約州總檢察長指控 Bitfinex 動用 Tether 儲備金填補約 8.5 億美元的資金缺口，並取得法院命令。',
    category: 'regulatory',
    significance: 'notable',
    links: [
      {
        label: '紐約州總檢察長新聞稿',
        url: 'https://ag.ny.gov/press-release/2019/attorney-general-james-announces-court-order-against-crypto-currency-company',
      },
    ],
  },
  {
    id: 'schnorr-taproot-proposal',
    date: '2019-05-06',
    title: 'Taproot 提案公開',
    titleEn: 'Taproot Proposal Published',
    description:
      'Pieter Wuille 在 bitcoin-dev 郵件列表發布 Taproot 與 Tapscript 的 BIP 草案（搭配先前的 Schnorr 簽章提案），開始公開審查。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0340', 'bip-0341', 'bip-0342'],
    links: [
      {
        label: 'bitcoin-dev 原文（存檔）',
        url: 'https://web.archive.org/web/2019/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2019-May/016914.html',
      },
    ],
  },
  {
    id: 'facebook-libra',
    date: '2019-06-18',
    title: 'Facebook 發布 Libra 計劃',
    titleEn: 'Facebook Announces Libra',
    description:
      'Facebook 發表 Libra（後改名 Diem）穩定幣計畫，引起各國監管機關關注；計畫於 2022 年結束。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2019/06/18/facebooks-libra-will-give-billions-access-to-cryptocurrency.html',
      },
    ],
  },
  {
    id: 'bakkt-launch',
    date: '2019-09-23',
    title: 'Bakkt 上線',
    titleEn: 'Bakkt Launch',
    description:
      '洲際交易所（ICE）旗下 Bakkt 推出實物交割的比特幣期貨，到期時以比特幣交割，而非現金結算。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2019/09/23/nyse-owner-ice-launches-deliverable-bitcoin-futures-contracts.html',
      },
    ],
  },
  {
    id: 'china-blockchain',
    date: '2019-10-25',
    title: '習近平提倡區塊鏈',
    titleEn: 'Xi Jinping Endorses Blockchain',
    description:
      '官方媒體公布習近平在中央政治局集體學習時的講話，表示要把區塊鏈作為核心技術自主創新的重要突破口；比特幣價格隨後短暫上漲。',
    category: 'regulatory',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2019/10/28/bitcoin-btc-price-climbs-as-chinas-xi-jinping-embraces-blockchain.html',
      },
    ],
  },

  // ===== 2020 =====
  {
    id: 'covid-crash',
    date: '2020-03-12',
    title: '黑色星期四',
    titleEn: 'Black Thursday',
    description:
      '受新冠疫情引發的市場恐慌影響，比特幣在 3 月 12 日至 13 日兩天內跌掉約一半價值，一度跌破 4,000 美元。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2020/03/13/bitcoin-loses-half-of-its-value-in-two-day-plunge.html',
      },
    ],
  },
  {
    id: 'third-halving',
    date: '2020-05-11',
    title: '第三次減半',
    titleEn: 'Third Halving',
    description: '區塊 630,000 起區塊補貼從 12.5 BTC 減為 6.25 BTC。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: '區塊 630000',
        url: 'https://mempool.space/block/000000000000000000024bead8df69990852c202db0e0097c1a12ea637d7e96d',
      },
    ],
    blockHeight: 630000,
  },
  {
    id: 'twitter-hack',
    date: '2020-07-15',
    title: 'Twitter 比特幣詐騙事件',
    titleEn: 'Twitter Bitcoin Scam Hack',
    description:
      '攻擊者入侵約 130 個 Twitter 帳號（包括多位政治人物與名人），發布比特幣詐騙訊息；美國司法部於 7 月 31 日起訴三人。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: '美國司法部新聞稿',
        url: 'https://www.justice.gov/usao-ndca/pr/three-individuals-charged-alleged-roles-twitter-hack',
      },
    ],
  },
  {
    id: 'microstrategy',
    date: '2020-08-11',
    title: 'MicroStrategy 入場',
    titleEn: 'MicroStrategy Buys Bitcoin',
    description:
      'MicroStrategy 宣布以約 2.5 億美元購入 21,454 BTC，並將比特幣作為主要庫藏準備資產。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'MicroStrategy 新聞稿',
        url: 'https://www.businesswire.com/news/home/20200811005331/en/MicroStrategy-Adopts-Bitcoin-as-Primary-Treasury-Reserve-Asset',
      },
    ],
  },
  {
    id: 'paypal-bitcoin',
    date: '2020-10-21',
    title: 'PayPal 支援比特幣',
    titleEn: 'PayPal Enables Bitcoin',
    description: 'PayPal 宣布美國使用者可在帳戶內買賣與持有比特幣等加密貨幣，服務由 Paxos 提供。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'PayPal 新聞稿',
        url: 'https://newsroom.paypal-corp.com/2020-10-21-PayPal-Launches-New-Service-Enabling-Users-to-Buy-Hold-and-Sell-Cryptocurrency',
      },
    ],
  },
  {
    id: 'break-20k',
    date: '2020-12-16',
    title: '突破歷史新高',
    titleEn: 'All-Time High Broken',
    description: '比特幣首次突破 20,000 美元，超過 2017 年 12 月的高點。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2020/12/16/bitcoin-breaks-above-20000-for-the-first-time-ever.html',
      },
    ],
  },

  // ===== 2021 =====
  {
    id: 'tesla-bitcoin',
    date: '2021-02-08',
    title: 'Tesla 購買比特幣',
    titleEn: 'Tesla Buys Bitcoin',
    description:
      'Tesla 在向 SEC 提交的年報中揭露購入 15 億美元比特幣，並表示將在有限範圍內接受比特幣付款。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/02/08/tesla-buys-1point5-billion-in-bitcoin.html',
      },
    ],
  },
  {
    id: 'first-60k',
    date: '2021-03-13',
    title: '價格首次突破 60,000 美元',
    titleEn: 'Price Reaches $60,000',
    description: '比特幣首次突破 60,000 美元。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/03/13/bitcoin-surpasses-60000-in-record-high-as-rally-accelerates-.html',
      },
    ],
  },
  {
    id: 'coinbase-ipo',
    date: '2021-04-14',
    title: 'Coinbase 上市',
    titleEn: 'Coinbase IPO',
    description:
      'Coinbase 以直接上市方式在納斯達克掛牌，首日收盤以完全稀釋股數計算市值約 858 億美元，是美國第一家上市的大型加密貨幣交易所。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/04/14/coinbase-to-debut-on-nasdaq-in-direct-listing.html',
      },
    ],
  },
  {
    id: 'colonial-pipeline',
    date: '2021-05-07',
    title: 'Colonial Pipeline 勒索軟體事件',
    titleEn: 'Colonial Pipeline Ransomware Attack',
    description:
      '美國燃油管線業者 Colonial Pipeline 遭 DarkSide 勒索軟體攻擊，支付約 75 枚比特幣贖金；美國司法部於 6 月 7 日宣布追回其中 63.7 枚。',
    category: 'community',
    significance: 'notable',
    links: [
      {
        label: '美國司法部新聞稿',
        url: 'https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside',
      },
    ],
  },
  {
    id: 'china-mining-ban',
    date: '2021-05-21',
    title: '中國宣布打擊比特幣挖礦',
    titleEn: 'China Cracks Down on Bitcoin Mining',
    description:
      '中國國務院金融穩定發展委員會表示要「打擊比特幣挖礦和交易行為」，各省隨後關閉礦場，大量算力移往北美與中亞。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/05/21/bitcoin-falls-after-china-calls-for-crackdown-on-bitcoin-mining-and-trading-behavior.html',
      },
    ],
  },
  {
    id: 'el-salvador',
    date: '2021-06-09',
    title: '薩爾瓦多通過《比特幣法》',
    titleEn: 'El Salvador Adopts Bitcoin',
    description:
      '薩爾瓦多國會以 84 票中的 62 票通過總統 Nayib Bukele 提出的《比特幣法》，成為第一個將比特幣列為法定貨幣的國家。',
    category: 'adoption',
    significance: 'critical',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/06/09/el-salvador-proposes-law-to-make-bitcoin-legal-tender.html',
      },
    ],
  },
  {
    id: 'taproot-lock-in',
    date: '2021-06-12',
    title: 'Taproot 鎖定',
    titleEn: 'Taproot Locked In',
    description:
      'Taproot 以 Speedy Trial 方式部署，訊號於區塊 687,284 達到 90% 門檻並鎖定，預定於區塊 709,632 啟用。',
    category: 'technical',
    significance: 'major',
    links: [
      {
        label: '區塊 687284',
        url: 'https://mempool.space/block/00000000000000000001fed67d51f261ca3ca19fb281e52c6173f1c5f889c84e',
      },
    ],
    blockHeight: 687284,
  },
  {
    id: 'el-salvador-law-effective',
    date: '2021-09-07',
    title: '比特幣法正式生效',
    titleEn: 'Bitcoin Law Takes Effect',
    description:
      '薩爾瓦多《比特幣法》生效，比特幣與美元同為法定貨幣；首日政府錢包 Chivo 因容量不足短暫停用。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/09/07/bitcoin-retreats-from-the-highest-level-since-may-as-el-salvador-adopts-it-as-legal-tender.html',
      },
    ],
  },
  {
    id: 'first-btc-etf',
    date: '2021-10-19',
    title: '美國首檔比特幣期貨 ETF',
    titleEn: 'First US Bitcoin Futures ETF',
    description:
      'ProShares Bitcoin Strategy ETF（BITO）在紐約證交所上市，是美國第一檔與比特幣連動的 ETF，持有的是 CME 比特幣期貨而非比特幣本身。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/10/19/first-bitcoin-futures-etf-rises-2percent-in-trading-debut.html',
      },
    ],
  },
  {
    id: 'ath-69k',
    date: '2021-11-10',
    title: '歷史新高約 69,000 美元',
    titleEn: 'All-Time High $69,000',
    description: '比特幣創下約 68,990 美元的歷史高點（依資料來源不同略有差異）。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2021/11/16/bitcoin-btc-drops-toward-60000-as-major-cryptocurrencies-plunge.html',
      },
    ],
  },
  {
    id: 'taproot-activation',
    date: '2021-11-14',
    title: 'Taproot 啟用',
    titleEn: 'Taproot Activation',
    description:
      'Taproot 軟分叉自區塊 709,632 起啟用，引入 Schnorr 簽章（BIP-340）、Taproot（BIP-341）與 Tapscript（BIP-342），改善多簽與複雜腳本的隱私與效率。',
    category: 'technical',
    significance: 'critical',
    relatedBips: ['bip-0340', 'bip-0341', 'bip-0342'],
    links: [
      {
        label: '區塊 709632',
        url: 'https://mempool.space/block/0000000000000000000687bca986194dc2c1f949318629b44bb54ec0a94d8244',
      },
    ],
    blockHeight: 709632,
  },

  // ===== 2022 =====
  {
    id: 'car-bitcoin',
    date: '2022-04-27',
    title: '中非共和國採用比特幣',
    titleEn: 'CAR Adopts Bitcoin',
    description:
      '中非共和國國會通過法案，將比特幣列為與中非法郎並行的法定貨幣，是第二個這樣做的國家。',
    category: 'adoption',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2022/04/28/central-african-republic-adopts-bitcoin-as-legal-tender.html',
      },
    ],
  },
  {
    id: 'luna-collapse',
    date: '2022-05-09',
    title: 'Terra/Luna 崩盤',
    titleEn: 'Terra/Luna Collapse',
    description:
      '演算法穩定幣 TerraUSD（UST）脫鉤，LUNA 歸零；Luna Foundation Guard 為護盤賣出幾乎全部比特幣儲備，市場連鎖下跌。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2022/05/10/bitcoin-btc-investors-panic-as-terrausd-ust-sinks-below-1-peg.html',
      },
    ],
  },
  {
    id: '3ac-collapse',
    date: '2022-06-29',
    title: '三箭資本倒閉',
    titleEn: 'Three Arrows Capital Collapse',
    description:
      '加密避險基金三箭資本（3AC）因 Terra 曝險與高槓桿無法償還貸款，遭英屬維京群島法院下令清算，並於 7 月在美國申請第 15 章破產。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2022/06/29/crypto-hedge-fund-three-arrows-capital-plunges-into-liquidation.html',
      },
    ],
  },
  {
    id: 'celsius-bankruptcy',
    date: '2022-07-13',
    title: 'Celsius 申請破產',
    titleEn: 'Celsius Files for Bankruptcy',
    description: '加密借貸平台 Celsius Network 申請第 11 章破產保護，當時積欠使用者約 47 億美元。',
    category: 'market',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2022/07/13/embattled-crypto-lender-celsius-informs-state-regulators-that-its-filing-for-bankruptcy-imminently-source-says-.html',
      },
    ],
  },
  {
    id: 'tornado-cash-sanctions',
    date: '2022-08-08',
    title: 'Tornado Cash 被美國制裁',
    titleEn: 'Tornado Cash Sanctioned',
    description:
      '美國財政部將以太坊混幣協定 Tornado Cash 列入制裁名單，引發隱私權與程式碼是否屬言論的爭論；財政部於 2025 年 3 月 21 日解除制裁。',
    category: 'regulatory',
    significance: 'major',
    links: [
      { label: '財政部制裁公告', url: 'https://home.treasury.gov/news/press-releases/jy0916' },
      { label: '財政部解除公告', url: 'https://home.treasury.gov/news/press-releases/sb0057' },
    ],
  },
  {
    id: 'ftx-collapse',
    date: '2022-11-11',
    title: 'FTX 交易所倒閉',
    titleEn: 'FTX Collapse',
    description:
      'FTX 交易所申請第 11 章破產，Sam Bankman-Fried 辭去執行長；同年 12 月在巴哈馬被捕。',
    category: 'market',
    significance: 'critical',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2022/11/11/sam-bankman-frieds-cryptocurrency-exchange-ftx-files-for-bankruptcy.html',
      },
    ],
  },

  // ===== 2023 =====
  {
    id: 'genesis-bankruptcy',
    date: '2023-01-19',
    title: 'Genesis 申請破產',
    titleEn: 'Genesis Files for Bankruptcy',
    description:
      '加密借貸機構 Genesis Global 在紐約申請第 11 章破產，債權人逾 10 萬名，是 FTX 倒閉的連鎖效應之一。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2023/01/20/crypto-lender-genesis-trading-files-for-bankruptcy-barry-silbert-digital-currency-group.html',
      },
    ],
  },
  {
    id: 'ordinals-launch',
    date: '2023-01-21',
    title: 'Ordinals 協定發布',
    titleEn: 'Ordinals Protocol Launch',
    description:
      'Casey Rodarmor 發布 Ordinals 協定，可將任意資料「銘刻」在個別聰上，引發關於區塊空間用途的討論。',
    category: 'technical',
    significance: 'major',
    links: [{ label: 'Ordinals 文件', url: 'https://docs.ordinals.com/' }],
  },
  {
    id: 'brc20',
    date: '2023-03-08',
    title: 'BRC-20 代幣標準',
    titleEn: 'BRC-20 Token Standard',
    description:
      '化名開發者 domo 以 Ordinals 銘文的 JSON 資料定義 BRC-20 實驗性代幣標準，在比特幣上發行同質化代幣。',
    category: 'technical',
    significance: 'notable',
    links: [
      {
        label: 'Decrypt 報導',
        url: 'https://decrypt.co/123123/people-are-minting-brc-20-meme-coins-on-bitcoin-via-ordinals',
      },
    ],
  },
  {
    id: 'binance-sec',
    date: '2023-06-05',
    title: 'SEC 起訴 Binance',
    titleEn: 'SEC Sues Binance',
    description: '美國證券交易委員會（SEC）對 Binance 及其創辦人提起民事訴訟，指控違反證券法。',
    category: 'regulatory',
    significance: 'major',
    links: [{ label: 'SEC 新聞稿', url: 'https://www.sec.gov/news/press-release/2023-101' }],
  },
  {
    id: 'blackrock-etf-filing',
    date: '2023-06-15',
    title: 'BlackRock 提交 ETF 申請',
    titleEn: 'BlackRock ETF Filing',
    description:
      '資產管理公司 BlackRock 向 SEC 申請 iShares Bitcoin Trust 現貨比特幣 ETF，由 Coinbase 擔任託管機構，其後多家業者跟進申請。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2023/06/15/blackrock-files-for-spot-bitcoin-etf-with-coinbase-as-a-crypto-custodian.html',
      },
    ],
  },
  {
    id: 'grayscale-court-win',
    date: '2023-08-29',
    title: 'Grayscale 勝訴 SEC',
    titleEn: 'Grayscale Wins Against SEC',
    description:
      '美國哥倫比亞特區聯邦上訴法院裁定，SEC 否決 Grayscale 將比特幣信託轉為 ETF 的決定屬「恣意且反覆無常」（arbitrary and capricious），撤銷該決定。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: '法院判決',
        url: 'https://media.cadc.uscourts.gov/opinions/docs/2023/08/22-1142-2014527.pdf',
      },
    ],
  },
  {
    id: 'sbf-guilty',
    date: '2023-11-02',
    title: 'SBF 被判有罪',
    titleEn: 'SBF Found Guilty',
    description:
      'FTX 創辦人 Sam Bankman-Fried 經陪審團審理，七項罪名全部成立，包括電匯詐欺與共謀洗錢。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'SDNY 聲明',
        url: 'https://www.justice.gov/usao-sdny/pr/statement-us-attorney-damian-williams-conviction-samuel-bankman-fried',
      },
    ],
  },
  {
    id: 'binance-settlement',
    date: '2023-11-21',
    title: 'Binance 認罪和解',
    titleEn: 'Binance Settlement',
    description:
      'Binance 就違反《銀行保密法》與制裁規定認罪，同意支付約 43 億美元；創辦人趙長鵬認罪並辭去執行長。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: '美國司法部新聞稿',
        url: 'https://www.justice.gov/opa/pr/binance-and-ceo-plead-guilty-federal-charges-4b-resolution',
      },
    ],
  },

  // ===== 2024 =====
  {
    id: 'bitcoin-etf',
    date: '2024-01-10',
    title: '美國現貨 ETF 批准',
    titleEn: 'US Spot Bitcoin ETF Approved',
    description:
      '美國 SEC 核准首批 11 檔現貨比特幣 ETF（包括 BlackRock、Fidelity 等機構的產品），1 月 11 日開始交易。',
    category: 'adoption',
    significance: 'critical',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/01/10/sec-approves-rule-changes-that-allows-for-bitcoin-etfs.html',
      },
    ],
  },
  {
    id: 'new-ath-2024',
    date: '2024-03-14',
    title: '突破 73,000 美元',
    titleEn: 'New All-Time High',
    description: '比特幣創下約 73,798 美元的歷史高點。',
    category: 'market',
    significance: 'notable',
    links: [
      { label: 'CNBC 報導', url: 'https://www.cnbc.com/2024/03/25/crypto-market-today.html' },
    ],
  },
  {
    id: 'fourth-halving',
    date: '2024-04-20',
    title: '第四次減半',
    titleEn: 'Fourth Halving',
    description: '區塊 840,000 起區塊補貼從 6.25 BTC 減為 3.125 BTC。',
    category: 'technical',
    significance: 'critical',
    links: [
      {
        label: '區塊 840000',
        url: 'https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5',
      },
    ],
    blockHeight: 840000,
  },
  {
    id: 'runes-launch',
    date: '2024-04-20',
    title: 'Runes 協定發布',
    titleEn: 'Runes Protocol Launch',
    description:
      'Casey Rodarmor 設計的 Runes 同質化代幣協定在第四次減半的區塊 840,000 啟用，以 OP_RETURN 輸出記錄代幣資料。',
    category: 'technical',
    significance: 'notable',
    links: [{ label: 'Runes 文件', url: 'https://docs.ordinals.com/runes.html' }],
    blockHeight: 840000,
  },
  {
    id: 'hong-kong-etf',
    date: '2024-04-30',
    title: '香港比特幣 ETF 上市',
    titleEn: 'Hong Kong Bitcoin ETF Launch',
    description: '香港首批 6 檔現貨比特幣與以太幣 ETF 上市，是亞洲首批現貨加密貨幣 ETF。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/04/30/asias-first-spot-bitcoin-and-ether-etfs-debut-in-hong-kong.html',
      },
    ],
  },
  {
    id: 'mt-gox-distribution',
    date: '2024-07-05',
    title: 'Mt.Gox 開始償還債權人',
    titleEn: 'Mt.Gox Begins Distributions',
    description:
      'Mt.Gox 破產受託人宣布開始透過指定交易所以比特幣與 BCH 償還部分債權人，距交易所倒閉已逾十年。',
    category: 'market',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/07/05/mt-gox-begins-repaying-bitcoin-to-creditors-a-decade-on-from-collapse.html',
      },
    ],
  },
  {
    id: 'germany-btc-sale',
    date: '2024-07-12',
    title: '德國政府出售比特幣',
    titleEn: 'Germany Sells Bitcoin',
    description:
      '德國薩克森邦當局 6 月起陸續出售從盜版電影網站 Movie2k 案查扣的約 50,000 枚比特幣，據鏈上資料於 7 月 12 日前後售罄（確切日期未見官方公布）。',
    category: 'regulatory',
    significance: 'notable',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/07/08/germany-owns-2-billion-in-bitcoin-btc-its-freaking-out-investors.html',
      },
    ],
  },
  {
    id: 'trump-bitcoin-conference',
    date: '2024-07-27',
    title: '川普出席比特幣大會',
    titleEn: 'Trump Speaks at Bitcoin Conference',
    description:
      '美國前總統川普在納什維爾 Bitcoin 2024 大會演講，表示若當選將不出售政府持有的比特幣、建立國家比特幣儲備，並揚言「第一天」撤換 SEC 主席。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/07/27/trump-bitcoin-conference-harris.html',
      },
    ],
  },
  {
    id: 'bitcoin-core-28',
    date: '2024-10-02',
    title: 'Bitcoin Core 28.0 發布',
    titleEn: 'Bitcoin Core 28.0 Released',
    description:
      'Bitcoin Core 28.0 發布：版本 3 交易依 TRUC（BIP-431）規則成為標準交易、可機會式轉發 1 父 1 子（1p1c）交易包、新增 Pay-to-Anchor（P2A）輸出類型，並將 mempoolfullrbf 預設改為開啟（full-RBF），同時支援 Testnet4。',
    category: 'technical',
    significance: 'major',
    relatedBips: ['bip-0431'],
    links: [{ label: '發布說明', url: 'https://bitcoincore.org/en/releases/28.0/' }],
  },
  {
    id: 'btc-100k',
    date: '2024-12-05',
    title: '比特幣突破 100,000 美元',
    titleEn: 'Bitcoin Breaks $100,000',
    description: '比特幣於美東時間 12 月 4 日深夜（UTC 12 月 5 日）首次突破 100,000 美元。',
    category: 'market',
    significance: 'critical',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/12/05/bitcoin-does-the-thing-gets-to-100000.html',
      },
    ],
  },
  {
    id: 'microstrategy-nasdaq100',
    date: '2024-12-13',
    title: 'MicroStrategy 納入 Nasdaq-100',
    titleEn: 'MicroStrategy Joins Nasdaq-100',
    description: 'Nasdaq 宣布 MicroStrategy 將於 12 月 23 日納入 Nasdaq-100 指數。',
    category: 'adoption',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2024/12/13/bitcoin-proxy-microstrategy-to-join-the-nasdaq-100-and-heavily-traded-qqq-etf.html',
      },
    ],
  },

  // ===== 2025 =====
  {
    id: 'strategic-reserve-order',
    date: '2025-01-23',
    title: '美國總統簽署數位資產行政命令',
    titleEn: 'US President Signs Digital Asset Executive Order',
    description:
      '川普總統簽署行政命令〈Strengthening American Leadership in Digital Financial Technology〉，成立總統數位資產市場工作小組，禁止在美國建立或發行央行數位貨幣（CBDC），並要求評估建立國家數位資產儲備；命令本身未提及比特幣。',
    category: 'regulatory',
    significance: 'critical',
    links: [
      {
        label: '白宮行政命令',
        url: 'https://www.whitehouse.gov/presidential-actions/2025/01/strengthening-american-leadership-in-digital-financial-technology/',
      },
    ],
  },
  {
    id: 'el-salvador-law-amended',
    date: '2025-01-29',
    title: '薩爾瓦多修正《比特幣法》',
    titleEn: 'El Salvador Amends Bitcoin Law',
    description:
      '配合國際貨幣基金（IMF）融資計畫，薩爾瓦多國會於 1 月底通過《比特幣法》修正案（此處採 1 月 29 日表決日）：民間接受比特幣改為自願，並自法律中移除比特幣作為貨幣的概念。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'IMF 國家報告',
        url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1slvea2025001-print-pdf.pdf',
      },
    ],
  },
  {
    id: 'strategic-bitcoin-reserve',
    date: '2025-03-06',
    title: '美國以行政命令設立戰略比特幣儲備',
    titleEn: 'Executive Order Establishes US Strategic Bitcoin Reserve',
    description:
      '川普總統簽署行政命令〈Establishment of the Strategic Bitcoin Reserve and United States Digital Asset Stockpile〉，以財政部已透過刑事或民事沒收程序取得的比特幣成立戰略比特幣儲備，存入的比特幣不得出售。命令另要求財政部與商務部研擬預算中立、不增加納稅人負擔的增持方式，其他數位資產則另列「數位資產儲存庫」。',
    category: 'regulatory',
    significance: 'critical',
    links: [
      {
        label: '白宮行政命令',
        url: 'https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/',
      },
    ],
  },
  {
    id: 'bitcoin-policy-summit',
    date: '2025-03-07',
    title: '白宮首屆加密貨幣高峰會',
    titleEn: 'First White House Crypto Summit',
    description:
      '白宮舉辦首屆加密貨幣高峰會，由白宮 AI 與加密貨幣事務主管 David Sacks 主持，討論穩定幣法規、市場結構與戰略比特幣儲備的運作。',
    category: 'regulatory',
    significance: 'major',
    links: [
      {
        label: 'CNBC 報導',
        url: 'https://www.cnbc.com/2025/03/07/trumps-first-crypto-summit-has-attendees-ready-to-push-for-regulation.html',
      },
    ],
  },
  {
    id: 'bitcoin-core-29',
    date: '2025-04-14',
    title: 'Bitcoin Core 29.0 發布',
    titleEn: 'Bitcoin Core 29.0 Released',
    description:
      'Bitcoin Core 29.0 發布：建置系統由 Autotools 改為 CMake，引入「暫時性粉塵」（ephemeral dust）政策，移除 UPnP 支援，並移除 -mempoolfullrbf 選項，使 full-RBF 成為固定行為。',
    category: 'technical',
    significance: 'notable',
    links: [{ label: '發布說明', url: 'https://bitcoincore.org/en/releases/29.0/' }],
  },
  {
    id: 'bitcoin-core-30',
    date: '2025-10-10',
    title: 'Bitcoin Core 30.0 發布',
    titleEn: 'Bitcoin Core 30.0 Released',
    description:
      'Bitcoin Core 30.0 發布：-datacarriersize 預設改為 100,000（實質取消 OP_RETURN 的 83 位元組上限）並允許多個 OP_RETURN 輸出，預設最低轉發費率降為 0.1 sat/vB，且不再支援建立或載入 BDB 舊式錢包。OP_RETURN 的改動在發布前引發社群激烈辯論。',
    category: 'technical',
    significance: 'major',
    links: [{ label: '發布說明', url: 'https://bitcoincore.org/en/releases/30.0/' }],
  },

  // ===== 2026 =====
  {
    id: 'bip-360-361-drafts',
    date: '2026-02-11',
    title: '後量子提案：BIP-360 以 P2MR 合併、BIP-361 獲得編號',
    titleEn: 'BIP-360 P2MR & BIP-361 Post-Quantum Migration Drafts',
    description:
      '2026 年 2 月 11 日，BIP-360 以 Pay-to-Merkle-Root（P2MR）名稱併入 BIPs 儲存庫，移除 Taproot 的 key-path 以抵禦長時間曝險的量子攻擊；同日 BIP-361 獲分配編號，提議分階段禁止轉入易受量子攻擊的地址並讓舊簽章退場。兩者皆為草案，尚無啟用時程。',
    category: 'technical',
    significance: 'major',
    links: [
      { label: 'BIP-360', url: 'https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki' },
      { label: 'BIP-361', url: 'https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki' },
      { label: '量子安全專題', url: '/quantum/migration' },
    ],
  },
  {
    id: 'google-ecdlp-estimate-2026',
    date: '2026-03-30',
    title: 'Google 研究：破解 256 位元橢圓曲線約需 50 萬物理量子位元',
    titleEn: 'Google Quantum AI ECDLP Resource Estimate',
    description:
      'Babbush、Gidney 等人估計，在物理錯誤率 10⁻³ 的超導架構上，少於 50 萬個物理量子位元即可在數分鐘內執行破解 256 位元橢圓曲線離散對數的電路；作者以零知識證明驗證結果而不公開電路。',
    category: 'technical',
    significance: 'critical',
    links: [
      { label: '論文', url: 'https://arxiv.org/abs/2603.28846' },
      { label: '量子資源估算', url: '/quantum/resources' },
    ],
  },
  {
    id: 'bitcoin-core-31',
    date: '2026-04-19',
    title: 'Bitcoin Core 31.0 發布',
    titleEn: 'Bitcoin Core 31.0 Released',
    description:
      'Bitcoin Core 31.0 發布：交易池改以「cluster mempool」重新實作，以叢集上限（64 筆交易、101 kvB）取代祖先／後代上限，RBF 改為依費率圖判斷並移除 CPFP carve-out；記憶體充足時 -dbcache 預設提高為 1,024 MiB。',
    category: 'technical',
    significance: 'major',
    links: [{ label: '發布說明', url: 'https://bitcoincore.org/en/releases/31.0/' }],
  },
  {
    id: 'bitcoin-core-32-1',
    date: '2026-10-27',
    title: 'Bitcoin Core 32.1 發布',
    titleEn: 'Bitcoin Core 32.1 Released',
    description:
      'Bitcoin Core 32.1 發布（32.0 已加上標籤但因最後關頭的問題未正式釋出）：預設最大自動連線數由 125 提高為 200、estimatesmartfee 加入以交易池內容估算的費率估計器，PSBT 相關 RPC 預設建立第 2 版 PSBT。',
    category: 'technical',
    significance: 'notable',
    links: [{ label: '發布說明', url: 'https://bitcoincore.org/en/releases/32.1/' }],
  },
];

// 比特幣特殊節日
export const bitcoinHolidays: BitcoinHoliday[] = [
  {
    id: 'genesis-day',
    date: '01-03',
    name: '創世區塊日',
    nameEn: 'Genesis Block Day / Proof of Keys Day',
    description:
      '紀念 2009 年比特幣創世區塊的誕生，也是「密鑰證明日」(Proof of Keys Day)。鼓勵將比特幣從交易所轉到自己的錢包。',
    origin: '2009 年 1 月 3 日',
    icon: '🏛️',
    celebrationIdeas: ['驗證創世區塊', '將比特幣轉到自己的錢包', '回顧比特幣歷史'],
  },
  {
    id: 'running-bitcoin-day',
    date: '01-12',
    name: 'Hal Finney 日',
    nameEn: 'Running Bitcoin Day',
    description:
      '紀念 Hal Finney 發出經典推文 "Running bitcoin" 並收到第一筆 P2P 比特幣交易的日子。Hal Finney 是比特幣的第一個使用者（除中本聰外）和重要貢獻者。',
    origin: '2009 年 1 月 12 日',
    icon: '🏃',
    celebrationIdeas: ['執行比特幣節點', '學習 RPOW', '緬懷 Hal Finney 的貢獻'],
  },
  {
    id: 'lightning-day',
    date: '03-15',
    name: '閃電網路日',
    nameEn: 'Lightning Network Day',
    description: '紀念 2018 年閃電網路在比特幣主網正式上線，開啟 Layer 2 擴展新時代。',
    origin: '2018 年 3 月 15 日',
    icon: '⚡',
    celebrationIdeas: ['開設閃電通道', '用閃電網路支付', '學習 HTLC 原理'],
  },
  {
    id: 'pizza-day',
    date: '05-22',
    name: 'Bitcoin Pizza Day',
    nameEn: 'Bitcoin Pizza Day',
    description:
      '紀念 2010 年 Laszlo Hanyecz 用 10,000 BTC 購買兩個披薩，這是比特幣首次被用於實際商品交易。這是比特幣最著名的節日之一。',
    origin: '2010 年 5 月 22 日',
    icon: '🍕',
    celebrationIdeas: ['吃披薩', '用比特幣或閃電網路買披薩', '計算 10,000 BTC 的現值'],
  },
  {
    id: 'len-sassaman-day',
    date: '07-03',
    name: 'Len Sassaman 紀念日',
    nameEn: 'Len Sassaman Day',
    description:
      '紀念密碼龐克先驅 Len Sassaman，其隱私技術與匿名轉寄工作影響了比特幣的發展。其悼文後來被寫入比特幣區塊鏈。',
    origin: '社群自發紀念',
    icon: '🕯️',
    celebrationIdeas: ['學習密碼學歷史', '使用 PGP 加密', '探索隱私技術'],
  },
  {
    id: 'independence-day',
    date: '08-01',
    name: '比特幣獨立日',
    nameEn: 'Bitcoin Independence Day',
    description:
      '紀念 2017 年使用者啟用軟分叉 (UASF) 成功，社群證明了使用者才是比特幣網路的最終決策者，而非礦工或企業。',
    origin: '2017 年 8 月 1 日',
    icon: '🗽',
    celebrationIdeas: ['執行全節點', '學習 UASF 歷史', '參與社群討論'],
  },
  {
    id: 'segwit-day',
    date: '08-24',
    name: 'SegWit 日',
    nameEn: 'SegWit Day',
    description:
      '紀念 2017 年隔離見證（SegWit）在比特幣主網啟用，這是比特幣最重要的協定升級之一，解決了交易延展性問題。',
    origin: '2017 年 8 月 24 日',
    icon: '🔧',
    celebrationIdeas: ['學習 SegWit 原理', '升級到 Native SegWit 地址', '研究交易延展性問題'],
  },
  {
    id: 'whitepaper-day',
    date: '10-31',
    name: '白皮書日',
    nameEn: 'Whitepaper Day / Bitcoin Halloween',
    description: '紀念 2008 年中本聰發布比特幣白皮書，也恰逢萬聖節。這是比特幣的「生日」。',
    origin: '2008 年 10 月 31 日',
    icon: '📜',
    celebrationIdeas: ['閱讀白皮書', '分享比特幣知識', '舉辦線上討論會'],
  },
  {
    id: 'taproot-day',
    date: '11-14',
    name: 'Taproot 日',
    nameEn: 'Taproot Day',
    description:
      '紀念 2021 年 Taproot 升級啟用，引入 Schnorr 簽章，改善比特幣多簽與複雜腳本的隱私與效率。',
    origin: '2021 年 11 月 14 日',
    icon: '🌳',
    celebrationIdeas: ['學習 Schnorr 簽章', '探索 Tapscript', '研究 MAST 結構'],
  },
  {
    id: 'first-halving-day',
    date: '11-28',
    name: '首次減半紀念日',
    nameEn: 'First Halving Anniversary',
    description:
      '紀念 2012 年比特幣首次減半，區塊獎勵從 50 BTC 減至 25 BTC，驗證了比特幣的貨幣政策。',
    origin: '2012 年 11 月 28 日',
    icon: '✂️',
    celebrationIdeas: ['研究減半經濟學', '回顧歷次減半', '查詢下次減半的區塊高度'],
  },
  {
    id: 'satoshi-last-day',
    date: '12-12',
    name: '中本聰告別日',
    nameEn: 'Satoshi Farewell Day',
    description:
      '紀念 2010 年中本聰在論壇最後發言，此後逐漸淡出，將比特幣完全交給社群。體現了比特幣的去中心化精神。',
    origin: '2010 年 12 月 12 日',
    icon: '👋',
    celebrationIdeas: ['思考去中心化的意義', '閱讀中本聰的文章', '感謝社群貢獻者'],
  },
  {
    id: 'hodl-day',
    date: '12-18',
    name: 'HODL 日',
    nameEn: 'HODL Day',
    description:
      '紀念 2013 年 GameKyuubi 在 Bitcointalk 發表的經典醉酒貼文「I AM HODLING」，HODL 成為比特幣文化的標誌性梗。',
    origin: '2013 年 12 月 18 日',
    icon: '💎',
    celebrationIdeas: ['堅定持有', '閱讀原文', '分享 HODL 表情包'],
  },
  {
    id: 'etf-day',
    date: '01-10',
    name: 'ETF 日',
    nameEn: 'Bitcoin ETF Day',
    description:
      '紀念 2024 年美國 SEC 批准首批現貨比特幣 ETF，標誌著華爾街與傳統金融全面接納比特幣的歷史性時刻。',
    origin: '2024 年 1 月 10 日',
    icon: '📈',
    celebrationIdeas: ['研究 ETF 結構', '追蹤機構動態', '學習傳統金融如何接納比特幣'],
  },
  {
    id: 'blocksize-war-victory',
    date: '11-08',
    name: '區塊大小戰爭勝利日',
    nameEn: 'Blocksize War Victory Day',
    description:
      '紀念 2017 年 SegWit2X 硬分叉計畫被取消，比特幣社群成功抵禦企業集團試圖控制協定的行為，證明使用者才是比特幣的主人。',
    origin: '2017 年 11 月 8 日',
    icon: '⚔️',
    celebrationIdeas: ['閱讀《區塊大小戰爭》', '執行全節點', '了解去中心化治理'],
  },
  {
    id: 'bitcoin-legal-tender-day',
    date: '09-07',
    name: '比特幣法幣日',
    nameEn: 'Bitcoin Legal Tender Day',
    description: '紀念 2021 年薩爾瓦多《比特幣法》正式生效，比特幣首次成為主權國家的法定貨幣。',
    origin: '2021 年 9 月 7 日',
    icon: '🇸🇻',
    celebrationIdeas: ['了解薩爾瓦多比特幣政策', '使用 Chivo 錢包', '支持比特幣國家'],
  },
  {
    id: 'difficulty-adjustment-day',
    date: '04-20',
    name: '減半日',
    nameEn: 'Halving Day',
    description:
      '紀念比特幣減半機制，約每四年區塊獎勵減半一次。2024 年第四次減半發生在這一天，區塊獎勵從 6.25 減至 3.125 BTC。',
    origin: '2024 年 4 月 20 日',
    icon: '⛏️',
    celebrationIdeas: ['計算下次減半日期', '回顧減半歷史', '理解供應稀缺性'],
  },
  {
    id: 'finney-day',
    date: '01-28',
    name: 'Finney 紀念日',
    nameEn: 'Finney Memorial Day',
    description:
      '紀念 Hal Finney 的生日。Hal Finney 是除中本聰外第一位執行比特幣的使用者、RPOW 發明者、和 PGP 2.0 的主要開發者。2014 年因 ALS 去世。',
    origin: '1956 年 1 月 28 日',
    icon: '🏃',
    celebrationIdeas: ['學習 Hal Finney 的貢獻', '執行比特幣全節點', '閱讀 Hal Finney 的論壇文章'],
  },
  {
    id: 'bitcoin-atm-day',
    date: '10-29',
    name: '首台比特幣 ATM 日',
    nameEn: 'First Bitcoin ATM Day',
    description:
      '紀念 2013 年在加拿大溫哥華 Waves 咖啡店安裝了全球首台比特幣 ATM，讓普通人可以用現金購買比特幣。',
    origin: '2013 年 10 月 29 日',
    icon: '🏧',
    celebrationIdeas: ['找尋附近的比特幣 ATM', '體驗 ATM 購幣', '了解 ATM 發展史'],
  },
  {
    id: 'new-liberty-standard-day',
    date: '10-05',
    name: '首次定價日',
    nameEn: 'First Pricing Day',
    description:
      '紀念 2009 年 New Liberty Standard 發布首個比特幣匯率（1 美元 = 1,309.03 BTC），基於挖礦電力成本計算。',
    origin: '2009 年 10 月 5 日',
    icon: '💵',
    celebrationIdeas: ['計算當年的比特幣價值', '了解價值發現過程', '思考貨幣的本質'],
  },
  {
    id: 'adam-back-day',
    date: '03-28',
    name: 'HashCash 日',
    nameEn: 'HashCash Day',
    description:
      '紀念 1997 年 Adam Back 發明 HashCash 的日子，工作量證明概念後來成為比特幣挖礦的核心技術。',
    origin: '1997 年 3 月 28 日',
    icon: '⚙️',
    celebrationIdeas: ['學習工作量證明原理', '了解密碼龐克歷史', '閱讀 HashCash 論文'],
  },
  {
    id: 'lnp2pbot-day',
    date: '02-28',
    name: '閃電 P2P 交易日',
    nameEn: 'Lightning P2P Day',
    description:
      '紀念去中心化閃電網路 P2P 交易平台的興起，如 RoboSats 和 LNP2PBot，讓使用者可以無需 KYC 購買比特幣。',
    origin: '社群自發紀念',
    icon: '🤖',
    celebrationIdeas: ['嘗試 P2P 交易', '了解去中心化交易', '支持隱私權'],
  },
  {
    id: 'stratosphere-day',
    date: '11-29',
    name: '破萬日',
    nameEn: 'Bitcoin $10K Day',
    description: '紀念 2017 年比特幣價格首次突破 10,000 美元，這是一個重要的心理價位里程碑。',
    origin: '2017 年 11 月 29 日',
    icon: '🚀',
    celebrationIdeas: ['回顧價格歷史', '思考長期價值', '計算投資報酬率'],
  },
  {
    id: 'nakamoto-day',
    date: '04-05',
    name: '中本聰生日',
    nameEn: 'Nakamoto Birthday',
    description:
      '中本聰在 P2P Foundation 註冊資料中填寫的生日（1975 年 4 月 5 日）。1933 年的這一天，羅斯福簽署了沒收黃金的 6102 號行政命令。',
    origin: 'P2P Foundation 註冊資料',
    icon: '🎂',
    celebrationIdeas: ['思考匿名的意義', '閱讀白皮書', '探索 6102 號命令歷史'],
  },
  {
    id: 'freedom-day',
    date: '06-09',
    name: '比特幣自由日',
    nameEn: 'Bitcoin Freedom Day',
    description:
      '紀念 2021 年薩爾瓦多通過比特幣法案的日子，比特幣首次成為主權國家的法定貨幣，開創歷史先河。',
    origin: '2021 年 6 月 9 日',
    icon: '🗽',
    celebrationIdeas: ['了解薩爾瓦多政策', '支持比特幣友好國家', '推廣比特幣採用'],
  },
];

// 輔助函數
export function getMilestonesByYear(year: number): BitcoinMilestone[] {
  return bitcoinMilestones.filter((m) => m.date.startsWith(year.toString()));
}

export function getMilestonesByCategory(
  category: BitcoinMilestone['category']
): BitcoinMilestone[] {
  return bitcoinMilestones.filter((m) => m.category === category);
}

export function getUpcomingHoliday(): BitcoinHoliday | undefined {
  const today = new Date();
  const todayMMDD = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  // 按日期排序
  const sorted = [...bitcoinHolidays].sort((a, b) => a.date.localeCompare(b.date));

  // 找下一個節日（今天或之後）
  const upcoming = sorted.find((h) => h.date >= todayMMDD);

  // 如果今年沒有了，返回明年第一個
  return upcoming || sorted[0];
}

export function getHolidayByMonth(month: number): BitcoinHoliday[] {
  const monthStr = String(month).padStart(2, '0');
  return bitcoinHolidays.filter((h) => h.date.startsWith(monthStr));
}

export function getTodayHoliday(): BitcoinHoliday | undefined {
  const today = new Date();
  const todayMMDD = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return bitcoinHolidays.find((h) => h.date === todayMMDD);
}

// 今日歷史事件
export function getTodayInHistory(): BitcoinMilestone[] {
  const today = new Date();
  const todayMMDD = `-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return bitcoinMilestones.filter((m) => m.date.endsWith(todayMMDD));
}

// 取得特定日期的歷史事件
export function getHistoryByDate(month: number, day: number): BitcoinMilestone[] {
  const mmdd = `-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return bitcoinMilestones.filter((m) => m.date.endsWith(mmdd));
}

// 分類標籤
export const categoryLabels: Record<BitcoinMilestone['category'], string> = {
  genesis: '起源',
  technical: '技術',
  adoption: '採用',
  regulatory: '監管',
  market: '市場',
  community: '社群',
};

export const categoryColors: Record<BitcoinMilestone['category'], string> = {
  genesis: 'bitcoin',
  technical: 'lightning',
  adoption: 'success',
  regulatory: 'warning',
  market: 'nostr',
  community: 'default',
};

// 統計資訊
export function getTimelineStats() {
  const years = [...new Set(bitcoinMilestones.map((m) => m.date.substring(0, 4)))];
  const categories = bitcoinMilestones.reduce(
    (acc, m) => {
      acc[m.category] = (acc[m.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    totalMilestones: bitcoinMilestones.length,
    totalHolidays: bitcoinHolidays.length,
    yearsCovered: years.length,
    firstYear: Math.min(...years.map(Number)),
    lastYear: Math.max(...years.map(Number)),
    criticalEvents: bitcoinMilestones.filter((m) => m.significance === 'critical').length,
    categoryCounts: categories,
  };
}
