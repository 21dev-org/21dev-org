import { describe, it, expect } from 'vitest';
import {
  isDayPrecise,
  nextAnniversaries,
  nextVisit,
  parseVisit,
  pickOnThisDay,
  type DayItem,
} from '../src/lib/revisit';
import { bitcoinMilestones } from '../src/data/bitcoin-timeline';

const items: DayItem[] = [
  { date: '2009-01-03', title: 'genesis' },
  { date: '2019-01-03', title: 'proof of keys' },
  { date: '2010-05-22', title: 'pizza' },
  { date: '2017-08-01', title: 'bch' },
  { date: '2017-08-24', title: 'segwit' },
  { date: '2008-10-31', title: 'whitepaper' },
  { date: '2016-02-29', title: 'leap' },
];
const day = (year: number, month: number, d: number) => ({ year, month, day: d });

describe('pickOnThisDay', () => {
  it('returns every event on today’s month-day, oldest first', () => {
    const r = pickOnThisDay(items, day(2027, 1, 3));
    expect(r.kind).toBe('today');
    expect(r.items.map((i) => i.title)).toEqual(['genesis', 'proof of keys']);
  });

  it('wraps from December into January', () => {
    const r = pickOnThisDay(items, day(2026, 12, 23));
    expect(r).toMatchObject({ kind: 'upcoming', md: '01-03', days: 11 });
  });

  it('honours the 30-day window boundary', () => {
    // 2017-08-01 → 2017-08-24 is 23 days; 07-02 → 08-01 is 30, 07-01 is 31.
    expect(pickOnThisDay(items, day(2027, 7, 2))).toMatchObject({ kind: 'upcoming', days: 30 });
    expect(pickOnThisDay(items, day(2027, 7, 1)).kind).toBe('none');
    expect(pickOnThisDay(items, day(2027, 7, 1), 31)).toMatchObject({ days: 31 });
  });

  it('treats Feb 29 as occurring only in leap years', () => {
    expect(pickOnThisDay(items, day(2028, 2, 29))).toMatchObject({ kind: 'today', md: '02-29' });
    // 2027 has no Feb 29: the next one after 2027-02-20 is in 2028, so March is nearer.
    const r = nextAnniversaries(items, day(2027, 2, 20), 1);
    expect(r[0].item.title).not.toBe('leap');
    expect(nextAnniversaries(items, day(2028, 2, 20), 1)[0]).toMatchObject({
      days: 9,
      year: 2028,
    });
  });

  it('returns none for an empty list', () => {
    expect(pickOnThisDay([], day(2027, 1, 1)).kind).toBe('none');
  });
});

describe('nextAnniversaries', () => {
  it('fills three slots with the following anniversaries and their year', () => {
    const r = nextAnniversaries(items, day(2026, 12, 23));
    expect(r.map((a) => [a.item.title, a.days, a.year])).toEqual([
      ['genesis', 11, 2027],
      ['proof of keys', 11, 2027],
      ['pizza', 150, 2027],
    ]);
  });

  it('counts today as day 0', () => {
    expect(nextAnniversaries(items, day(2027, 10, 31), 1)[0]).toMatchObject({
      days: 0,
      year: 2027,
    });
  });
});

describe('timeline data', () => {
  const precise = bitcoinMilestones.filter((m) => isDayPrecise(m.description));
  const dayItems = precise.map((m) => ({ date: m.date, title: m.title }));

  it('leaves out milestones whose day is a placeholder', () => {
    const excluded = bitcoinMilestones
      .filter((m) => !isDayPrecise(m.description))
      .map((m) => m.id)
      .sort();
    // Pinned: if a new entry is dated only to the month or year, add it here.
    expect(excluded).toEqual(
      [
        'bitpay-founded',
        'b-money',
        'bit-gold',
        'chaum-blind-signatures',
        'coinbase-founded',
        'cypherpunks-list',
        'digicash',
        'gavin-cia',
        'lightning-whitepaper',
        'germany-btc-sale',
        'silk-road',
      ].sort()
    );
  });

  it('has an anniversary within 30 days on every day of a leap year, at most 3 on one day', () => {
    for (let i = 0; i < 366; i++) {
      const d = new Date(2028, 0, 1 + i);
      const r = pickOnThisDay(dayItems, day(2028, d.getMonth() + 1, d.getDate()));
      expect(r.kind).not.toBe('none');
      expect(r.items.length).toBeLessThanOrEqual(3);
      // The status line and the first card come from different helpers.
      const first = nextAnniversaries(dayItems, day(2028, d.getMonth() + 1, d.getDate()), 1)[0];
      expect([first.item.date.slice(5), first.days]).toEqual([r.md, r.days]);
    }
  });
});

describe('nextVisit', () => {
  const MIN = 60_000;

  it('gives a first-time visitor no baseline', () => {
    expect(nextVisit(null, 100, 1_000)).toEqual({ base: null, top: 100, at: 1_000 });
  });

  it('keeps the baseline within one visit, so reloads keep the badges', () => {
    const first = nextVisit(null, 100, 0);
    const later = nextVisit(first, 200, 60 * MIN); // new visit, page 200 is new
    expect(later.base).toBe(100);
    const reload = nextVisit(later, 200, 70 * MIN);
    expect(reload).toEqual({ base: 100, top: 200, at: 70 * MIN });
  });

  it('rolls the baseline over after 30 idle minutes', () => {
    const s = { base: 100, top: 200, at: 0 };
    expect(nextVisit(s, 200, 30 * MIN).base).toBe(100);
    expect(nextVisit(s, 300, 30 * MIN + 1)).toEqual({ base: 200, top: 300, at: 30 * MIN + 1 });
  });
});

describe('parseVisit', () => {
  it('reads a stored state and rejects malformed values', () => {
    expect(parseVisit('{"base":1,"top":2,"at":3}')).toEqual({ base: 1, top: 2, at: 3 });
    expect(parseVisit('{"top":2,"at":3}')).toEqual({ base: null, top: 2, at: 3 });
    expect(parseVisit(null)).toBeNull();
    expect(parseVisit('not json')).toBeNull();
    expect(parseVisit('{"top":"x","at":3}')).toBeNull();
  });
});
