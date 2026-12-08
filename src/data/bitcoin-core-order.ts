/**
 * Reading order of the Bitcoin Core section. The hub page groups by this,
 * and ArticleLayout derives every page's prev/next links from the flattened
 * order, so the two directions can never disagree.
 */
export const coreGroups: Record<string, { label: string; slugs: string[] }> = {
  consensus: {
    label: '共識與區塊',
    slugs:
      'consensus block-structure block-header block-validation block-weight block-subsidy coinbase-transaction difficulty genesis-block merkle-tree median-time-past chain-state checkpoints assumevalid assumeutxo softforks version-bits orphan-blocks undo-data witness-commitment'.split(
        ' '
      ),
  },
  tx: {
    label: '交易與腳本',
    slugs:
      'transaction txid-malleability wtxid segwit witness-program tx-weight vbytes compact-serialization script script-validation scriptpubkey-types sighash sighash-anyprevout sigops op-return op-cltv op-csv op-ctv nsequence timelock'.split(
        ' '
      ),
  },
  taproot: {
    label: 'Taproot 與密碼學',
    slugs:
      'taproot taproot-annex key-path script-path leaf-versions tagged-hashes schnorr x-only-pubkeys musig2 libsecp256k1 miniscript silent-payments multisig'.split(
        ' '
      ),
  },
  mempool: {
    label: 'Mempool 與手續費',
    slugs:
      'mempool mempool-policy mempool-eviction cluster-mempool ancestor-limits standardness dust fees fee-estimation rbf full-rbf cpfp bumpfee package-relay v3-transactions transaction-pinning pay-to-anchor anchor-outputs testmempoolaccept orphan-transactions'.split(
        ' '
      ),
  },
  p2p: {
    label: 'P2P 協議',
    slugs:
      'p2p-protocol message-types version-handshake ping-pong inv-message getdata-message notfound getheaders headers-message headers-first sendheaders sendcmpct compact-blocks block-relay-only blocksonly feefilter mempool-message wtxidrelay erlay bip324 network-magic transaction-broadcast'.split(
        ' '
      ),
  },
  network: {
    label: '節點與網路安全',
    slugs:
      'node-discovery addrman getaddr asmap banlist peer-management tor i2p cjdns network-traffic node-security ibd block-download block-locator bloom-filters spv compact-block-filters eclipse-attack sybil-attack'.split(
        ' '
      ),
  },
  mining: {
    label: '挖礦與攻擊',
    slugs:
      'mining getblocktemplate stratum-v2 rpc-mining selfish-mining 51-attack double-spend fee-sniping'.split(
        ' '
      ),
  },
  wallet: {
    label: '錢包',
    slugs:
      'wallet-types hd-wallets descriptors addresses base58 bech32 address-reuse coin-selection coin-control coinjoin psbt hardware-wallet watchonly wallet-backup wallet-encryption backup-recovery signmessage rescanblockchain'.split(
        ' '
      ),
  },
  ops: {
    label: '節點操作與開發',
    slugs:
      'bitcoin-cli rpc-guide rpc-blockchain rpc-network rpc-wallet rest-api zmq data-directory block-files leveldb dbcache pruning reindex txindex coinstatsindex utxo-set utxo scantxoutset logging chainparams test-networks contribute'.split(
        ' '
      ),
  },
};

export const coreOrder: string[] = Object.values(coreGroups).flatMap((g) => g.slugs);

const raw = import.meta.glob('../pages/tech/bitcoin-core/*.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const titles: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, src]) => [
    path.split('/').pop()!.replace('.astro', ''),
    src.match(/\btitle="([^"]+)"/)?.[1] ?? '',
  ])
);

type Link = { title: string; href: string };

/** prev/next for a /tech/bitcoin-core/<slug> path; null for other paths. */
export function coreNeighbors(pathname: string): { prev?: Link; next?: Link } | null {
  const slug = pathname.match(/^\/tech\/bitcoin-core\/([^/]+)\/?$/)?.[1];
  if (!slug) return null;
  const i = coreOrder.indexOf(slug);
  if (i < 0) return null;
  const link = (s?: string): Link | undefined =>
    s ? { title: titles[s] || s, href: `/tech/bitcoin-core/${s}` } : undefined;
  return { prev: link(coreOrder[i - 1]), next: link(coreOrder[i + 1]) };
}
