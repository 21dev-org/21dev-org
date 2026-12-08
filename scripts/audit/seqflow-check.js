/**
 * In-browser check for every SeqFlow step diagram on a list of pages.
 * Paste into the console of any dev-server page (or eval it), then:
 *   await window.__seqflowCheck(['/tech/nostr/nip-46', ...])
 * For each figure (at the desktop SVG layout): every label stays inside the
 * viewBox, self-action labels stay inside their box, boxes and arrow labels
 * clear the step-number gutter, and Next steps through to the last step.
 */
(() => {
  async function checkPage(url) {
    const f = document.createElement('iframe');
    f.style.cssText =
      'position:fixed;left:0;top:0;width:1366px;height:900px;opacity:.01;border:0;pointer-events:none';
    document.body.appendChild(f);
    await new Promise((r) => {
      f.onload = r;
      f.src = url;
      setTimeout(r, 15000);
    });
    await new Promise((r) => setTimeout(r, 400));
    const d = f.contentDocument;
    const issues = [];
    let figs = 0;
    d.querySelectorAll('[data-seqflow]').forEach((sf, fi) => {
      figs++;
      const svg = sf.querySelector('svg');
      if (!svg) return;
      const W = svg.viewBox.baseVal.width;
      for (const g of svg.querySelectorAll('.sf-msg')) {
        const step = `fig${fi + 1} step${+g.dataset.i + 1}`;
        const ts = [...g.querySelectorAll('text')];
        for (const t of ts) {
          const b = t.getBBox();
          if (b.x < -1 || b.x + b.width > W + 1)
            issues.push(`${step} outside viewBox "${t.textContent.slice(0, 16)}"`);
        }
        const rect = g.querySelector('rect');
        const lab = ts[0].getBBox();
        const num = ts[ts.length - 1].getBBox();
        if (rect) {
          const rb = rect.getBBox();
          if (lab.x < rb.x - 1 || lab.x + lab.width > rb.x + rb.width + 1)
            issues.push(`${step} label spills box "${ts[0].textContent.slice(0, 16)}"`);
          if (num.x + num.width > rb.x - 1) issues.push(`${step} box hits step number`);
        } else if (lab.x < num.x + num.width + 2) {
          issues.push(`${step} arrow label hits step number "${ts[0].textContent.slice(0, 16)}"`);
        }
      }
      const next = sf.querySelector('[data-sf="next"]');
      const pos = sf.querySelector('[data-sf-pos]');
      const n = +sf.dataset.count;
      for (let i = 1; i < n; i++) next.click();
      if (+pos.textContent !== n)
        issues.push(`fig${fi + 1} stepping ended at ${pos.textContent}/${n}`);
    });
    f.remove();
    return { url, figs, issues };
  }

  window.__seqflowCheck = async (urls) => {
    const out = [];
    for (const u of urls) {
      try {
        out.push(await checkPage(u));
      } catch (e) {
        out.push({ url: u, figs: -1, issues: ['ERR ' + e] });
      }
    }
    return out.filter((r) => r.figs !== 0);
  };
})();
