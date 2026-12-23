import { describe, it, expect } from 'vitest';
import { checkInvoiceSignature, wordsToPaddedBytes } from '../src/lib/tools/invoice-sig';

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const PAYEE = '03e7156ae33b0a208d0744199163177e909e80176e55d97a2f221ede0f934dd9ad';

function split(inv: string) {
  const sep = inv.lastIndexOf('1');
  const hrp = inv.slice(0, sep);
  const words = [...inv.slice(sep + 1)].map((c) => CHARSET.indexOf(c)).slice(0, -6);
  const sigStart = words.length - 104;
  const sigBytes = wordsToPaddedBytes(words.slice(sigStart)).slice(0, 65);
  return { hrp, data: words.slice(0, sigStart), sig: sigBytes };
}

// Test vectors from BOLT 11 (11-payment-encoding.md, "Examples"); payee is the same node.
const VECTORS = [
  'lnbc1pvjluezsp5zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygspp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdpl2pkx2ctnv5sxxmmwwd5kgetjypeh2ursdae8g6twvus8g6rfwvs8qun0dfjkxaq9qrsgq357wnc5r2ueh7ck6q93dj32dlqnls087fxdwk8qakdyafkq3yap9us6v52vjjsrvywa6rt52cm9r9zqt8r2t7mlcwspyetp5h2tztugp9lfyql',
  'lnbc2500u1pvjluezsp5zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygspp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdq5xysxxatsyp3k7enxv4jsxqzpu9qrsgquk0rl77nj30yxdy8j9vdx85fkpmdla2087ne0xh8nhedh8w27kyke0lp53ut353s06fv3qfegext0eh0ymjpf39tuven09sam30g4vgpfna3rh',
  'lnbc20m1pvjluezsp5zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygspp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqhp58yjmdan79s6qqdhdzgynm4zwqd5d7xmw5fk98klysy043l2ahrqs9qrsgq7ea976txfraylvgzuxs8kgcw23ezlrszfnh8r6qtfpr6cxga50aj6txm9rxrydzd06dfeawfk6swupvz4erwnyutnjq7x39ymw6j38gp7ynn44',
];

describe('BOLT 11 signature recovery', () => {
  for (const inv of VECTORS) {
    it(`recovers the spec payee from ${inv.slice(0, 12)}…`, () => {
      const { hrp, data, sig } = split(inv);
      const r = checkInvoiceSignature(hrp, data, sig, PAYEE);
      expect(r).toEqual({ ok: true, pubkey: PAYEE, matchesN: true });
    });
  }
  it('a changed amount recovers a different key', () => {
    const { data, sig } = split(VECTORS[1]);
    const r = checkInvoiceSignature('lnbc2600u', data, sig, PAYEE);
    expect(r.ok && r.matchesN).toBe(false);
  });
});
