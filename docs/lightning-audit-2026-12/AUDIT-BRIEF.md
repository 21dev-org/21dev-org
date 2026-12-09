# Lightning spec audit brief (read-only)

Site: /Users/doge/github/21dev-org (Astro, zh-TW). Lightning section = src/pages/tech/lightning/_.astro (107 pages) plus the figure components src/components/doc/Ln_.astro they import. DO NOT edit any repo file. Don't start a dev server.

Pinned sources (local clones):

- BOLTs: bolts@1914628/ @ 191462825ae341f0a27098765c075f01ca9bc6c2 (2026-10-19). Includes bolt-simple-taproot.md. What is merged = what is in this tree; anything else (e.g. splicing details not in 02-peer-protocol.md, PTLCs, eltoo/LN-Symmetry, watchtower "BOLT 13") is a proposal and the page must say so.
- bLIPs: blips@ca04f37/ @ ca04f374 (2026-07-17).
- LUDs (LNURL): luds@913c49e/ @ 913c49e5 (2026-08-06).
- BIPs for on-chain details: https://raw.githubusercontent.com/bitcoin/bips/master/bip-XXXX.mediawiki
  Message type numbers, feature bits, BOLT 4 failure codes, BOLT 11 tagged fields and BOLT 12 TLV types were already checked mechanically and match — don't redo them.

METHOD
For each page in your list, read the full prose and the figures' data (the Ln\* components it imports), and check every concrete claim that falls under your sources: message fields and their order/meaning, MUST/SHOULD rules, numbers (sizes, weights, limits, timeouts, CLTV values, dust limits, fee formulas), state machines, which version of a feature is merged vs proposed. Give one verdict per claim you check: correct / wrong / outdated / overstated (e.g. MAY written as MUST) / unsourced (no line supports it). Only report wrong, outdated, overstated and material unsourced claims; count the correct ones.

For every non-correct claim give: page file:line, quoted page text, the spec file:line and quoted spec text, and a minimal zh-TW fix (lean text). Step-diagram colours (kind/legend) are being fixed by another agent — ignore them, but DO report wrong step order, wrong actor or wrong message name.

OUTPUT
Write the ledger to docs/lightning-audit-2026-12/<LETTER>.md (table: page:line | page text | verdict | spec file:line | spec text | fix). RETURN: counts (claims checked, correct, each problem verdict) and the problem rows only, one line each with the fix. Under 800 words.
