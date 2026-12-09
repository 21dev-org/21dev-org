# Lightning fix brief

Fix the problems found by the spec audits on YOUR pages only (list in your prompt) in /Users/doge/github/21dev-org (branch redesign-2026). Don't commit.

Sources of the findings (each row has page:line, quoted page text, spec file:line, quoted spec text, and a proposed fix):
docs/lightning-audit-2026-12/A.md, B.md, C.md, D.md, E.md (and E-src/ for fetched pages)
Pinned specs: bolts@1914628 (BOLTs @1914628), blips (@ca04f37), luds (@913c49e).
Colour rules: /Users/doge/github/21dev-org/docs/SEQFLOW-COLOUR-RULES.md (already applied; keep it true if you change a step).

Rules:

- Re-read the spec line yourself before applying each fix; if a ledger row turns out wrong, skip it and say so. Several pages appear in more than one ledger — grep all five for your page names.
- Taproot channels wording (decided): 「已以擴充規格文件（bolt-simple-taproot.md，尚未編號）併入 BOLT repo；功能位元 80/81（BOLT 9 尚未列出；舊實驗版用 180/181）；目前只能開未公告通道」. Implementation support only with a dated source (e.g. LND v0.21 release notes per E.md).
- zero_fee_commitments (feature bit 40) is merged: where a page lists channel types, limits (483 HTLCs → 114 for this type), or says "all basic types include static_remotekey", fix it.
- MUST/SHOULD/MAY must match the spec wording exactly.
- Keep text lean: change the sentence, add a clause or a table row; no new sections.
- Step-order/actor problems listed below for your pages: fix the SeqFlow messages so the flow is possible as drawn (add the missing message, fix direction), and keep colours/legends consistent with the rules.
- Captions that mention colours or dashed lines that no longer exist: update them.
- Edit only your pages and the Ln\* components used ONLY by your pages (grep before editing a component). Don't edit shared components (SeqFlow, ByteLayout, RouteMath, etc.), styles, lib, data.
- Named software/products: only with a dated source; otherwise qualitative.

Checks: shared dev server http://localhost:4321 (don't start your own; the built-in browser may hit a service-worker offline page on localhost — use http://127.0.0.1:4321 if so). Load helpers: (0,eval)(await fetch('/**audit.js').then(r=>r.text())); window.**audit.summarize(await window.**audit.run([...],{width:1366})) and {width:375}; (0,eval)(await fetch('/**seqflow.js').then(r=>r.text())); await window.\_\_seqflowCheck([...]). Then npx prettier --write on your files, npm run lint (0 errors), npx astro check (0 errors).

Report (under 600 words): per page what you changed (ledger row → fix), rows you skipped and why, check results.
