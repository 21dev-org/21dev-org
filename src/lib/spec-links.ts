/**
 * Primary-spec links derived from a page's tags (BIP n, BOLT n, NIP-xx, LUD-xx).
 * File lists snapshot bitcoin/bips and nostr-protocol/nips on 2026-12-23;
 * a tag with no matching file yields no link rather than a guessed URL.
 */
const BIP_MEDIAWIKI = new Set([
  1, 2, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 30, 31, 32, 33, 34, 35, 36,
  37, 38, 39, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 53, 60, 61, 62, 64, 65, 66, 67, 68, 69, 70,
  71, 72, 73, 74, 75, 78, 79, 80, 81, 83, 84, 85, 86, 87, 88, 89, 90, 91, 93, 94, 98, 99, 100, 101,
  102, 103, 104, 105, 106, 107, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121,
  122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 140, 141, 142,
  143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 154, 155, 156, 157, 158, 159, 171, 172, 173,
  174, 175, 176, 177, 178, 179, 180, 197, 199, 300, 301, 310, 320, 321, 322, 323, 324, 325, 326,
  327, 328, 329, 330, 331, 337, 338, 339, 340, 341, 342, 343, 345, 347, 350, 351, 352, 353, 360,
  361, 370, 371, 372, 373, 374, 375, 376, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390,
  391, 392, 393, 394, 431, 433, 440, 441, 443, 450, 458, 459, 460,
]);
const BIP_MD = new Set([
  3, 54, 77, 95, 138, 139, 332, 333, 346, 348, 349, 379, 434, 442, 445, 446, 448, 449, 451, 461,
]);
const NIP_FILES = new Set<string>([
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '33',
  '34',
  '35',
  '36',
  '37',
  '38',
  '39',
  '40',
  '42',
  '43',
  '44',
  '45',
  '46',
  '47',
  '48',
  '49',
  '50',
  '51',
  '52',
  '53',
  '54',
  '55',
  '56',
  '57',
  '58',
  '59',
  '5A',
  '60',
  '61',
  '62',
  '64',
  '65',
  '66',
  '67',
  '68',
  '69',
  '70',
  '71',
  '72',
  '73',
  '75',
  '77',
  '78',
  '7D',
  '82',
  '84',
  '85',
  '86',
  '87',
  '88',
  '89',
  '90',
  '92',
  '94',
  '96',
  '98',
  '99',
  'A0',
  'A3',
  'A4',
  'B0',
  'B7',
  'BE',
  'C0',
  'C7',
  'CC',
  'CD',
  'EE',
]);
const BOLT_FILES: Record<number, string> = {
  1: '01-messaging.md',
  2: '02-peer-protocol.md',
  3: '03-transactions.md',
  4: '04-onion-routing.md',
  5: '05-onchain.md',
  7: '07-routing-gossip.md',
  8: '08-transport.md',
  9: '09-features.md',
  10: '10-dns-bootstrap.md',
  11: '11-payment-encoding.md',
  12: '12-offer-encoding.md',
};

export interface SpecLink {
  label: string;
  url: string;
}

export function specLinks(tags: string[]): SpecLink[] {
  const out: SpecLink[] = [];
  const seen = new Set<string>();
  const add = (label: string, url: string) => {
    if (seen.has(url)) return;
    seen.add(url);
    out.push({ label, url });
  };
  for (const tag of tags) {
    let m = tag.match(/^BIP[\s-]*(\d+)$/i);
    if (m) {
      const n = Number(m[1]);
      const ext = BIP_MEDIAWIKI.has(n) ? 'mediawiki' : BIP_MD.has(n) ? 'md' : null;
      if (ext)
        add(
          `BIP ${n}`,
          `https://github.com/bitcoin/bips/blob/master/bip-${String(n).padStart(4, '0')}.${ext}`
        );
      continue;
    }
    m = tag.match(/^BOLT[\s-]*(\d+)$/i);
    if (m) {
      const f = BOLT_FILES[Number(m[1])];
      if (f) add(`BOLT ${Number(m[1])}`, `https://github.com/lightning/bolts/blob/master/${f}`);
      continue;
    }
    m = tag.match(/^NIP[\s-]*([0-9A-F]{2})$/i);
    if (m) {
      const id = m[1].toUpperCase();
      if (NIP_FILES.has(id))
        add(`NIP-${id}`, `https://github.com/nostr-protocol/nips/blob/master/${id}.md`);
      continue;
    }
    m = tag.match(/^LUD[\s-]*(\d{2})$/i);
    if (m) add(`LUD-${m[1]}`, `https://github.com/lnurl/luds/blob/luds/${m[1]}.md`);
  }
  return out;
}
