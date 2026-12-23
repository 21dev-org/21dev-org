/**
 * Quantum-threat facts used across /quantum/ and the homepage.
 *
 * Every figure here carries a source URL and an as-of date. Pages must
 * render numbers from this file, never hard-code them, so one edit
 * refreshes the whole site when estimates move.
 */

export const QUANTUM_AS_OF = '2026-12-07';

export interface Source {
  label: string;
  url: string;
  date: string;
}

export const sources = {
  google2026: {
    label:
      'Babbush, Zalcman, Gidney et al., “Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities”, arXiv:2603.28846',
    url: 'https://arxiv.org/abs/2603.28846',
    date: '2026-03-30（v2：2026-04-15）',
  },
  bip360: {
    label: 'BIP-360: Pay-to-Merkle-Root (P2MR)',
    url: 'https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki',
    date: '0.13.0，2026-12-04',
  },
  bip361: {
    label: 'BIP-361: Post Quantum Migration and Legacy Signature Sunset',
    url: 'https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki',
    date: '2026-02-11 指派編號',
  },
  fips203: {
    label: 'NIST FIPS 203 (ML-KEM)',
    url: 'https://csrc.nist.gov/pubs/fips/203/final',
    date: '2024-08-13',
  },
  fips204: {
    label: 'NIST FIPS 204 (ML-DSA)',
    url: 'https://csrc.nist.gov/pubs/fips/204/final',
    date: '2024-08-13',
  },
  fips205: {
    label: 'NIST FIPS 205 (SLH-DSA)',
    url: 'https://csrc.nist.gov/pubs/fips/205/final',
    date: '2024-08-13',
  },
  bip340: {
    label: 'BIP-340: Schnorr Signatures for secp256k1',
    url: 'https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki',
    date: '2020',
  },
  shor1994: {
    label:
      'Peter Shor, “Algorithms for quantum computation: discrete logarithms and factoring”, FOCS 1994',
    url: 'https://doi.org/10.1109/SFCS.1994.365700',
    date: '1994',
  },
  grover1996: {
    label: 'Lov Grover, “A fast quantum mechanical algorithm for database search”, STOC 1996',
    url: 'https://arxiv.org/abs/quant-ph/9605043',
    date: '1996',
  },
  willow: {
    label: 'Google Quantum AI, “Meet Willow, our state-of-the-art quantum chip”',
    url: 'https://blog.google/technology/research/google-willow-quantum-chip/',
    date: '2024-12-09',
  },
  rumorCoverage: {
    label: 'OfficeChai：Shkreli 稱 OpenAI 向美國情報單位披露 P=BQP 結果、P-256 有「實際破解」',
    url: 'https://officechai.com/ai/martin-shkreli-claims-openai-has-disclosed-a-pbqp-result-to-us-intelligence-says-p-256-curve-has-a-practical-break/',
    date: '2026-12-04',
  },
  falcon: {
    label: 'Falcon: Fast-Fourier Lattice-based Compact Signatures over NTRU（FN-DSA 的基礎）',
    url: 'https://falcon-sign.info/',
    date: 'Round 3 規格',
  },
  ch8: {
    label: '《精通比特幣》第三版 第 8 章：數位簽章',
    url: 'https://bitcoinbook-3nd-zh.doge.tg/chapters/digital-signatures.html',
    date: '2026',
  },
  mastering: {
    label: '《精通比特幣》第三版 繁體中文版',
    url: 'https://bitcoinbook-3nd-zh.doge.tg/',
    date: '2026',
  },
} satisfies Record<string, Source>;

/** Resource estimate to break 256-bit ECDLP (secp256k1-class curves). */
export const ecdlpEstimate = {
  logicalQubitsA: 1200,
  toffoliA: 90_000_000,
  logicalQubitsB: 1450,
  toffoliB: 70_000_000,
  physicalQubits: 500_000,
  physicalErrorRate: '10⁻³',
  runtime: '數分鐘',
  source: sources.google2026,
};

/** Today's hardware, for the gap gauge. */
export const hardwareToday = {
  willowQubits: 105,
  source: sources.willow,
};

/** On-chain exposure. */
export const exposure = {
  revealedPubkeyShare: 34, // "over 34%" as of 2026-03-01 per BIP-361 text
  revealedAsOf: '2026-03-01',
  source: sources.bip361,
};

export const bip360 = {
  name: 'Pay-to-Merkle-Root (P2MR)',
  formerNames: ['P2QRH（2024）', 'P2TSH（2025-09）', 'P2MR（2026-02）'],
  status: 'Draft',
  witnessVersion: 2,
  addressPrefix: 'bc1z',
  authors: ['Hunter Beast', 'Ethan Heilman', 'Isabel Foxen Duke'],
  witnessBytesDepth1: 135,
  witnessBytesTaprootKeyPath: 66,
  source: sources.bip360,
};

export const bip361 = {
  status: 'Draft',
  authors: [
    'Jameson Lopp',
    'Christian Papathanasiou',
    'Ian Smith',
    'Joe Ross',
    'Steve Vaile',
    'Pierre-Luc Dallaire-Demers',
  ],
  phases: [
    {
      id: 'A',
      when: '啟用後 160,000 個區塊（約 3 年）',
      what: '禁止把幣送進量子易受攻擊的地址；只允許從舊腳本轉入後量子腳本。',
    },
    {
      id: 'B',
      when: 'Phase A 後 2 年（啟用後約 5 年的旗標日）',
      what: 'ECDSA / Schnorr 花費必須附上一套後量子安全的「救援協定」證明才有效，只用舊簽章不能再花費；草案要求有這樣的協定，但（2026-04-17 版起）還沒指定是哪一套。',
    },
  ],
  source: sources.bip361,
};

export interface SigScheme {
  id: string;
  name: string;
  family: string;
  pubkey: number;
  sig: number;
  pq: boolean;
  note: string;
  source: Source;
}

/** Byte sizes from the respective standards. */
export const signatureSchemes: SigScheme[] = [
  {
    id: 'schnorr',
    name: 'Schnorr（BIP-340）',
    family: '橢圓曲線',
    pubkey: 32,
    sig: 64,
    pq: false,
    note: 'Taproot 現行簽章',
    source: sources.bip340,
  },
  {
    id: 'ecdsa',
    name: 'ECDSA（secp256k1）',
    family: '橢圓曲線',
    pubkey: 33,
    sig: 72,
    pq: false,
    note: 'DER 編碼最多約 72 bytes',
    source: sources.ch8,
  },
  {
    id: 'fndsa512',
    name: 'FN-DSA-512（Falcon）',
    family: '格密碼（NTRU）',
    pubkey: 897,
    sig: 666,
    pq: true,
    note: '最小的後量子簽章之一，但實作需浮點運算、側通道難防',
    source: sources.falcon,
  },
  {
    id: 'mldsa44',
    name: 'ML-DSA-44（Dilithium）',
    family: '格密碼（Module-LWE）',
    pubkey: 1312,
    sig: 2420,
    pq: true,
    note: 'NIST 主推的通用簽章',
    source: sources.fips204,
  },
  {
    id: 'slhdsa128s',
    name: 'SLH-DSA-128s（SPHINCS+）',
    family: '雜湊函數',
    pubkey: 32,
    sig: 7856,
    pq: true,
    note: '只依賴雜湊函數安全性，最保守',
    source: sources.fips205,
  },
  {
    id: 'slhdsa128f',
    name: 'SLH-DSA-128f',
    family: '雜湊函數',
    pubkey: 32,
    sig: 17088,
    pq: true,
    note: '簽得快、但簽章更大',
    source: sources.fips205,
  },
];

export interface AddressExposure {
  type: string;
  prefix: string;
  pubkeyOnChain: '永遠公開' | '花費時才公開' | '重複使用即公開';
  risk: 'high' | 'medium' | 'low';
  why: string;
}

export const addressExposure: AddressExposure[] = [
  {
    type: 'P2PK',
    prefix: '（無地址）',
    pubkeyOnChain: '永遠公開',
    risk: 'high',
    why: '公鑰直接寫在輸出腳本裡。中本聰時代的挖礦獎勵多半是這種。',
  },
  {
    type: 'P2TR（Taproot）',
    prefix: 'bc1p…',
    pubkeyOnChain: '永遠公開',
    risk: 'high',
    why: '輸出就是一把（調整後的）公鑰，key-path 讓量子攻擊者可以直接下手。',
  },
  {
    type: 'P2PKH',
    prefix: '1…',
    pubkeyOnChain: '花費時才公開',
    risk: 'medium',
    why: '鏈上只有公鑰雜湊；但只要地址花費過或被重複使用，公鑰就曝光。',
  },
  {
    type: 'P2WPKH',
    prefix: 'bc1q…',
    pubkeyOnChain: '花費時才公開',
    risk: 'medium',
    why: '同 P2PKH：未花費、未重用的地址受雜湊保護。',
  },
  {
    type: 'P2SH / P2WSH 多簽',
    prefix: '3… / bc1q…(長)',
    pubkeyOnChain: '花費時才公開',
    risk: 'medium',
    why: '腳本雜湊保護公鑰，直到第一次花費揭露整個腳本。',
  },
  {
    type: 'P2MR（BIP-360 草案）',
    prefix: 'bc1z…',
    pubkeyOnChain: '花費時才公開',
    risk: 'low',
    why: '拿掉 Taproot 的 key-path，只承諾腳本樹的 Merkle root，抵禦長時間曝險攻擊。',
  },
];

export interface QuantumMilestone {
  date: string;
  title: string;
  kind: 'theory' | 'hardware' | 'standard' | 'bitcoin' | 'rumor';
  detail: string;
}

export const quantumTimeline: QuantumMilestone[] = [
  {
    date: '1994',
    title: 'Shor 演算法',
    kind: 'theory',
    detail: '證明量子電腦可在多項式時間內分解整數、解離散對數。',
  },
  {
    date: '1996',
    title: 'Grover 演算法',
    kind: 'theory',
    detail: '無結構搜尋的平方加速：2ⁿ → 2ⁿ⁄².',
  },
  {
    date: '2009-01',
    title: '比特幣上線',
    kind: 'bitcoin',
    detail: '早期挖礦獎勵使用 P2PK，公鑰直接上鏈。',
  },
  {
    date: '2021-11',
    title: 'Taproot 啟用',
    kind: 'bitcoin',
    detail: 'P2TR 輸出把（調整後）公鑰放上鏈，提升隱私也擴大量子曝險面。',
  },
  {
    date: '2024-08',
    title: 'NIST 發布 FIPS 203 / 204 / 205',
    kind: 'standard',
    detail: 'ML-KEM、ML-DSA、SLH-DSA 成為首批後量子標準。',
  },
  {
    date: '2024-12',
    title: 'Google Willow（105 量子位元）',
    kind: 'hardware',
    detail: '首次展示「低於閾值」的量子糾錯：碼距越大、邏輯錯誤率越低。',
  },
  {
    date: '2026-02',
    title: 'BIP-360 更名 P2MR（02-10）、BIP-361 獲得編號（02-11）',
    kind: 'bitcoin',
    detail: '後量子輸出類型與舊簽章退場計畫，兩者皆為 Draft。',
  },
  {
    date: '2026-03',
    title: 'Google：破解 256-bit ECDLP 需 < 50 萬物理量子位元',
    kind: 'theory',
    detail: '約 1,200 邏輯量子位元、數分鐘完成；以零知識證明公開結果、不公開電路。',
  },
  {
    date: '2026-12',
    title: '「OpenAI 證明 P=BQP、P-256 被破」傳聞',
    kind: 'rumor',
    detail: '無論文、無預印本；未獲 OpenAI、NIST 或 NSA 證實。見謠言查核。',
  },
];

/* ------------------------------------------------------------------ */
/* Resource-estimate history (physical qubits, log-scale chart)        */
/* ------------------------------------------------------------------ */

export interface Estimate {
  year: number;
  target: 'ECC-256' | 'RSA-2048';
  physicalQubits: number;
  runtime: string;
  label: string;
  url: string;
}

export const estimateHistory: Estimate[] = [
  {
    year: 2019,
    target: 'RSA-2048',
    physicalQubits: 20_000_000,
    runtime: '8 小時',
    label: 'Gidney & Ekerå 2019',
    url: 'https://arxiv.org/abs/1905.09749',
  },
  {
    year: 2022,
    target: 'ECC-256',
    physicalQubits: 13_000_000,
    runtime: '1 天',
    label: 'Webber et al. 2022（AVS Quantum Science）',
    url: 'https://doi.org/10.1116/5.0073075',
  },
  {
    year: 2025,
    target: 'RSA-2048',
    physicalQubits: 1_000_000,
    runtime: '< 1 週',
    label: 'Gidney 2025',
    url: 'https://arxiv.org/abs/2505.15917',
  },
  {
    year: 2026,
    target: 'ECC-256',
    physicalQubits: 500_000,
    runtime: '數分鐘',
    label: 'Babbush, Gidney et al. 2026',
    url: 'https://arxiv.org/abs/2603.28846',
  },
];

/** Largest announced physical-qubit chips (gate-based), for the hardware line. */
export interface Chip {
  year: number;
  qubits: number;
  name: string;
  url: string;
}

export const hardwareHistory: Chip[] = [
  {
    year: 2019,
    qubits: 53,
    name: 'Google Sycamore',
    url: 'https://www.nature.com/articles/s41586-019-1666-5',
  },
  {
    year: 2021,
    qubits: 127,
    name: 'IBM Eagle',
    url: 'https://newsroom.ibm.com/2021-11-16-IBM-Unveils-Breakthrough-127-Qubit-Quantum-Processor',
  },
  {
    year: 2022,
    qubits: 433,
    name: 'IBM Osprey',
    url: 'https://newsroom.ibm.com/2022-11-09-IBM-Unveils-400-Qubit-Plus-Quantum-Processor-and-Next-Generation-IBM-Quantum-System-Two',
  },
  {
    year: 2023,
    qubits: 1121,
    name: 'IBM Condor',
    url: 'https://www.ibm.com/quantum/blog/quantum-roadmap-2033',
  },
  {
    year: 2024,
    qubits: 105,
    name: 'Google Willow（低於閾值糾錯）',
    url: 'https://blog.google/technology/research/google-willow-quantum-chip/',
  },
];

/** Logical-qubit counts for 256-bit ECDLP over time. */
export const logicalHistory = [
  {
    year: 2017,
    logical: 2330,
    label: 'Roetteler, Naehrig, Svore, Lauter（ASIACRYPT 2017；依 9n+2⌈log₂n⌉+10 以 n=256 推算）',
    url: 'https://arxiv.org/abs/1706.06752',
  },
  {
    year: 2026,
    logical: 1200,
    label: 'Babbush, Gidney et al. 2026',
    url: 'https://arxiv.org/abs/2603.28846',
  },
];

/* ------------------------------------------------------------------ */
/* Chapter map for /quantum/                                           */
/* ------------------------------------------------------------------ */

export interface QuantumChapter {
  slug: string;
  href: string;
  no: string;
  title: string;
  short: string;
  minutes: number;
}

export const quantumChapters: QuantumChapter[] = [
  {
    slug: '',
    href: '/quantum/',
    no: '00',
    title: '總覽：量子威脅的真相',
    short: '三分鐘看懂全局',
    minutes: 4,
  },
  {
    slug: 'fact-check',
    href: '/quantum/fact-check',
    no: '01',
    title: '謠言查核',
    short: '「ECC 被破了」？逐條驗證',
    minutes: 5,
  },
  {
    slug: 'elliptic-curves',
    href: '/quantum/elliptic-curves',
    no: '02',
    title: '橢圓曲線互動實驗室',
    short: '親手做點加法，感受離散對數',
    minutes: 8,
  },
  {
    slug: 'shor',
    href: '/quantum/shor',
    no: '03',
    title: 'Shor 演算法',
    short: '量子電腦如何找出私鑰',
    minutes: 7,
  },
  {
    slug: 'grover',
    href: '/quantum/grover',
    no: '04',
    title: 'Grover 與挖礦',
    short: '為什麼 SHA-256 與挖礦相對安全',
    minutes: 6,
  },
  {
    slug: 'resources',
    href: '/quantum/resources',
    no: '05',
    title: '量子資源估算',
    short: '要多少量子位元？差距多遠？',
    minutes: 5,
  },
  {
    slug: 'exposure',
    href: '/quantum/exposure',
    no: '06',
    title: '哪些比特幣會曝險',
    short: '地址類型、長短曝險攻擊',
    minutes: 7,
  },
  {
    slug: 'post-quantum-signatures',
    href: '/quantum/post-quantum-signatures',
    no: '07',
    title: '後量子簽章',
    short: 'ML-DSA、SLH-DSA、FN-DSA 與區塊空間',
    minutes: 7,
  },
  {
    slug: 'migration',
    href: '/quantum/migration',
    no: '08',
    title: 'BIP-360 / 361 遷移路線',
    short: 'P2MR、舊簽章退場與爭議',
    minutes: 8,
  },
];

/** Largest announced gate-based chip so far, and the one gap figure the whole site uses. */
/**
 * Largest gate-model superconducting chip. Neutral-atom arrays are larger
 * (Caltech, 6,100 trapped-atom qubits, Nature 2025:
 * https://www.pma.caltech.edu/news/caltech-team-sets-record-with-6100-qubit-array)
 * but were shown without entangling gates across the array, so they are not
 * the same yardstick.
 */
export const largestChip = hardwareHistory.reduce((a, b) => (b.qubits > a.qubits ? b : a));
export const qubitGap = Math.round(ecdlpEstimate.physicalQubits / largestChip.qubits);
