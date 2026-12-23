import { describe, it, expect } from 'vitest';
import { specLinks } from '../src/lib/spec-links';

describe('specLinks', () => {
  it('maps BIP, BOLT, NIP and LUD tags to their upstream files', () => {
    expect(specLinks(['BIP 141', 'BIP-3', 'BOLT 11', 'NIP-5A', 'LUD-06'])).toEqual([
      { label: 'BIP 141', url: 'https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki' },
      { label: 'BIP 3', url: 'https://github.com/bitcoin/bips/blob/master/bip-0003.md' },
      {
        label: 'BOLT 11',
        url: 'https://github.com/lightning/bolts/blob/master/11-payment-encoding.md',
      },
      { label: 'NIP-5A', url: 'https://github.com/nostr-protocol/nips/blob/master/5A.md' },
      { label: 'LUD-06', url: 'https://github.com/lnurl/luds/blob/luds/06.md' },
    ]);
  });
  it('gives no link for tags without an upstream file and dedupes', () => {
    expect(specLinks(['BIP 9999', 'BOLT 6', 'NIP-41', 'BOLT', '安全'])).toEqual([]);
    expect(specLinks(['BIP 32', 'BIP-32'])).toHaveLength(1);
  });
});
