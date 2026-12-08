# Nostr holdout: first-look review (12 pages)

Date: 2026-12-08. Independent review with no default score. Source of truth: nips@7b2b4633 (local copy) and docs/nostr-nip-status.md.

## Method and measurements

### Automated audits

- `__audit.run` was run on all 12 URLs at 1366 (light and dark) and at 375. Every page had 0 contrast failures, 0 overflow, 0 targets under 40px and 0 errors.
- `__seqflowCheck` was run on the 7 pages that have SeqFlow figures (11, 46 ×3, 47, 57, 72, 90, relay-setup). It found 0 issues.
- Console errors: 0.
- HTTP: every page returns 200 and none contains "Internal server error". All 38 unique internal /tech/nostr links on the 12 pages return 200.

### Layout at 1366, measured on all 12 pages

- **Alignment:** the logo's left edge, the h1's left edge and the prose left edge are all at x = 70px.
- **Line length:** the longest prose paragraph is 39.2em (≤ 40 CJK characters).
- **Headings:** each page has 4–6 `<h2>` and a TLDR with 3 points.

### Interaction states

- **Keyboard focus:** pressing Tab onto a `.v-btn` gives `:focus-visible` with a 2px solid accent outline at 3px offset.
- **Remount after client-side navigation:** I navigated nip-53 → nip-71 → nip-53 by clicking links, with `window.__marker` kept across the navigation. On nip-71 the anatomy edit and re-sign worked. Back on nip-53 the proof checker was live again (verdict 不成立 → 還原 → 成立).
- **Pressed state:** `aria-pressed` toggles on every preset and status button.
- **Motion:** the 8 Ns figures have no animation, so reduced motion is not at issue there.

### Network

- **Does any page request something outside localhost? Yes, all 12 do.** The extra host is `www.googletagmanager.com`, loaded from `src/layouts/BaseLayout.astro:142`. This is site-wide analytics, not something these pages or their figures add, so I class it as a nit. The caller may overrule that.
- A grep of the 8 Ns figures plus NsEventAnatomy and SeqFlow for `WebSocket`, `fetch(`, `<img`, `new Image` and `src=` found 0 hits.

### Brief rules

- No raw colour classes and no prevPage/nextPage.
- No TLDR `tone`.
- Unrecommended status comes first on NIP-72 (TLDR ①) and NIP-90 (TLDR ① and a Callout). keys flags NIP-06 as unrecommended.
- The anatomy figures on nip-58 and nip-90 default to empty `content`, which matches 90.md:44.

### Independent cryptography

I used my own Python BIP-340, SHA-256 and bech32 code and did not import the site's lib.

- **NsEventAnatomy:** 11 default events (36, 47, 53 ×2, 57, 58, 71 ×2, 72 ×2, 90). All ids and signatures are valid, and the pubkeys are the two BIP-340 vector keys.
- **Re-signed events:** the re-signed 34550 events (edited content and empty content) verify.
- **NIP-72:** the embedded kind 1111 post verifies, and its id equals the `e` tag.
- **NIP-53:** both `p` proofs and the Fig. 2 proof verify against SHA-256 of `30311:<pk>:coast-live`.
- **NIP-57:** all 5 receipts verify.
  - The signer is nostrPubkey dd308a… except in the "signer" case.
  - The inner request and the description hash match except in the "desc" case.
  - The lnurl values decode to the example.com and example.org URLs.
- **keys page:**
  - Events I had the page sign (empty content, 280 emoji, and `hello 你好 "q"\n` with key B) all verify.
  - Verifying key B's signature with key A fails, as the page says it should.
  - The nsec and npub strings decode to the hex the page shows.
- **NWC:** the client pubkey for the NIP-47 example secret is 3ba6db…, matching the page.

### Fuzzing

- **Inputs fuzzed:** NWC URI, zap-split amount and weights, proof a-tag, live-stale minutes, the keys textarea, RelayInfo pubkey plus its 3 number fields, and the BadgePairs toggles and reorder.
- **Values tried:** empty, letters, -1, 1e400, 2.5, 20 digits, 0x10, spaces only, 0, `constructor`, uppercase hex, an nsec where hex was expected, an npub, a real-looking NWC URI and a lud16 `<img onerror>` payload.
- **Result:** every bad value got a clear error and `aria-invalid`, and the XSS payload was escaped. The exceptions are listed under Findings and Nits.

### relay-setup software (web fetch, 2026-12-08)

All three descriptions on the page hold.

- **strfry:** C++, "All data is stored locally on the filesystem in LMDB".
- **nostr-rs-relay:** Rust, SQLite, "experimental support for Postgresql", and the GitHub repo is a mirror of the SourceHut repo.
- **khatru:** a Go framework, "archived by the owner on Jan 24, 2026", in "maintenance mode", pointing to `fiatjaf.com/nostr/khatru@master`.

## Scores (H, A, C, Ct, V, I, M, F → mean)

| Page        | H   | A   | C   | Ct  | V   | I   | M   | F   | Mean |
| ----------- | --- | --- | --- | --- | --- | --- | --- | --- | ---- |
| keys        | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.6 | 9.51 |
| nip-11      | 9.5 | 9.5 | 9.5 | 9.5 | 9.2 | 9.4 | 9.5 | 9.4 | 9.44 |
| nip-36      | 9.5 | 9.5 | 9.5 | 9.5 | 9.3 | 9.5 | 9.5 | 9.6 | 9.49 |
| nip-46      | 9.4 | 9.5 | 9.5 | 9.5 | 9.6 | 9.4 | 9.0 | 9.6 | 9.44 |
| nip-47      | 9.4 | 9.5 | 9.5 | 9.5 | 9.5 | 9.4 | 9.0 | 9.5 | 9.41 |
| nip-53      | 9.5 | 9.5 | 9.5 | 9.5 | 9.6 | 9.0 | 9.5 | 9.6 | 9.46 |
| nip-57      | 9.5 | 9.5 | 9.5 | 9.5 | 9.6 | 9.4 | 9.5 | 9.6 | 9.51 |
| nip-58      | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.6 | 9.51 |
| nip-71      | 9.5 | 9.5 | 9.5 | 9.5 | 9.3 | 9.5 | 9.5 | 9.6 | 9.49 |
| nip-72      | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.6 | 9.51 |
| nip-90      | 9.5 | 9.5 | 9.5 | 9.5 | 9.4 | 9.5 | 9.5 | 9.5 | 9.49 |
| relay-setup | 9.5 | 9.5 | 9.5 | 9.5 | 9.4 | 9.4 | 9.5 | 9.1 | 9.43 |

Overall ≈ 9.47.

### Evidence for each score

**Scores shared by all 12 pages**

- **H:** longest prose paragraph 39.2em, TLDR has 3 points, 4–6 h2. nip-46 and nip-47 get 9.4 for dense 4-column code tables.
- **A:** logo, h1 and prose all start at x = 70px.
- **C:** 0 raw colour classes in the pages and the 8 figures.
- **Ct:** the audit reports 0 failures in light, dark and at 375.
- **M:** the audit at 375 is clean on every page. nip-46 and nip-47 get 9.0 because of minor #2.

**V (visualisation)**

- keys: interactive key-pair sign and verify figure.
- nip-11: one SeqFlow plus a static JSON block, and no limits checker.
- nip-36 and nip-71: event anatomy figures only.
- nip-46: 3 SeqFlows.
- nip-47: URI parser, a SeqFlow and an event anatomy.
- nip-53: 2 anatomies, the proof checker and the staleness checker.
- nip-57: the 5-scenario receipt verifier and the split calculator.
- nip-58: the badge pairing checker.
- nip-72: 2 anatomies and a SeqFlow.
- nip-90: an anatomy and a SeqFlow.
- relay-setup: the NIP-11 document builder and a SeqFlow.

**I (interaction)**

- Focus, pressed state and remount behaviour were checked as described in Method.
- nip-36, 71, 72 and 90: the anatomy goes edit → ✗ → re-sign → ✓.
- nip-11 has only SeqFlow stepping, so it gets 9.4.
- Other deductions come from the findings and nits below.

**F (facts): spec lines each page was checked against**

- **keys:** 01:13; 19:9, 15, 25; 07:9–23; 46:13, 30; 55:11; 49:15, 29, 124; 06:13; status:8.
- **nip-11:** 11:11, 29, 36–85, 117–161, 169–173; 42:65.
- **nip-36:** 36:9–21 and 36:25–40; 32:31–33.
- **nip-46:**
  - Line refs: 46:9, 13–34, 45, 48, 52–67, 69–109, 113, 123, 129, 133–135, 164, 213–223, 233–252.
  - The nostrconnect table is parsed from 46:64.
- **nip-47:** 47:23, 45–51, 70–76, 121–157, 166–316, 337–378.
- **nip-53:**
  - Line refs: 53:13–66, 79, 85, 135–203, 252–257.
  - Spec contradictions shown in the page's Callout are real: 53:171 vs 53:178, and 53:160 vs 53:221.
- **nip-57:**
  - Line refs: 57:15–23, 29–40, 65–69, 102–118, 122–140, 167–171, 175.
  - The P-tag inconsistency the page points out is real: 57:116 vs 57:134.
- **nip-58:** 58:12–20, 24–53, 63–71, 125.
- **nip-71:**
  - Line refs: 71:15–21, 27–50, 108–129, 231.
  - Contradictions shown on the page are real: 71:48 vs 71:207, and 71:120 vs 71:156.
- **nip-72:** 72:11, 15, 46–70, 93, 97–134.
- **nip-90:** 90:1, 16–24, 56–75, 105–124, 168–209, 214.
- **relay-setup:**
  - Line refs: 01:97–98, 109–111, 121, 151–153, 168, 180, 185; 11:11, 29, 73, 77; 42:33, 59, 105–118; 70:13–15; 09:31–33; 40:47–48; 13:11; 86:9–11, 257–259.
  - Deduction: minor #1.

## Findings above nit: 0 blocker, 0 major, 3 minor

1. **Minor, relay-setup, facts** (`src/pages/tech/nostr/relay-setup.astro`, TLDR ①)
   - TLDR ① says relays "回 OK、EOSE、CLOSED". That leaves out EVENT, the message relays send most, and NOTICE.
   - NIP-01 says "Relays can send 5 types of messages" (01.md:157), with EVENT at 01.md:159 and NOTICE at 01.md:163.
   - Fix: change it to "回 `EVENT`、`OK`、`EOSE`、`CLOSED`（及 `NOTICE`）".
2. **Minor, nip-46 and nip-47, mobile** (`nip-46.astro` methods table, `nip-47.astro` commands table)
   - At 375px the method names break mid-identifier, for example "get_public_ke|y" and "lookup_invoic|e".
   - The result column is clipped, and readers have to scroll sideways inside the table to see it.
   - Fix: set `white-space:nowrap` on the first-column `<code>` and give the table a `min-width`, or show these tables as definition lists below 640px.
3. **Minor, nip-53, interaction** (`src/components/doc/NsB5Proof.astro`, `render()` calls `input.value.trim()`)
   - The checker trims spaces before hashing, so an a-tag typed with leading or trailing spaces still shows "證明成立".
   - That silently corrects the input, which the brief forbids ("不要默默修正").
   - Fix: hash the input exactly as typed, or flag the extra spaces as an error.

## Nits (8)

1. **nip-11:** the admission fee is shown as a single object, but in the spec it is an array of objects (11:171).
2. **nip-11:** the `restricted_writes` row leaves out "including `payment_required` and `min_pow_difficulty`" (11:152).
3. **nip-47:** the URI parser rejects uppercase hex as an error. NIP-47 only says "hex" (47:142, 47:147), so a warning would be enough.
4. **nip-57:** the split calculator shows fractional msat (for example 9,545.455). The page does disclose this.
5. **nip-46 Fig. 3:** uses the `fail` colour for the auth_url pause. The legend and caption disclose this.
6. **nip-53:** a gap of exactly 60 minutes is already treated as "可以當作已結束". The spec says "after 1hr" (53:52), so the test should be > 60.
7. **relay-setup RelayInfo:** the single shared error line only shows the first invalid number field.
8. **Site-wide:** Google Tag Manager is loaded from outside localhost (BaseLayout.astro:142).

## Facts: verified vs recalled

- Every fact finding is checked against nips@7b2b4633 with file:line. jev_verify confirmed 3 of 3 of the cited lines.
- The software claims were checked by web fetch.
- Nothing in this review relies on recall without verification.
