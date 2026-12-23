/**
 * Deep links into the tools: /tools/<tool>/?q=… (or #q=…, which the paste
 * box uses for everything it links, so pasted data never reaches server logs
 * or analytics).
 * Every value read here is untrusted: callers put it in input values or
 * textContent only.
 */
export function readParam(name: string, loc: Pick<Location, 'search' | 'hash'> = location) {
  const fromSearch = new URLSearchParams(loc.search).get(name);
  if (fromSearch !== null) return fromSearch;
  return new URLSearchParams(loc.hash.replace(/^#/, '')).get(name);
}

/** Put ?q= into `el`, then fire the event the tool already listens to. */
export function prefill(
  el: HTMLInputElement | HTMLTextAreaElement | null,
  run: 'input' | (() => void) = 'input'
): string | null {
  const q = readParam('q');
  if (!el || q === null || !q.trim()) return null;
  el.value = q.trim();
  if (run === 'input') el.dispatchEvent(new Event('input', { bubbles: true }));
  else run();
  return el.value;
}

/** Build a share link for the current tool with ?q=. */
export function shareUrl(q: string, extra: Record<string, string> = {}) {
  const u = new URL(location.pathname, location.origin);
  u.search = new URLSearchParams({ q, ...extra }).toString();
  return u.toString();
}
