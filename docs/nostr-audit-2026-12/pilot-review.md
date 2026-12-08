# Nostr pilot review (first look): nip-01, nip-19, nip-44, nip-40

Reviewer: independent; rubric docs/DESIGN-REVIEW.md, rules docs/NOSTR-REWRITE-BRIEF.md, source nips@7b2b4633 (local copy). Date 2026-12-08.

## Method (what was actually run)

- `__audit.run` on all 4 pages at 1366 and 375, light and dark: 0 contrast failures, 0 overflow, 0 small targets, 0 errors (default state only).
- `__seqflowCheck` nip-01 and nip-44: 0 issues. nip-44 SeqFlow pressed by hand: next x10 reaches 10/10 and disables next, prev goes to 9/10, show-all, auto-play (advances; button becomes 暫停 aria-pressed=true).
- Independent Python implementation (own BIP-340, bech32, ChaCha20, HKDF, HMAC; no site code): `scratchpad/ns/rv/check.py`, `c2.py`, `c3.py`.
  - nip-01 Fig.1 id `02a4a13d…0e30` and sig `e25c3ec1…0863` match; the quoted event id `26e9efc6…8509` (DEMO_SECRET_B, "gm", 1767225000) matches. Re-sign after editing content ("…x", empty, `a\nb"\\\t`, emoji) gives matching ids and sigs. **Exception: content U+0001**, see m1.
  - nip-40 Fig.1 id `dd40f6d0…822a`, sig `b437d480…ee69`, expiration 1767312000 = 2026-01-02T00:00:00Z match; re-signed "限時公告：改了" matches.
  - nip-19: npub vector, nevent and naddr presets match my encoder; nprofile vector decodes to 72 bytes (T0 L32, T1 L13, T1 L21), which matches Fig.1.
  - nip-44: I re-encrypted the 44.md:310–315 vector (conversation_key c41c7753…, nonce 1, "a") end to end. The payload matches byte for byte: 99 bytes and 132 chars, split 1/32/34/32 as Fig.2 shows. Padding calculator output for 1, 32, 33, 300, 257, 65535, 65536, 65537, 2^31+1 and 2^32−1 matches my calc_padded_len, raw size and base64 length.
- Fuzzing:
  - Kind classifier: 28 inputs, including every range boundary (0, 2, 3, 4, 44, 45, 999, 1000, 9999, 10000, 19999, 20000, 29999, 30000, 39999, 40000, 65535, 65536).
  - Padding: 19 inputs.
  - NIP-19 decoder: 25 inputs, including a random nsec, DEMO_SECRET_B's nsec, unknown TLV, a 5-byte author, an empty-d naddr, nrelay, lnbc, 31-byte npub, an HTML-in-relay string (escaped, no `<img>` created), mixed case, uppercase, bad checksum, inner space, 5006 chars, and hex.
  - NIP-19 encoder: 20 inputs.
- Network: no requests left localhost on any of the 4 pages. Remount after client-side navigation works (marker survived and the figures responded).
- Dynamic contrast:
  - Anatomy invalid state: 9.88 dark, 7.13 light.
  - Padding error: 9.88 dark, 6.47 light.
  - Encoder panel and its error states, both themes: 0 below 4.5.
- Line length: 38 CJK chars at 1366.
- Ignored: in the hidden pane the h1 fade-in never ran (document.timeline stuck at 0). This is not a page defect.

## Scores

| Page   | Hier | Align | Consist | Contrast | Viz | Interact | Mobile | Facts | Mean     |
| ------ | ---- | ----- | ------- | -------- | --- | -------- | ------ | ----- | -------- |
| nip-01 | 9.3  | 9.3   | 9.3     | 9.5      | 9.3 | 9.0      | 9.1    | 8.6   | **9.18** |
| nip-19 | 9.4  | 9.4   | 9.2     | 9.5      | 9.5 | 9.0      | 9.4    | 9.5   | **9.36** |
| nip-44 | 9.3  | 9.4   | 9.4     | 9.5      | 9.6 | 9.3      | 9.4    | 9.5   | **9.43** |
| nip-40 | 9.4  | 9.4   | 9.3     | 9.5      | 8.6 | 9.1      | 9.1    | 9.0   | **9.18** |

Evidence per cell:

- **nip-01**
  - Hierarchy: 6 h2, 38 chars/line; TLDR ① has two sentences.
  - Alignment: audit overflow 0 at both widths.
  - Consistency: tokens only. Exceptions: filter schema in `<pre>`, and `#ffab4a` fallback in NsEventAnatomy.
  - Contrast: audit 0 failures in both themes; dynamic states 7.13–13.35.
  - Visualization: 3 figures; every id and sig recomputed independently.
  - Interaction: 28 kind inputs all give a clear error or the right class; m1 and m2 apply.
  - Mobile: scrollWidth 375, targets ≥ 40; inline code clipped (m3).
  - Facts: M1.
- **nip-19**
  - Hierarchy: 5 h2.
  - Alignment: audit 0.
  - Consistency: m4, plus duplicate `[hidden]` rule.
  - Contrast: audit plus encoder panel, 0 below 4.5 in both themes.
  - Visualization: TLV ByteLayout (72 B) and presets verified.
  - Interaction: 45 fuzz inputs; m5, m6.
  - Mobile: no overflow, no clipped code.
  - Facts: every claim checked against 19.md:9–70, none contradicted.
- **nip-44**
  - Hierarchy: 6 h2; TLDR ③ has two sentences.
  - Alignment: audit 0.
  - Consistency: tokens only.
  - Contrast: audit; minimum dynamic 5.71.
  - Visualization: vector fully re-encrypted; padding matches at 10 lengths.
  - Interaction: SeqFlow and presets pressed, 19 fuzz inputs; clearing the text box sets 0.
  - Mobile: SeqFlow list layout, 40px buttons.
  - Facts: every claim mapped to 44.md:9–166 and 44.md:310; none contradicted.
- **nip-40**
  - Hierarchy: 5 h2, short.
  - Alignment: audit 0.
  - Consistency: same NsEventAnatomy nits as nip-01.
  - Contrast: audit 0.
  - Visualization: only the anatomy; nothing shows "expired or not" against a time.
  - Interaction: anatomy works and re-sign verified; m2 applies.
  - Mobile: inline code 332/255 clipped (m3).
  - Facts: m7.

## Findings above nit

**M1 (major), nip-01, `src/pages/tech/nostr/nip-01.astro` Fig.1.**

- The event is a kind 1 reply ("回覆 gm") with `["e", id, relay, pubkey]`. That is NIP-01's generic form (01.md:78).
- For kind 1, 10.md:31 makes index 3 the marker: `["e", <event-id>, <relay-url>, <marker>, <pubkey>]`. 10.md:37 says the marker "if present is one of `"reply"`, `"root"`", so a pubkey in that slot is invalid.
- Fix: use `['e', quoted.id, relay, 'root', quoted.pubkey]`; 10.md:42 says a direct reply to the root has a single "root" marker. Rewrite the note to say kind 1 follows NIP-10. Alternatively, drop the reply wording and use a non-kind-1 example.

**m1 (minor), all NsEventAnatomy pages, `src/lib/nostr.ts` `serializeEvent`.**

- `JSON.stringify` escapes control characters other than the seven listed, e.g. U+0001 becomes `\u0001`.
- 01.md:48 says "all other characters must be included verbatim". For content U+0001 the page shows id `55be2402…`; a verbatim serialization gives `9d474919…`.
- The nip-01 prose under the figure states the verbatim rule.
- Fix: serialize content and tags with a 7-character escaper and leave everything else raw. Add a test vector.

**m2 (minor), NsEventAnatomy.** After 用測試金鑰重新簽章 the button hides itself and `status.focus?.()` is a no-op on a span, so focus drops to BODY. Fix: `tabindex="-1"` on the status element, then focus it.

**m3 (minor), nip-01 and nip-40 at 375.**

- Inline `<code>` in figure notes has `nowrap` and `overflow:auto`, so text is cut with no visible scroll cue:
  - `[0, pubkey, created_at, kind, tags, content]`: 332/265 and 400/333 on nip-01, 332/255 on nip-40.
  - The SeqFlow REQ note: 325/265.
- Fix: allow `overflow-wrap:anywhere` for code inside figure notes, or break the formula.

**m4 (minor, brief rule), `NsA1Nip19.astro`.** The two `<textarea>` initial values come from tag text: the decode input and relays. Fix: set `value` from `data-*` during init, as NsEventAnatomy does.

**m5 (minor), `src/lib/nostr.ts` `nip19Decode`.**

- It runs `parseTlv` before checking the prefix. A valid bech32 with an unknown prefix (`lnbc1dpjkcmr0w0789w`) reports "TLV 長度超出資料" instead of 不支援的前綴.
- Fix: whitelist the hrp first.

**m6 (minor), `NsA1Nip19.astro` encoder.**

- Switching to naddr keeps kind 1 and happily encodes `naddr` for a regular kind.
- 19.md:37 says naddr is an "_addressable event_ coordinate"; 19.md:46 says to use an empty d only for replaceable events.
- Fix: default to 30023 when switching to naddr, and warn when the kind is not replaceable or addressable.

**m7 (minor), nip-40, TLDR ③ and Callout.**

- The page gives only the permissive half (40.md:46). It never says the NIP's own rule: 40.md:9 "SHOULD be deleted by relays" and 40.md:34 "interpreted as the time at which the message should be deleted by relays".
- Fix: one clause, e.g. 「NIP-40 希望中繼器刪除過期事件（SHOULD），但允許不立即刪、甚至永久保存」.

## Nits (13)

- OK/CLOSED rows omit `<?params>` (01.md:160,162); the prose covers rate-limited.
- Filter schema in `<pre>`.
- TLDR ① (nip-01) and ③ (nip-44) have two sentences.
- `#ffab4a` fallback.
- Duplicate `[hidden]{display:none!important}` in NsEventAnatomy and NsA1Nip19.
- The anatomy textarea focuses with `--accent`; the others use `--quantum`.
- "1 bytes ≤ 32".
- Clearing the padding text box writes 0 and shows an error.
- A 64-hex string in the decoder says 校驗碼錯誤 rather than "this is hex".
- The DEMO_SECRET_B nsec (used publicly on nip-01) is refused as "not a test key".
- nip-40 kind note says 中繼器應該全部保存 next to an expiration tag.
- A 5-byte author TLV shows 作者（沒有）without a remark.
- nip-44 signing step uses a private key but is styled normal. The caption explains this, and the brief only forbids over-marking.

**Count: 8 above nit (1 major, 7 minor, 0 blocker); 13 nits.**

## Template advice for the other 70 pages

**Copy:**

- Build-time `signEvent`/`nip19Encode` examples. Every value recomputed independently.
- Ledger-style prose: every claim traced to a NIP line, as nip-19 and nip-44 do.
- Pinned test vectors shown as ByteLayout.
- `parseIntStrict`/`reflect` validation with specific messages.
- Explicit refusal of non-demo nsec.
- SeqFlow with an honest legend and a "NIP doesn't specify the order" note.
- Captions that admit limits ("本站沒有 ChaCha20 實作").

**Don't copy:**

- Kind-1 examples with NIP-01 generic `e` tags. Any page that shows kind 1 replies (NIP-10, NIP-18, NIP-25, NIP-27) must use NIP-10 markers.
- Textarea text content as the initial value.
- Per-component `[hidden]` overrides and raw hex fallbacks.
- Formulas in inline code inside figure notes.
- One-figure pages where the NIP's behaviour is temporal or relational. NIP-40, NIP-09 and NIP-13 deserve a small checker (e.g. expiration vs "now"), not just the anatomy.

**Fix once, before fan-out:** m1, m2 and m5 are in the shared lib and component and propagate to every page.
