import { describe, it, expect } from 'vitest';
import { tableBreaks } from '../integrations/trailing-slash.mjs';

describe('tableBreaks', () => {
  it('adds <wbr> after underscores in long code inside table cells', () => {
    expect(tableBreaks('<td><code>max_accepted_htlcs</code></td>')).toBe(
      '<td><code>max_<wbr>accepted_<wbr>htlcs</code></td>'
    );
  });
  it('leaves short code, code outside cells and attributes alone', () => {
    const html = '<p><code>max_accepted_htlcs</code></p><td class="a_b"><code>a_b</code></td>';
    expect(tableBreaks(html)).toBe(html);
  });
});
