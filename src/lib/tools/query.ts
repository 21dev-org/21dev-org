/**
 * Deep links into the tools: /tools/<tool>/?q=… (or #q=…, which the paste
 * box uses for everything it links, so pasted data never reaches server logs
 * or analytics).
 * Every value read here is untrusted: callers put it in input values or
 * textContent only.
 */
let snap: { path: string; search: string; hash: string } | null = null;

// A client-side visit to the same tool with new data must be read afresh.
if (typeof document !== 'undefined')
  document.addEventListener('astro:after-swap', () => (snap = null));

/**
 * Read the tool's URL parameters once per page, then strip them from the
 * address bar, so nothing that reads the URL later (analytics history-change
 * page views, a copied address, a screenshot) ever sees what was pasted.
 */
function snapshot(): Pick<Location, 'search' | 'hash'> {
  if (!snap || snap.path !== location.pathname) {
    snap = { path: location.pathname, search: location.search, hash: location.hash };
    if (location.search || /(^#|&)(q|in|from|unit)=/.test(location.hash)) {
      history.replaceState(history.state, '', location.pathname);
    }
  }
  return snap;
}

export function readParam(name: string, loc?: Pick<Location, 'search' | 'hash'>) {
  loc ??= snapshot();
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
