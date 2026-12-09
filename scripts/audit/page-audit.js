/**
 * In-browser page audit used by design reviews.
 *
 * Paste into the console of any page on the dev server (or eval it), then:
 *   await window.__audit.run(['/tech/nostr/nip-01', ...], { width: 1366, concurrency: 4 })
 * Each URL loads in a hidden same-origin iframe and is checked in light and dark:
 *   - WCAG AA text contrast (alpha-blended; SVG fill-opacity respected;
 *     gradient backgrounds reported with worst and best case)
 *   - horizontal overflow not contained by a scroll box
 *   - interactive targets smaller than 40px (at widths < 500)
 *   - console errors and failed resource loads
 * Reveal animations are forced visible first.
 *
 * Known limit: a background painted by an absolutely positioned *sibling*
 * (not an ancestor) is invisible to the walk-up, so text on such a card can
 * be reported against the page colour. Check those by eye.
 */
(() => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgba = (s) => {
    if (!s || s === 'transparent' || s === 'none') return [0, 0, 0, 0];
    const m = s.match(/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = 'rgba(0,0,0,0)';
    cx.fillStyle = s;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const blend = (t, b) => [0, 1, 2].map((i) => t[i] * t[3] + b[i] * (1 - t[3])).concat(1);
  const lum = (c) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  };
  const ratio = (a, b) => {
    const x = lum(a);
    const y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const src = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const f = e.getAttribute && e.getAttribute('data-astro-source-file');
      if (f) return f.split('/src/')[1] + ':' + e.getAttribute('data-astro-source-loc');
    }
    return '';
  };

  /**
   * Background candidates behind an element: walk up collecting paint layers
   * (colours and gradients) until an opaque colour, then composite bottom-up.
   * A gradient yields one candidate per colour stop.
   */
  function backgrounds(w, el) {
    const stack = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (e instanceof w.SVGElement && e.tagName !== 'svg') continue;
      const cs = w.getComputedStyle(e);
      const op = parseFloat(cs.opacity);
      const b = rgba(cs.backgroundColor);
      if (cs.backgroundImage && cs.backgroundImage.includes('gradient')) {
        const stops = (cs.backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/gi) || []).map(rgba);
        if (stops.length) stack.push({ grad: stops.map((g) => [g[0], g[1], g[2], g[3] * op]) });
      }
      if (b[3] > 0) stack.push({ c: [b[0], b[1], b[2], b[3] * op] });
      if (b[3] >= 1 && op >= 1) break;
    }
    let base = rgba(w.getComputedStyle(w.document.body).backgroundColor);
    if (base[3] < 1) base = [255, 255, 255, 1];
    let cands = [base];
    for (let i = stack.length - 1; i >= 0; i--) {
      const it = stack[i];
      if (it.c) cands = cands.map((u) => blend(it.c, u));
      else cands = cands.flatMap((u) => it.grad.map((g) => blend(g, u))).slice(0, 12);
    }
    // SVG text inside a shape: that shape's fill × fill-opacity is the background
    if (el instanceof w.SVGElement) {
      const g = el.parentElement;
      const tb = el.getBBox ? el.getBBox() : null;
      const over = (c) => {
        if (!tb || !c.getBBox) return false;
        const sb = c.getBBox();
        return (
          tb.x >= sb.x - 1 &&
          tb.x + tb.width <= sb.x + sb.width + 1 &&
          tb.y >= sb.y - 1 &&
          tb.y + tb.height <= sb.y + sb.height + 1
        );
      };
      const painted = (c) => {
        const cs2 = w.getComputedStyle(c);
        return rgba(cs2.fill)[3] * parseFloat(cs2.fillOpacity) > 0;
      };
      const shape =
        g &&
        [...g.children].find(
          (c) => /rect|circle|ellipse|polygon/.test(c.tagName) && c !== el && over(c) && painted(c)
        );
      if (shape) {
        const scs = w.getComputedStyle(shape);
        const f = rgba(scs.fill);
        const fo = parseFloat(scs.fillOpacity) * parseFloat(scs.opacity);
        if (f[3] > 0) return cands.map((u) => blend([f[0], f[1], f[2], f[3] * fo], u));
      }
    }
    return cands;
  }

  function contrast(w, d) {
    const bad = [];
    const seen = new Set();
    const walker = d.createTreeWalker(d.querySelector('main') || d.body, w.NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode()); ) {
      const txt = n.textContent.trim();
      if (!txt) continue;
      const el = n.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const cs = w.getComputedStyle(el);
      if (
        cs.visibility !== 'visible' ||
        el.closest('[aria-hidden="true"],button:disabled,.sr-only')
      )
        continue;
      let op = 1;
      for (let e = el; e; e = e.parentElement) op *= parseFloat(w.getComputedStyle(e).opacity);
      const fg0 = rgba(el instanceof w.SVGElement ? cs.fill : cs.color);
      if (fg0[3] * op < 0.15) continue;
      const fg = [fg0[0], fg0[1], fg0[2], fg0[3] * op];
      const bgs = backgrounds(w, el);
      const rs = bgs.map((b) => ratio(blend(fg, b), b));
      const lo = Math.min(...rs);
      const hi = Math.max(...rs);
      const fs = parseFloat(cs.fontSize);
      const need = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700) ? 3 : 4.5;
      if (lo + 0.005 < need)
        bad.push({
          r: +lo.toFixed(2),
          best: +hi.toFixed(2),
          grad: bgs.length > 1,
          t: txt.slice(0, 30),
          fs,
          src: src(el),
          fg: fg.map((v, i) => (i < 3 ? Math.round(v) : +v.toFixed(2))).join(','),
          bg: bgs.map((b) => b.slice(0, 3).map(Math.round).join(',')).join(' / '),
        });
    }
    return bad;
  }

  function layout(w, d, width) {
    const out = { overflow: [], targets: [] };
    const iw = w.innerWidth;
    if (d.scrollingElement.scrollWidth > iw) {
      for (const el of d.body.querySelectorAll('*')) {
        const r = el.getBoundingClientRect();
        if (r.right <= iw + 1 || !r.width) continue;
        let clipped = false;
        for (let p = el.parentElement; p && p !== d.body; p = p.parentElement)
          if (w.getComputedStyle(p).overflowX !== 'visible') {
            clipped = true;
            break;
          }
        const pr = el.parentElement && el.parentElement.getBoundingClientRect();
        if (!clipped && (!pr || pr.right <= iw + 1))
          out.overflow.push(`${el.tagName.toLowerCase()} r=${Math.round(r.right)} ${src(el)}`);
        if (out.overflow.length >= 5) break;
      }
    }
    if (width < 500) {
      for (const el of d.querySelectorAll(
        'a[href],button,input:not([type=hidden]),select,textarea,[role=button]'
      )) {
        if (el.matches(':disabled,[aria-disabled="true"]') || el.closest('.sr-only')) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.width >= 40 || r.height >= 40) continue;
        const cs = w.getComputedStyle(el);
        if (cs.visibility !== 'visible') continue;
        if (el.tagName === 'A' && cs.display === 'inline') continue; // inline links in running text
        if (
          el.matches('input[type=checkbox],input[type=radio]') &&
          el.closest('label')?.getBoundingClientRect().height >= 40
        )
          continue;
        out.targets.push(
          `${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 20)}" ${src(el)}`
        );
      }
    }
    return out;
  }

  const FORCE =
    '*{animation:none!important;transition:none!important}[data-reveal]{opacity:1!important;transform:none!important}';
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function one(ifr, url, width) {
    const errs = [];
    await new Promise((res) => {
      ifr.onload = res;
      ifr.src = url;
      setTimeout(res, 20000);
    });
    const w = ifr.contentWindow;
    const d = ifr.contentDocument;
    if (!d || !d.body) return { url, width, fail: 'noload' };
    w.addEventListener(
      'error',
      (e) => errs.push(e.message || 'resource: ' + (e.target && (e.target.src || e.target.href))),
      true
    );
    const st = d.createElement('style');
    st.textContent = FORCE;
    d.head.appendChild(st);
    for (let y = 0; y < d.scrollingElement.scrollHeight; y += w.innerHeight) {
      w.scrollTo(0, y);
      await sleep(15);
    }
    w.scrollTo(0, 0);
    await sleep(200);
    const res = { url, width };
    for (const theme of ['light', 'dark']) {
      d.documentElement.setAttribute('data-theme', theme);
      await sleep(50);
      res[theme] = contrast(w, d);
    }
    res.layout = layout(w, d, width);
    res.errors = errs.filter((e) => !/unknown error occurred when fetching the script/i.test(e));
    return res;
  }

  async function run(urls, { width = 1366, concurrency = 4 } = {}) {
    const q = urls.slice();
    const results = [];
    await Promise.all(
      Array.from({ length: concurrency }, async (_, i) => {
        const ifr = document.createElement('iframe');
        ifr.style.cssText = `position:fixed;left:${i * 4}px;top:0;width:${width}px;height:${width < 500 ? 812 : 900}px;opacity:.01;pointer-events:none;border:0`;
        document.body.appendChild(ifr);
        while (q.length) {
          const u = q.shift();
          try {
            results.push(await one(ifr, u, width));
          } catch (e) {
            results.push({ url: u, width, fail: String(e) });
          }
          window.__audit.done = results.length;
        }
        ifr.remove();
      })
    );
    return results;
  }

  /** Group failures by source location so shared causes stand out. */
  function summarize(results) {
    const g = {};
    const add = (k, v) => (g[k] = g[k] || new Set()).add(v);
    for (const r of results) {
      const page = r.url.replace(/\/$/, '').split('/').slice(-2).join('/');
      if (r.fail) add('FAIL', page);
      for (const th of ['light', 'dark'])
        for (const c of r[th] || [])
          add(
            `${th} ${c.src}${c.grad ? ' [gradient]' : ''}`,
            `${page} ${c.r}${c.grad ? '–' + c.best : ''} "${c.t}"`
          );
      for (const o of (r.layout && r.layout.overflow) || []) add('overflow ' + o, page);
      for (const t of (r.layout && r.layout.targets) || [])
        add('target ' + t.split(' ').slice(-1)[0], `${page} ${t}`);
      for (const e of r.errors || []) add('error ' + e.slice(0, 80), page);
    }
    return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, [...v]]));
  }

  window.__audit = { run, summarize, done: 0 };
})();
