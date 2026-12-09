import { makeNeighbors, titlesFrom, type Groups } from '@/lib/reading-order';

/**
 * Reading order of the Lightning section. The hub groups by this, and
 * ArticleLayout derives every page's prev/next links from the flattened order.
 */
export const lightningGroups: Groups = {
  channels: {
    label: '通道與承諾交易',
    slugs:
      'payment-channels channel-opening funding-tx commitment-tx revocation penalty-tx channel-states channel-reserve channel-capacity channel-types cooperative-close force-close static-remote-key anchor-outputs dual-funded splicing zero-conf wumbo-channels scid-alias private-channels data-loss-protection channel-backup simple-taproot-channels taproot-channels musig2 eltoo channel-factories key-derivation'.split(
        ' '
      ),
  },
  payments: {
    label: 'HTLC 與支付',
    slugs:
      'htlc htlc-scripts htlc-limits htlc-intercept payment-hash payment-secret payment-lifecycle payment-metadata payment-retries payment-probes failure-codes cltv-expiry timelocks dust-limits mpp mpp-splitting amp keysend hold-invoices custom-records ptlcs async-payments'.split(
        ' '
      ),
  },
  routing: {
    label: '路由與隱私',
    slugs:
      'routing pathfinding sphinx bolt-onion onion-messages route-blinding blinded-paths route-hints shadow-routes trampoline channel-scoring probing-privacy fees inbound-fees channel-jamming'.split(
        ' '
      ),
  },
  specs: {
    label: '發票與規格',
    slugs:
      'bolt-overview bolt-messages bolt-invoice invoice-encoding invoice-expiry invoice-request bolt12-offers bolt12-recurrence offers-refunds tlv-streams feature-bits lnurl lightning-address webln'.split(
        ' '
      ),
  },
  gossip: {
    label: '網路與 Gossip',
    slugs:
      'gossip gossip-sync channel-announcements channel-update-gossip node-announcements network-topology peer-connection neutrino'.split(
        ' '
      ),
  },
  ops: {
    label: '流動性與營運',
    slugs:
      'liquidity inbound-liquidity liquidity-ads lsp jit-channels rebalancing circular-rebalancing submarine-swaps lightning-loop lightning-pool autopilot channel-management node-operation onchain-fees watchtowers watchtower-protocol macaroons commando-runes implementations lightning-wallets'.split(
        ' '
      ),
  },
};

export const lightningOrder: string[] = Object.values(lightningGroups).flatMap((g) => g.slugs);

const raw = import.meta.glob('../pages/tech/lightning/*.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** prev/next for a /tech/lightning/<slug> path; null for other paths. */
export const lightningNeighbors = makeNeighbors('/tech/lightning', lightningOrder, titlesFrom(raw));
