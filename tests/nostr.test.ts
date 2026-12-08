import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  serializeEvent,
  eventId,
  kindClass,
  schnorrSign,
  schnorrVerify,
  getPublicKey,
  signEvent,
  verifyEvent,
  nip19Decode,
  nip19Encode,
  DEMO_SECRET,
} from '../src/lib/nostr';
import { hexToBytes } from '../src/lib/sha256';

describe('BIP-340 vectors', () => {
  const rows = readFileSync('tests/fixtures/bip340-vectors.csv', 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((l) => l.split(','));
  for (const [idx, sec, pub, aux, msg, sig, ok] of rows) {
    if (sec) {
      it(`#${idx} sign`, () => {
        expect(getPublicKey(sec).toUpperCase()).toBe(pub);
        expect(schnorrSign(hexToBytes(msg), sec, hexToBytes(aux)).toUpperCase()).toBe(sig);
      });
    }
    // only vectors with 32-byte messages (our verify takes the message as given)
    it(`#${idx} verify = ${ok}`, () => {
      expect(schnorrVerify(hexToBytes(msg), pub.toLowerCase(), sig.toLowerCase())).toBe(
        ok === 'TRUE'
      );
    });
  }
});

describe('NIP-01', () => {
  it('serializes as [0,pubkey,created_at,kind,tags,content]', () => {
    const s = serializeEvent({
      pubkey: 'ab',
      created_at: 1,
      kind: 1,
      tags: [['t', 'x']],
      content: 'a\n"b"',
    });
    expect(s).toBe('[0,"ab",1,1,[["t","x"]],"a\\n\\"b\\""]');
  });
  it('escapes only the seven NIP-01 characters; other control chars stay verbatim', () => {
    const s = serializeEvent({
      pubkey: 'ab',
      created_at: 1,
      kind: 1,
      tags: [['t', 'a\u0001b']],
      content: 'x\u0001\u001fy\t\b\f\r\n\\"é',
    });
    expect(s).toBe('[0,"ab",1,1,[["t","a\u0001b"]],"x\u0001\u001fy\\t\\b\\f\\r\\n\\\\\\"é"]');
  });
  it('signs and verifies an event; tampering breaks the id', () => {
    const ev = signEvent(
      { pubkey: '', created_at: 1700000000, kind: 1, tags: [], content: 'hello nostr' },
      DEMO_SECRET
    );
    expect(ev.id).toBe(eventId(ev));
    expect(verifyEvent(ev)).toEqual({ idOk: true, sigOk: true });
    expect(verifyEvent({ ...ev, content: 'hello nostr!' })).toEqual({ idOk: false, sigOk: false });
  });
  it('classifies kind ranges', () => {
    expect(
      [0, 1, 2, 3, 4, 44, 45, 1000, 9999, 10000, 19999, 20000, 29999, 30000, 39999, 40000].map(
        kindClass
      )
    ).toEqual([
      'replaceable',
      'regular',
      'regular',
      'replaceable',
      'regular',
      'regular',
      'unspecified',
      'regular',
      'regular',
      'replaceable',
      'replaceable',
      'ephemeral',
      'ephemeral',
      'addressable',
      'addressable',
      'unspecified',
    ]);
  });
});

describe('NIP-19 vectors', () => {
  it('npub / nsec round-trip', () => {
    const npub = 'npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg';
    const nsec = 'nsec1vl029mgpspedva04g90vltkh6fvh240zqtv9k0t9af8935ke9laqsnlfe5';
    expect(nip19Decode(npub)).toEqual({
      type: 'npub',
      hex: '7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e',
    });
    expect(nip19Decode(nsec)).toEqual({
      type: 'nsec',
      hex: '67dea2ed018072d675f5415ecfaed7d2597555e202d85b3d65ea4e58d2d92ffa',
    });
    expect(nip19Encode(nip19Decode(npub))).toBe(npub);
    expect(nip19Encode(nip19Decode(nsec))).toBe(nsec);
    expect(
      nip19Encode({
        type: 'npub',
        hex: '3bf0c63fcb93463407af97a5e5ee64fa883d107ef9e558472c4eb9aaaefa459d',
      })
    ).toBe('npub180cvv07tjdrrgpa0j7j7tmnyl2yr6yr7l8j4s3evf6u64th6gkwsyjh6w6');
  });
  it('nprofile TLV', () => {
    const s =
      'nprofile1qqsrhuxx8l9ex335q7he0f09aej04zpazpl0ne2cgukyawd24mayt8gpp4mhxue69uhhytnc9e3k7mgpz4mhxue69uhkg6nzv9ejuumpv34kytnrdaksjlyr9p';
    expect(nip19Decode(s)).toEqual({
      type: 'nprofile',
      pubkey: '3bf0c63fcb93463407af97a5e5ee64fa883d107ef9e558472c4eb9aaaefa459d',
      relays: ['wss://r.x.com', 'wss://djbas.sadkb.com'],
    });
    expect(nip19Encode(nip19Decode(s))).toBe(s);
  });
  it('rejects bad input', () => {
    expect(() =>
      nip19Decode('npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptq')
    ).toThrow();
    expect(() =>
      nip19Decode('Npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg')
    ).toThrow();
    expect(() => nip19Decode('hello')).toThrow();
    expect(() => nip19Decode('lnbc1dpjkcmr0w0789w')).toThrow(/不支援的前綴/);
  });
  it('naddr / nevent round-trip', () => {
    const pk = getPublicKey(DEMO_SECRET);
    const a = {
      type: 'naddr' as const,
      identifier: 'my-article',
      pubkey: pk,
      kind: 30023,
      relays: ['wss://relay.example'],
    };
    expect(nip19Decode(nip19Encode(a))).toEqual(a);
    const e = { type: 'nevent' as const, id: 'ab'.repeat(32), relays: [], author: pk, kind: 1 };
    expect(nip19Decode(nip19Encode(e))).toEqual(e);
  });
  it('encode rejects malformed input', () => {
    expect(() => nip19Encode({ type: 'npub', hex: 'AB'.repeat(32) })).toThrow();
    expect(() => nip19Encode({ type: 'npub', hex: 'ab' })).toThrow();
    expect(() =>
      nip19Encode({
        type: 'nprofile',
        pubkey: 'ab'.repeat(32),
        relays: ['wss://' + 'x'.repeat(300)],
      })
    ).toThrow();
    expect(() =>
      nip19Encode({ type: 'naddr', identifier: 'a', pubkey: 'ab'.repeat(32), kind: -1, relays: [] })
    ).toThrow();
  });
});
