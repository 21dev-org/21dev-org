import { describe, it, expect } from 'vitest';
import vectors from './fixtures/bech32-vectors.json';
import {
  addressFromScript,
  base58CheckDecode,
  base58CheckEncode,
  decodeAddress,
} from '../src/lib/tools/address';
import { hexToBytes } from '../src/lib/sha256';
import { segwitAddress } from '../src/lib/btc-keys';

type V = { bip: number; line: number; kind: string; s: string; note: string };
const vs = (vectors as { vectors: V[] }).vectors;

describe('BIP 350 valid addresses (bitcoin/bips@0eb2775)', () => {
  for (const v of vs.filter((x) => x.bip === 350 && x.kind === 'addr-valid')) {
    it(`${v.s} → ${v.note}`, () => {
      const r = decodeAddress(v.s);
      expect(r.ok).toBe(true);
      if (r.ok) expect(r.info.scriptPubKey).toBe(v.note);
    });
  }
});

describe('BIP 173 / BIP 350 invalid addresses', () => {
  for (const v of vs.filter((x) => x.kind === 'addr-invalid')) {
    it(`BIP ${v.bip} line ${v.line}: ${v.note}`, () => {
      expect(decodeAddress(v.s).ok).toBe(false);
    });
  }
  it('BIP 173 v1+ Bech32 vectors are rejected under BIP 350', () => {
    const r = decodeAddress(
      'bc1pw508d6qejxtdg4y5r3zarvary0c5xw7kw508d6qejxtdg4y5r3zarvary0c5xw7k7grplx'
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe('checksum');
  });
  it('a typo gives the Chinese checksum message', () => {
    // last data char of the BIP 173 example flipped
    const r = decodeAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain('檢查碼錯誤');
  });
  it('characters outside the bech32 charset are rejected', () => {
    const r = decodeAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3tb');
    expect(r.ok).toBe(false);
  });
});

describe('types, networks and lengths', () => {
  it('P2WPKH vs P2WSH by program length, not by string length', () => {
    const a = decodeAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');
    const b = decodeAddress('tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sl5k7');
    expect(a.ok && a.info.type).toBe('p2wpkh');
    expect(a.ok && a.info.network).toBe('mainnet');
    expect(b.ok && b.info.type).toBe('p2wsh');
    expect(b.ok && b.info.network).toBe('testnet');
    expect(b.ok && b.info.programLength).toBe(32);
  });
  it('P2TR is witness v1 with a 32-byte program (BIP 350 G-point vector)', () => {
    const r = decodeAddress('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0');
    expect(r.ok && r.info.type).toBe('p2tr');
    expect(r.ok && r.info.encoding).toBe('Bech32m');
    expect(r.ok && r.info.witnessVersion).toBe(1);
  });
  it('P2A anchor bc1pfeessrawgf = OP_1 <4e73>', () => {
    expect(segwitAddress('bc', 1, hexToBytes('4e73'))).toBe('bc1pfeessrawgf');
    const r = decodeAddress('bc1pfeessrawgf');
    expect(r.ok && r.info.type).toBe('p2a');
    expect(r.ok && r.info.scriptPubKey).toBe('51024e73');
  });
  it('future witness versions are reported as undefined', () => {
    const r = decodeAddress('BC1SW50QGDZ25J');
    expect(r.ok && r.info.type).toBe('witness-unknown');
    expect(r.ok && r.info.witnessVersion).toBe(16);
  });
  it('regtest bcrt1', () => {
    const a = segwitAddress('bcrt', 0, hexToBytes('751e76e8199196d454941c45d1b3a323f1433bd6'));
    const r = decodeAddress(a);
    expect(r.ok && r.info.network).toBe('regtest');
    expect(r.ok && r.info.type).toBe('p2wpkh');
  });
});

describe('Base58Check', () => {
  it('genesis coinbase address (P2PKH, mainnet)', () => {
    const r = decodeAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
    expect(r.ok && r.info.type).toBe('p2pkh');
    expect(r.ok && r.info.program).toBe('62e907b15cbf27d5425399ebf6f0fb50ebb88f18');
    expect(r.ok && r.info.scriptPubKey).toBe('76a91462e907b15cbf27d5425399ebf6f0fb50ebb88f1888ac');
  });
  it('P2SH mainnet (3P14159f73E4gFr7JterCCQh9QjiTjiZrG)', () => {
    const r = decodeAddress('3P14159f73E4gFr7JterCCQh9QjiTjiZrG');
    expect(r.ok && r.info.type).toBe('p2sh');
    expect(r.ok && r.info.network).toBe('mainnet');
  });
  it('testnet prefixes m / n / 2', () => {
    const h = '62e907b15cbf27d5425399ebf6f0fb50ebb88f18';
    const m = base58CheckEncode(hexToBytes('6f' + h));
    const p2sh = base58CheckEncode(hexToBytes('c4' + h));
    expect(/^[mn]/.test(m)).toBe(true);
    expect(p2sh.startsWith('2')).toBe(true);
    const a = decodeAddress(m);
    const b = decodeAddress(p2sh);
    expect(a.ok && a.info.network).toBe('testnet');
    expect(b.ok && b.info.type).toBe('p2sh');
  });
  it('one changed character fails the checksum', () => {
    const r = decodeAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb');
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.kind).toBe('checksum');
      expect(r.error).toContain('檢查碼錯誤');
    }
  });
  it('0, O, I, l are not Base58', () => {
    const r = decodeAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7Div0Na');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain('不是 Base58 字元');
  });
  it('WIF private keys are refused, not parsed as addresses', () => {
    // Bitcoin wiki WIF example
    const r = decodeAddress('5HueCGU8rMjxEXxiPuD5BDku4MkFqeZyd4dZ1jvhTVqvbTLvyTJ');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe('private-key');
  });
  it('round trip', () => {
    const r = base58CheckDecode(base58CheckEncode(hexToBytes('00' + '11'.repeat(20))));
    expect(r.ok && r.version).toBe(0);
  });
});

describe('addressFromScript', () => {
  it('maps the four common templates', () => {
    expect(addressFromScript('76a91462e907b15cbf27d5425399ebf6f0fb50ebb88f1888ac')).toBe(
      '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'
    );
    expect(addressFromScript('0014751e76e8199196d454941c45d1b3a323f1433bd6')).toBe(
      'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4'
    );
    expect(
      addressFromScript('512079be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798')
    ).toBe('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0');
    expect(addressFromScript('51024e73')).toBe('bc1pfeessrawgf');
    expect(addressFromScript('6a0401020304')).toBeNull();
  });
});

describe('BIP-360 (P2MR) addresses', () => {
  it('flags a witness v2 32-byte program and links the BIP-360 page', () => {
    // Example address from bip-0360.mediawiki
    const r = decodeAddress('bc1zzmv50jjgxxhww6ve4g5zpewrkjqhr06fyujpm20tuezdlxmfphcqfc80ve');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.info.witnessVersion).toBe(2);
    expect(r.info.programLength).toBe(32);
    expect(r.info.doc.href).toBe('/bips/bip-0360/');
    expect(r.info.notes.some((n) => n.includes('BIP-360'))).toBe(true);
  });
});
