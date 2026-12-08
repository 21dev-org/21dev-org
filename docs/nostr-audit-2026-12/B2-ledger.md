# B2 ledger — nip-50, nip-65, nip-09, nip-70, nip-13, nip-21, nip-05, nip-39, nip-07, nip-46

Source: nostr-protocol/nips @ 7b2b4633 (scratchpad/nips/NN.md). Status: all ten are `current` in docs/nostr-nip-status.md (rows 7, 9, 10, 13, 18, 33, 38, 42, 54, 55).
"computed" = produced by `@/lib/nostr` at build time or in the figure, not a NIP claim.

## nip-65.astro

| Claim                                                                                                             | Source                                 |
| ----------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| kind 10002, replaceable, advertises write relays and read (mentions) relays                                       | 65.md:9; replaceable range 01.md:97    |
| MUST include r tags, relay URL value, optional read/write marker; no marker = both                                | 65.md:11                               |
| content ""                                                                                                        | 65.md:22                               |
| Downloading events from a user → user's write relays (SHOULD)                                                     | 65.md:27                               |
| Events about a user (tagged/mentioned) → user's read relays (SHOULD)                                              | 65.md:29                               |
| Publishing: author's write relays; all read relays of each tagged user; author's 10002 to all relays published to | 65.md:31-35                            |
| Keep lists small, 2–4 relays per category (SHOULD guide users)                                                    | 65.md:39                               |
| Spread 10002 to as many relays as viable, esp. well-known indexers                                                | 65.md:43                               |
| "every rule is for clients; none asks relays to act on the list"                                                  | 65.md:27-43 (all subjects are clients) |
| Fig. 2 step 4: Bob queries #p on his read relay                                                                   | 65.md:29; #p filter 01.md:84           |
| Fig. 1 relay URLs are reserved example domains (NIP's brando-relay.com replaced)                                  | editorial                              |
| Removed: Outbox model naming, kind 3 comparison, code samples, query examples, "best practices" beyond 65.md      | not in 65.md                           |

## nip-13.astro (+ NsB2Pow.astro)

| Claim                                                                                                                       | Source                                                                   |
| --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| PoW = bearer proof of computation, universally verifiable, spam deterrence                                                  | 13.md:9                                                                  |
| difficulty = leading zero bits of NIP-01 id; 000000000e9d… = 36                                                             | 13.md:11                                                                 |
| 002f… = 0000 0000 0010 1111 → 10; count zeros for hex digits ≤ 7                                                            | 13.md:13                                                                 |
| nonce tag; update 2nd entry, recompute id until enough zero bits                                                            | 13.md:18-24                                                              |
| recommended to update created_at while mining (figure keeps it fixed; caption says so)                                      | 13.md:24                                                                 |
| 3rd entry SHOULD contain target difficulty; 40-required/30-committed example → safe to reject                               | 13.md:26                                                                 |
| clients MAY reject a note matching target if missing commitment; honest miners should be OK committing                      | 13.md:26                                                                 |
| NIP example: nonce 776797 target 20, id 000006d8…                                                                           | 13.md:31-42; id recomputed and sig verified at build (computed; matches) |
| 6 = 0110 → 21 bits vs committed 20                                                                                          | computed (lz of 13.md:33 id)                                             |
| Leading-zero algorithm (nibble clz32)                                                                                       | 13.md:82-96 (used verbatim in NsB2Pow)                                   |
| Delegated PoW: id doesn't commit to signature, outsource to providers maybe for fee; energy-constrained devices like phones | 13.md:99-102                                                             |
| NIP-11 min_pow_difficulty: new events need at least this difficulty or rejected                                             | 11.md:142-143                                                            |
| OK prefix `pow`                                                                                                             | 01.md:176, 185                                                           |
| Fig. 1 nonce 179583 → id 000024c2…, 18 bits ≥ committed 16                                                                  | computed (B2-mine.ts; rechecked at build, throws if < 16)                |
| Removed: Web Worker code, relay query examples, "priority" claim in old description, app scenarios, references list         | not in 13.md                                                             |

## nip-09.astro (+ NsB2Delete.astro)

| Claim                                                                                                                                | Source                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| kind 5 "deletion request", one or more e or a tags referencing events to delete                                                      | 09.md:9                                                                     |
| SHOULD include k tag per kind                                                                                                        | 09.md:9                                                                     |
| content MAY contain reason                                                                                                           | 09.md:11                                                                    |
| Relays SHOULD delete or stop publishing referenced events with identical pubkey                                                      | 09.md:31                                                                    |
| Clients SHOULD hide or indicate deletion status                                                                                      | 09.md:31                                                                    |
| Relays SHOULD keep publishing deletion requests indefinitely; clients SHOULD broadcast to relays lacking it                          | 09.md:33                                                                    |
| a tag: relays SHOULD delete all versions up to deletion request created_at                                                           | 09.md:35 (Fig. 2 versions table; rule applied only to a tags)               |
| Clients MAY fully hide (incl. notes, DMs, future kinds) / MAY show with "disowned" indicator; content MAY replace text with clear UI | 09.md:39                                                                    |
| Client MUST validate e-referenced pubkey = request pubkey before hiding/deleting; relays can't in general, not authoritative         | 09.md:41                                                                    |
| Clients display the request itself any way (not at all / prominent notice)                                                           | 09.md:43                                                                    |
| Clients MAY inform user deletion not guaranteed; impossible to delete from all relays/clients                                        | 09.md:45                                                                    |
| Relays MAY validate same pubkey, not required since relays may not know referenced events                                            | 09.md:49                                                                    |
| Deletion of a deletion request has no effect; no obligation to support "unrequest"                                                   | 09.md:53                                                                    |
| a coordinate `<kind>:<pubkey>:<d>`                                                                                                   | 09.md:22; 01.md:80-82                                                       |
| Fig. 1/2 events (Alice = DEMO_SECRET, Bob = DEMO_SECRET_B), ids                                                                      | computed                                                                    |
| "Bob's note: relay does not delete"                                                                                                  | inference from 09.md:31 (only identical pubkey); shown with 09.md:49 caveat |
| Removed: code samples, "check if deleted" query, batch deletion, unsourced relay behaviour lists                                     | not in 09.md                                                                |

## nip-70.astro

| Claim                                                                                                 | Source                                                                                                 |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `["-"]` tag = protected; single item; may be added to any event                                       | 70.md:9, 21                                                                                            |
| Only publishable by author; via AUTH or rejecting outright                                            | 70.md:11                                                                                               |
| Default relay behaviour MUST reject events with ["-"]                                                 | 70.md:13                                                                                               |
| To accept: MUST require NIP-42 AUTH, then check authed pubkey = event pubkey                          | 70.md:15                                                                                               |
| Reposts MUST NOT embed; if they do, relays SHOULD reject                                              | 70.md:17                                                                                               |
| NIP-18: reposts of protected events SHOULD have empty content                                         | 18.md:13                                                                                               |
| Fig. 2 flow (EVENT/AUTH challenge/OK false auth-required/AUTH/EVENT/OK true)                          | 70.md:25-37 (order of first two steps swapped; caption says so; 42.md:63 relay may send AUTH any time) |
| AUTH from client MUST be answered with OK (NIP-70 example omits)                                      | 42.md:37                                                                                               |
| kind 22242 with relay + challenge tags                                                                | 42.md:41-48                                                                                            |
| restricted: / auth-required: prefixes                                                                 | 42.md:56-59 (NIP-70 names no prefix for the third-party case; page says so)                            |
| Why: compartmentalise; closed-access feeds with trusted relay                                         | 70.md:41-43                                                                                            |
| Ultimately impossible to restrict spread; relays happy to reject "pirates"; NIP gives means to signal | 70.md:45-47                                                                                            |
| Tag inside id hash (can't strip without breaking sig)                                                 | 01.md:32-43 (id covers tags)                                                                           |
| Note: 70.md has no normative MAY; page states MUST/MUST NOT/SHOULD only                               | 70.md (whole)                                                                                          |
| Removed: paid content/drafts/geo-restriction scenarios, TS code, UI indicators, "best practices"      | not in 70.md                                                                                           |

## nip-50.astro (+ NsB2Search.astro)

| Claim                                                                                                                  | Source                                 |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| General extensible search framework; algorithms differ                                                                 | 50.md:11-13                            |
| `search` filter field, human-readable string, "best nostr apps"                                                        | 50.md:17-24                            |
| Relays SHOULD interpret; SHOULD match content; MAY other fields                                                        | 50.md:25-27                            |
| Results SHOULD be by quality desc, not created_at; limit SHOULD apply after sorting                                    | 50.md:29-30                            |
| key:value extensions; relays SHOULD ignore unsupported                                                                 | 50.md:31-32                            |
| Several search filters; may include kinds, ids                                                                         | 50.md:34-35                            |
| Clients SHOULD use supported_nips; MAY send to any relay if prepared to filter extraneous responses                    | 50.md:37-38; 11.md:22                  |
| Clients SHOULD query several relays                                                                                    | 50.md:40-41                            |
| Clients MAY verify results; MAY stop querying low-precision relays                                                     | 50.md:43-44                            |
| Relays SHOULD exclude spam by default                                                                                  | 50.md:46                               |
| Five extensions relays MAY support (include:spam, domain, language ISO 639-1, sentiment, nsfw default true)            | 50.md:50-55                            |
| NIP example uses empty subscription id; NIP-01 requires non-empty                                                      | 50.md:34; 01.md:121                    |
| Fig. 2: what non-supporting relays return is unspecified                                                               | 50.md:38 (only "extraneous responses") |
| Removed: list of search-supporting relays, code samples, local search comparison, unsourced syntax (quotes, operators) | not in 50.md                           |

## nip-21.astro (+ NsB2Uri.astro)

| Claim                                                                                                     | Source                                         |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Scheme `nostr:`; identifiers as NIP-19 except nsec                                                        | 21.md:9-13                                     |
| Example npub / nprofile / nevent URIs                                                                     | 21.md:17-19 (decoded at build; all valid)      |
| `<link rel="alternate">` to associate webpage with event (e.g. kind 30023 served as relay)                | 21.md:23-29                                    |
| `rel="me"` / `rel="author"` for authorship                                                                | 21.md:31-36                                    |
| naddr example decodes to kind 30023, d 18ff5416                                                           | computed from 21.md:28                         |
| nprofile in rel=me decodes to pubkey 3bf0c63f…, 2 relays                                                  | computed from 21.md:35                         |
| 5000-char limit used in checker                                                                           | 19.md:70                                       |
| nsec = private key (Callout: whoever holds it can sign as you)                                            | 19.md:20; signing with the secret key 01.md:13 |
| Removed: OS app registration (Info.plist, AndroidManifest), React component, web gateways, best practices | not in 21.md                                   |

## nip-05.astro (+ NsB2Nip05.astro)

| Claim                                                                                                    | Source       |
| -------------------------------------------------------------------------------------------------------- | ------------ |
| kind 0 key "nip05", email-like identifier; local-part MUST be a-z0-9-\_.                                 | 05.md:9      |
| Split, GET https://<domain>/.well-known/nostr.json?name=<local-part>                                     | 05.md:11     |
| names → lowercase hex pubkeys; match → valid                                                             | 05.md:13, 51 |
| Recommended relays attribute; dynamic servers SHOULD include it                                          | 05.md:38-53  |
| Reverse lookup flow (fetch well-known, then kind 0, check nip05)                                         | 05.md:57     |
| Identification not verification; exception for well-known domain owners                                  | 05.md:61-64  |
| Search box suggestion                                                                                    | 05.md:66-68  |
| Follow pubkeys not addresses; must not replace; stop displaying invalid                                  | 05.md:70-72  |
| Hex lowercase; npub only for UI display                                                                  | 05.md:74-76  |
| `_@domain` root identifier shown as domain                                                               | 05.md:78-80  |
| Query-string reasoning (dynamic + static servers)                                                        | 05.md:82-84  |
| CORS: failures indistinguishable; serve Access-Control-Allow-Origin: \*                                  | 05.md:86-95  |
| Endpoint MUST NOT redirect; fetchers MUST ignore redirects                                               | 05.md:99-103 |
| Fig. 2 "different key" uses DEMO_SECRET_B pubkey                                                         | computed     |
| Removed: hosting how-tos (own domain / dynamic service / NIP-05 services), client settings UI, FAQ, code | not in 05.md |

## nip-39.astro

| Claim                                                                                                              | Source                                       |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| kind 10011 with i tags for online identities                                                                       | 39.md:11 (old page used kind 0 — corrected)  |
| i tag MUST have two params: platform:identity, proof                                                               | 39.md:26-28                                  |
| Clients SHOULD process i tags with >2 values                                                                       | 39.md:30                                     |
| Provider names SHOULD use a-z 0-9 .\_-/ and MUST NOT include `:`                                                   | 39.md:31                                     |
| Identity SHOULD be normalized (lowercase, primary alias)                                                           | 39.md:32                                     |
| Verification text                                                                                                  | 39.md:36-40 (npub computed from DEMO_SECRET) |
| Clients SHOULD accept any proof containing npub (older text differs)                                               | 39.md:42                                     |
| Six platforms, identity/proof/URL templates                                                                        | 39.md:46-86                                  |
| Discord readable only by server members                                                                            | 39.md:88                                     |
| kind 10011 in replaceable range                                                                                    | 01.md:97                                     |
| Removed: semisol example identities (replaced by placeholders), TS code, UI component, custom platforms, use cases | not in 39.md / real person's handles         |

## nip-07.astro (+ NsB2Signer.astro)

| Claim                                                                                                    | Source                                                          |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| window.nostr may be provided by browsers or extensions; check availability                               | 07.md:9                                                         |
| MUST define getPublicKey (hex) and signEvent({created_at, kind, tags, content}) adding id, pubkey, sig   | 07.md:11-16                                                     |
| Optional nip04 encrypt/decrypt (deprecated), nip44 encrypt/decrypt                                       | 07.md:18-24                                                     |
| Extension authors: "run_at": "document_end"                                                              | 07.md:26-27                                                     |
| "private key stays with the provider / page never sees it"                                               | inference from 07.md:15 (page passes no key; provider adds sig) |
| Fig. 2 step 1 "不存在就改用別的登入方式"                                                                 | editorial (07.md:9 only: check availability)                    |
| Fig. 2 caption: approval prompts not specified by NIP-07                                                 | 07.md (absence)                                                 |
| Fig. 1 signs with DEMO_SECRET via signEvent                                                              | computed                                                        |
| Removed: extension names list, TS type defs beyond the NIP, error-handling and security "best practices" | not in 07.md (07.md:32 only links an external list)             |

## nip-46.astro

| Claim                                                                                                                                | Source                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Rationale: expose keys to few systems; remote signer e.g. hardware device                                                            | 46.md:13-15                                                          |
| Terminology: user, client, remote-signer ("bunker"), three keypairs; remote-signer MAY equal user                                    | 46.md:19-24                                                          |
| All pubkeys hex                                                                                                                      | 46.md:26                                                             |
| Overview steps incl. client-keypair disposable, delete on logout; must get_public_key                                                | 46.md:28-34                                                          |
| bunker:// format; client SHOULD include client metadata; secret single-use, SHOULD ignore old                                        | 46.md:42-48                                                          |
| nostrconnect:// params relay (req), secret (req), perms, name, url, image                                                            | 46.md:52-59                                                          |
| Example nostrconnect URL (params table built at build time)                                                                          | 46.md:64                                                             |
| Signer sends connect _response_; client learns signer pubkey from author; MUST validate secret                                       | 46.md:67                                                             |
| kind 24133 request: pubkey client, p = remote-signer, content nip44(JSON-RPC)                                                        | 46.md:69-92                                                          |
| Method table (10 methods)                                                                                                            | 46.md:98-109 (verbatim)                                              |
| Permissions format method[:params], sign_event:kind                                                                                  | 46.md:111-113                                                        |
| Client metadata 4th param; empty perms string MUST be passed; display hint only, MUST NOT authorize                                  | 46.md:115-123                                                        |
| switch_relays: signer controls relays; client should send right after connecting                                                     | 46.md:125-129                                                        |
| logout MAY; signer SHOULD remove session; reply ack; not a security boundary; MUST delete client-keypair                             | 46.md:131-135                                                        |
| Response event: pubkey remote-signer, p = client; {id, result, error}; unknown methods MUST error                                    | 46.md:137-164                                                        |
| sign_event params is JSON-stringified event without id/pubkey/sig                                                                    | 46.md:101, 172-189                                                   |
| Auth challenge: result "auth_url", error = URL; client should open it and listen for same id                                         | 46.md:211-223                                                        |
| Signer MAY announce via NIP-05 (`_`, nip46 relays, nostrconnect_url) and NIP-89 kind 31990 with k 24133; client SHOULD verify author | 46.md:231-252                                                        |
| Changes section                                                                                                                      | 46.md:7-9                                                            |
| nip-46 Fig. 2 "例如 QR code", "用簽署器 App 掃描"                                                                                    | editorial examples (46.md:67 only says user passes token)            |
| Fig. 1 step 4 client subscribes `#p` client-pubkey                                                                                   | derived: 46.md:54 ("relays on which client is listening"), 46.md:223 |
| Site has no NIP-44: content shown as plaintext structure only                                                                        | editorial (caption)                                                  |
| Removed: supported signer list, nostr-tools code, NIP-07 vs NIP-46 comparison, use-case list                                         | not in 46.md                                                         |
