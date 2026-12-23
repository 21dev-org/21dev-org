/** Amount parsing shared by the paste box and the unit converter. */

export type Unit = 'btc' | 'sats' | 'mbtc' | 'bits';
export interface Amount {
  value: string; // digits with optional decimal point, commas removed
  unit: Unit | null; // null: no unit written
}

const UNIT_RE: [RegExp, Unit][] = [
  [/^(btc|₿|比特幣)$/i, 'btc'],
  [/^(sats?|satoshis?|聰)$/i, 'sats'],
  [/^(mbtc|毫比特幣)$/i, 'mbtc'],
  [/^(bits?|μbtc|µbtc|ubtc)$/i, 'bits'],
];

export function parseAmount(s: string): Amount | null {
  const m = s.trim().match(/^([0-9][0-9,_]*(?:\.[0-9]+)?|\.[0-9]+)\s*([^\s0-9.,]*)$/);
  if (!m) return null;
  const digits = m[1].replace(/[,_]/g, '');
  if (/,/.test(m[1]) && !/^[0-9]{1,3}(,[0-9]{3})*(\.[0-9]+)?$/.test(m[1])) return null;
  if (!m[2]) return { value: digits, unit: null };
  for (const [re, u] of UNIT_RE) if (re.test(m[2])) return { value: digits, unit: u };
  return null;
}
