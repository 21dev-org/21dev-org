import { describe, expect, it } from 'vitest';
import { identifierPath, pinIdentifier } from '../src/lib/search-id';

describe('identifierPath', () => {
  it.each([
    ['bip341', '/bips/bip-0341/'],
    ['BIP-341', '/bips/bip-0341/'],
    ['BIP 0352', '/bips/bip-0352/'],
    ['nip57', '/tech/nostr/nip-57/'],
    ['NIP-1', '/tech/nostr/nip-01/'],
  ])('%s', (q, path) => expect(identifierPath(q)).toBe(path));
  it.each(['taproot', 'bip', 'bip341 taproot', '../bip1', 'bip12345'])('%s is not one', (q) =>
    expect(identifierPath(q)).toBeNull()
  );
});

it('pins the named page once', () => {
  const r = [{ url: '/a/' }, { url: '/bips/bip-0341/' }, { url: '/bips/bip-0341/' }];
  expect(pinIdentifier('bip 341', r).map((x) => x.url)).toEqual(['/bips/bip-0341/', '/a/']);
  expect(pinIdentifier('taproot', r)).toBe(r);
});
