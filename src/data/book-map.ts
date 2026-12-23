/**
 * Maps site pages to the matching chapter of 《精通比特幣》第三版（繁中）.
 * ArticleLayout looks up the current path and renders a "延伸閱讀" card.
 */

const BASE = 'https://bitcoinbook-3nd-zh.doge.tg/chapters/';

export const bookChapters = {
  intro: { no: '第 1 章', title: '介紹', href: `${BASE}bitcoin-introduction.html` },
  how: { no: '第 2 章', title: '比特幣如何運作', href: `${BASE}how-bitcoin-works.html` },
  core: { no: '第 3 章', title: 'Bitcoin Core：參考實作', href: `${BASE}bitcoin-core.html` },
  keys: { no: '第 4 章', title: '金鑰與地址', href: `${BASE}keys-addresses.html` },
  wallets: { no: '第 5 章', title: '錢包恢復', href: `${BASE}wallets-recovery.html` },
  tx: { no: '第 6 章', title: '交易', href: `${BASE}transactions.html` },
  auth: { no: '第 7 章', title: '授權與認證', href: `${BASE}authorization-authentication.html` },
  sigs: { no: '第 8 章', title: '數位簽章', href: `${BASE}digital-signatures.html` },
  fees: { no: '第 9 章', title: '交易手續費', href: `${BASE}transaction-fees.html` },
  network: { no: '第 10 章', title: '比特幣網路', href: `${BASE}bitcoin-network.html` },
  chain: { no: '第 11 章', title: '區塊鏈', href: `${BASE}blockchain.html` },
  mining: { no: '第 12 章', title: '挖礦與共識', href: `${BASE}mining-consensus.html` },
  security: { no: '第 13 章', title: '比特幣安全性', href: `${BASE}bitcoin-security.html` },
  l2: { no: '第 14 章', title: '第二層應用', href: `${BASE}layer2-applications.html` },
  whitepaper: { no: '附錄 A', title: '比特幣白皮書', href: `${BASE}bitcoin-whitepaper.html` },
} as const;

export type BookChapterKey = keyof typeof bookChapters;

/** path fragment → chapter; first match wins, so order specific → general. */
const rules: [RegExp, BookChapterKey][] = [
  [/learn\/basics\/(what-is-bitcoin|bitcoin-history)/, 'intro'],
  [/learn\/basics\/how-bitcoin-works/, 'how'],
  [/learn\/basics\/running-node/, 'core'],
  [/learn\/basics\/(wallet-guide)/, 'wallets'],
  [/learn\/basics\/buying-bitcoin/, 'intro'], // ch. 1: Getting Your First Bitcoin
  [/learn\/basics\/security-basics/, 'security'],
  [/learn\/intermediate\/(keys|address-types)/, 'keys'],
  [/learn\/intermediate\/hd-wallets/, 'wallets'],
  [/learn\/intermediate\/(utxo-model|transaction-structure|psbt|coin-selection)/, 'tx'],
  [/learn\/intermediate\/(script-basics|multisig|timelock)/, 'auth'],
  [/learn\/intermediate\/(fee-estimation|rbf-cpfp)/, 'fees'],
  [/learn\/intermediate\/(blockchain)/, 'chain'],
  [/learn\/intermediate\/(mining)/, 'mining'],
  [/learn\/intermediate\/(network)/, 'network'],
  [/learn\/advanced\/(digital-signatures|schnorr|musig2)/, 'sigs'],
  [/learn\/advanced\/(taproot|script-language|miniscript|output-descriptors)/, 'auth'],
  [/learn\/advanced\/silent-payments/, 'keys'],
  [/learn\/(lightning|advanced\/(dlc|coinjoin))/, 'l2'],
  [/tech\/bitcoin-core\/(hd-wallets|descriptors|backup-recovery|wallet-backup)/, 'wallets'],
  [/tech\/bitcoin-core\/(addresses|base58|bech32|x-only|libsecp256k1)/, 'keys'],
  [/tech\/bitcoin-core\/(schnorr|sighash|musig2|tagged-hashes|x-only)/, 'sigs'],
  [
    /tech\/bitcoin-core\/(taproot|key-path|script-path|leaf-versions|miniscript|multisig|op-c|timelock|nsequence)/,
    'auth',
  ],
  [
    /tech\/bitcoin-core\/(mempool|rbf|full-rbf|cpfp|bumpfee|package-relay|v3-|cluster-mempool|ancestor|standardness|transaction-pinning|pay-to-anchor|orphan-transactions|testmempoolaccept)/,
    'fees',
  ],
  [
    /tech\/bitcoin-core\/(pruning|bitcoin-cli|rpc-|rest-api|zmq|data-directory|block-files|leveldb|dbcache|reindex|txindex|coinstatsindex|logging|chainparams|test-networks|assumeutxo|assumevalid|ibd)/,
    'core',
  ],
  [/tech\/bitcoin-core\/(fees|fee-estimation|vbytes|tx-weight|dust|package-relay|v3-)/, 'fees'],
  [
    /tech\/bitcoin-core\/(p2p|node-discovery|peer-|version-handshake|compact-block|bip324|spv)/,
    'network',
  ],
  [/tech\/bitcoin-core\/(block-header|block-structure|merkle|genesis|headers-first)/, 'chain'],
  [
    /tech\/bitcoin-core\/(mining|difficulty|consensus|block-subsidy|softfork|version-bits|selfish)/,
    'mining',
  ],
  [
    /tech\/bitcoin-core\/(script|scriptpubkey|segwit|transaction|wtxid|witness|tx-weight|vbytes|txid|sigops|op-return)/,
    'tx',
  ],
  [
    /tech\/bitcoin-core\/(51-attack|eclipse|node-security|wallet-encryption|hardware-wallet)/,
    'security',
  ],
  [/tech\/lightning\//, 'l2'],
];

export function chapterForPath(path: string) {
  for (const [re, key] of rules) if (re.test(path)) return bookChapters[key];
  return undefined;
}
