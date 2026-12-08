# B7 ledger — claim → source (nips@7b2b4633)

## nip-48

- proxy tag form ["proxy", <id>, <protocol>] — 48.md:9-13
- id format varies by protocol, must be universally unique — 48.md:17
- protocol name e.g. activitypub — 48.md:18
- clients may reconcile duplicates / link to source — 48.md:20
- any event kind; indicates event did not originate on Nostr — 48.md:22
- list may be extended; four protocols activitypub/atproto/rss/web with ID formats URL / AT URI / URL with guid fragment / URL — 48.md:26-33
- example content "I'm vegan btw", kind 1, activitypub — 48.md:41-48 (URL rewritten to example.com)
- signature covers tags — 01.md:28-37 (id = sha256 of [0,pubkey,created_at,kind,tags,content]; sig over id)
- "NIP-48 defines no verification of source object" — absence in 48.md (whole file)

## nip-78

- goal: remoteStorage-like, apps that don't care about interoperability — 78.md:9
- "bring your own database", user inputs preferred relay — 78.md:11
- not a generic interchange format; interop apps should use dedicated kinds — 78.md:13
- kind 30078 addressable, d tag with app name+context or any string; content/tags any format — 78.md:17
- kind 78 normal event for multiple events of same type; use unique tag (even d) to group — 78.md:19
- relays SHOULD require NIP-42 AUTH before accepting/serving 78/30078; SHOULD serve only to authenticated owner — 78.md:23
- use cases (settings, dynamic params, personal private data) — 78.md:27-29
- addressable: latest per author+kind+d — 01.md:99
- SeqFlow: AUTH challenge valid for connection or until new challenge — 42.md:63; REQ→CLOSED auth-required → AUTH → OK → REQ → EVENT — 42.md:71-83; auth-required prefix — 42.md:58; restricted prefix — 42.md:59; AUTH answered with OK — 42.md:37; kind 22242 with relay & challenge tags, not broadcast — 42.md:41
- "NIP-78 doesn't say CLOSED vs EOSE for non-owner" — absence in 78.md
- "not encryption, content plaintext" — 78.md has no encryption clause (whole file)

## nip-03

- unrecommended: "vulnerable to one specific attack, needs update"; no alternative named — 03.md:1, docs/nostr-nip-status.md:5 (README); attack not described anywhere in 03.md
- kind 1040 with OTS proof for any other event — 03.md:11
- tags e <target id> <relay>, k <target kind>; content base64 OTS file — 03.md:15-21
- proof MUST prove e id as digest — 03.md:24
- content MUST be full .ots with ≥1 Bitcoin attestation; SHOULD single attestation, no pending — 03.md:25
- verification flow (fetch event, base64 decode, ots verify against block source) — 03.md:27-36 (tool names nak/jq/ots dropped; described qualitatively)
- "proof shows id existed before block, not authorship" — follows from 03.md:24 + 01.md:28; editorial

## nip-58

- four events define/award/display/categorize — 58.md:9-10
- 30009 addressable, d unique, can be updated — 58.md:12
- kind 8 award: single a → definition, one or more p; immutable, non-transferable — 58.md:14, 38-41
- 10008 replaceable NIP-51 list; ordered pairs a/e; may contain a → badge sets — 58.md:16-17; 51.md:34
- 30008 addressable badge set, ordered pairs a/e — 58.md:19-20; 51.md:70
- definition MUST d; MAY name, image (+WxH, rec 1024x1024), description (may describe image/meaning/reason), thumb (one or more, +WxH) — 58.md:24-34
- number of awards unbounded; users accept/reject & choose order — 58.md:45-47
- pairs consecutive ordered a then e; clients SHOULD ignore unpaired; award should contain same a — 58.md:51-53
- whitelist issuers MAY — 58.md:63; 1:1 1024 — 58.md:65; thumb sizes 512/256/64/32/16 — 58.md:67; render fewer / replace images MAY — 58.md:69; SHOULD most appropriate thumb, high-res on click/tap/hover — 58.md:71
- example tags (bravery, Medal of Bravery, description, image 1024x1024, thumb 256x256) — 58.md:79-85 (URLs → example.com)
- deprecated 30008 d=profile_badges, treat as 10008 & migrate — 58.md:123-125
- "award/display reference by address (a coordinate), not version id" — 58.md:40 (a tag referencing definition) + 01.md:81 a-tag format
- Fig.2 pairing rules implemented: a followed immediately by e = pair (58.md:51 "ordered consecutive pairs"); award's a must equal pair's a (58.md:53)

## nip-89

- kind 31989 & 31990 for discovering apps for unknown kinds — 89.md:9
- three actors; app may be same pubkey as user; app publishes 31990; A publishes 31989; B queries 31989 then 31990 — 89.md:18-25
- 31989: d = supported kind; multiple a; 2nd value SHOULD relay hint; 3rd SHOULD platform — 89.md:30-48
- 31990: content optional kind0-like JSON; empty → use kind 0 of pubkey — 89.md:53-55, 70
- d random id; k supported kind; multiple k if same URLs; same pubkey can have multiple apps for same kind — 89.md:57-58, 71-74
- latest/next: SHOULD reference nsite manifests, shape of a tag (kind:pubkey:d + optional relay) — 89.md:59-60, 75-76 (kind 35128 from example)
- web tags with entity type as 3rd element; bech32 MUST be replaced with NIP-19 entity — 89.md:61-64, 77, 79
- tag without second value SHOULD be generic handler — 89.md:81. Page counts tag positions with the tag name as 第一格 (same as nip-01/48/90), so NIP's "second value" = 第三格; 31989 a: relay hint 第三格, platform 第四格 (89.md:47-48)
- client tag: MAY; name, address, relay hint; privacy; SHOULD allow opt-out — 89.md:84-92
- user flow: unknown kind, alt tag (NIP-31), REQ 31989 #d authors user+contacts — 89.md:97-126
- fetch a-tagged 31990, redirect with entity replaced — 89.md:128-130
- direct 31990 query #k: SHOULD be careful, spam prevention, restricted relays — 89.md:132-137
- NIP-90 providers use 31990 — 90.md:213-230
- Fig.2 resolver logic: specific entity tag first, else generic (89.md:79-81)

## nip-73

- purpose: global ids (ISBN, podcast GUID, ISAN) so clients query all events about them — 73.md:9
- i tags for ids, k tags for id kind to query by kind — 73.md:12
- table of types, i formats, k values — 73.md:16-32
- geohash MUST lowercase — 73.md:54
- osm lowercase osm:<type>:<id>, node/way/relation, numeric, globally unique — 73.md:62
- iso3166 country or subdivision (VE, US-CA), MUST uppercase — 73.md:66-71
- ISBN MUST no hyphens; reason (APIs return without; removing trivial, adding needs library) — 73.md:77
- podcast guid / item guid / publisher guid — 73.md:81-83
- ISAN SHOULD without version part — 73.md:89
- blockchain any L1, chainId if necessary — 73.md:93; bitcoin address bech32 lowercase / base58 case-sensitive; tx hex lowercase — 73.md:97-100
- ethereum chainId integer; tx/address lowercase hex; k without chainId (ethereum:address) — 73.md:122-134
- i tag MAY have URL hint as second argument (= 第三格 counting tag name) — 73.md:151-155 (example URL → example.com)
- NIP-22: comment scoped to root event or I-tag — 22.md:9; K and k MUST — 22.md:44; i/k values from NIP-73; uppercase = root — 22.md:46-49; top-level comment parent same as root — 22.md:143-150, 170
- Fig.2 example defaults from 73.md examples (web 41-46, isbn 75, geo 52, osm 58-60, iso3166 69, podcast 81-82, bitcoin 106/115, ethereum 131); DOI example 10.1000/xyz123 is a made-up placeholder
- extra input checks not from NIP (labelled): empty, whitespace, length cap 300, txid 64 hex, eth address 0x+40 hex

## nip-98

- ephemeral event to authorize HTTP requests; for HTTP services built for Nostr — 98.md:9-11
- kind 27235 in reference to RFC 7235 — 98.md:15
- content SHOULD be empty — 98.md:17
- u (absolute URL), method MUST — 98.md:19-22
- four MUST checks (98.md:40 "in order to validate" = purpose, NOT a sequence; page no longer says 依序): kind 27235; created_at within window (suggest 60s); u exactly equal incl. query; method same — 98.md:40-44
- payload tag SHOULD (client) with SHA256 hex of body; servers MAY check — 98.md:46
- fail → SHOULD 401 — 98.md:48
- MAY additional checks — 98.md:50
- base64-encoded, Authorization scheme Nostr — 98.md:54-59
- id/sig verification as NIP-01 — 01.md:13, 19-28; noted on page as not in the four-item list
- "no nonce, replay within window" — absence in 98.md; editorial consequence, framed as server's own additional check (98.md:50)
- NIP-86 requires NIP-98 with payload required, u = relay URL, 401 otherwise — 86.md:255-259
- NIP-29 livekit token endpoint uses NIP-98-style header — 29.md:91
- Fig.2: signed at build time; base64 via TextEncoder bytes; checks in order per 98.md:41-44; payload toggle per 98.md:46

## nip-90

- unrecommended: "this got totally out of control, prefer use-case-specific microstandards"; no specific NIP named — 90.md:1; docs/nostr-nip-status.md:63
- range 5000-7000; 5000-5999 request, 6000-6999 result, 7000 feedback — 90.md:16-22
- result = request + 1000 (5001→6001) — 90.md:24
- job request types defined separately — 90.md:26
- money in, data out; providers compete; customer doesn't care who — 90.md:13, 29-31
- request tags all optional — 90.md:56; i (zero or more), input-type MUST url/event/job/text, relay for event/job, marker — 90.md:58-66; output — 90.md:67; param (e.g. lang es) — 90.md:68; bid MAY msat max — 90.md:69; relays SHOULD publish responses — 90.md:70; p: others MIGHT still process — 90.md:71
- kind 5005 = translation (example in appendix) — 90.md:225; kind 5000 speech-to-text — 90.md:187
- encrypted params: encrypt i/param into content, encrypted tag, p tag, NIP-04 — 90.md:73-100; NIP-04 unrecommended — docs/nostr-nip-status.md:6
- result tags request (stringified), e, i, p, amount (msat + optional bolt11); encrypted output omits i — 90.md:103-146
- feedback 7000: status, amount, e, p; content empty or partial — 90.md:152-170; status table — 90.md:174-180
- flow: request; MAY 7000; result; pay bolt11 or zap — 90.md:187-190; MUST payment-required to signal payment needed, no further action until paid — 90.md:192; watch both bolt11 and zap — 90.md:194
- flow deliberately ambiguous; examples of provider strategies — 90.md:197-201
- cancellation: kind 5 delete — 90.md:204
- chaining via job input type; zap-delay risk left to providers — 90.md:207-211
- discoverability via NIP-89 31990 with k — 90.md:214-232
- SeqFlow relay-forwarding steps marked "例如" (subscription mechanism NIP-01, not NIP-90)

## client-dev (how-to; every protocol claim → NIP line)

- single WebSocket per relay for all subscriptions — 01.md:109
- EVENT/REQ/CLOSE client messages — 01.md:117-119; relay messages EVENT/OK/EOSE/CLOSED/NOTICE — 01.md:158-163
- subscription id non-empty, max 64, per connection — 01.md:121
- ids/authors/#e/#p must be 64-char lowercase hex — 01.md:143; npub not in events/filters — 19.md:25, 68
- limit initial query, newest first — 01.md:151; EOSE end of stored events, subscription stays active — 01.md:153, 161
- id = sha256 of serialization; sig BIP-340 over id; verifiable with pubkey — 01.md:13, 19-28, 45
- OK MUST for every EVENT; false + prefix:msg; duplicate example with true — 01.md:168-171; CLOSED — 01.md:180
- AUTH: challenge any time, valid for connection; kind 22242 with relay & challenge; OK; auth-required prefix on OK for EVENT; resend — 42.md:23-41, 58, 63, 95-105; client must store challenge — 42.md:87
- max_subscriptions per connection — 11.md:123-125
- NIP-65: kind 10002; r tags; read/write marker, omitted = both — 65.md:9-11; download from user → write relays — 65.md:27; about user → read relays — 65.md:29; publish → author write + tagged users' read + send own 10002 — 65.md:31-35; keep small 2-4 — 65.md:39; spread 10002 widely, indexers — 65.md:43
- NIP-07: window.nostr check availability — 07.md:9; MUST getPublicKey, signEvent (adds id, pubkey, sig) — 07.md:11-16; optional nip04 (deprecated)/nip44 encrypt/decrypt — 07.md:18-24
- NIP-46: private keys to as few systems as possible; remote signer e.g. hardware device — 46.md:13-15 (file lines per sed offset: "Private keys should be exposed..." and "remote signer could be, for example, a hardware device")
- NIP-19: hex storage recommended — 19.md:11; display/input only, accept hex and npub — 19.md:25
- "don't ask users for nsec" — editorial, grounded in 46.md rationale
- Software (WebFetch 2026-12-08): github.com/nbd-wtf/nostr-tools — TypeScript library for Nostr clients, deps @scure/@noble, not archived; github.com/nostr-dev-kit/ndk — TypeScript monorepo, NIP-65 outbox, Svelte/React/React Native bindings, not archived. No install commands/versions on page.
- Old content removed: npm install commands, nostr-tools code samples (SimplePool, finalizeEvent, nip05 API), "complete app" code, tool table — API names not verified.

## relay-setup (how-to; every protocol claim → NIP line)

- WebSocket endpoint; MAY limit connections per IP/client — 01.md:109; single endpoint when extra path segments don't influence behavior — 01.md:111
- OK for every EVENT, true/false, prefix:message — 01.md:168; standard prefixes duplicate/pow/blocked/rate-limited/invalid/restricted/mute/error — 01.md:185; CLOSED MUST when refusing REQ — 01.md:180
- replaceable 0,3,10000-19999 latest per pubkey+kind — 01.md:97; ephemeral 20000-29999 not stored — 01.md:98; addressable 30000-39999 + d — 01.md:99
- limit only initial; MUST send EOSE and keep subscription — 01.md:151-153; subscription ids per connection — 01.md:121
- NIP-11: HTTP Accept application/nostr+json same URI, SHOULD return doc — 11.md:9-11; any field may be omitted, clients MUST ignore unknown, MUST CORS headers — 11.md:29; name <30 — 11.md:36; pubkey 32-byte hex, admin contact via NIP-17, no obligation to reply — 11.md:59-61; supported_nips integers, client-side NIPs SHOULD NOT — 11.md:73; software MUST be homepage URL — 11.md:77; version format by implementation — 11.md:81
- limitation semantics: max_message_length bytes, limits event size — 11.md:117-121; max_subscriptions per connection — 11.md:123; min_pow_difficulty NIP-13 — 11.md:142; auth_required — 11.md:145-147; payment_required — 11.md:149; restricted_writes (only when users know policy; anti-spam doesn't qualify) — 11.md:151-155
- auth_required true → MUST send AUTH immediately; clients SHOULD wait — 42.md:65
- supported_nips 40 → clients send expiration events only then — 40.md:39
- NIP-70: default MUST reject ["-"]; to accept MUST require AUTH and match pubkey — 70.md:13-15; example flow EVENT→AUTH→OK false auth-required→AUTH→EVENT→OK true — 70.md:27-36
- NIP-42: challenge valid for connection/until new — 42.md:63; auth-required vs restricted prefixes — 42.md:58-59; kind 22242 relay+challenge, MUST exclude from broadcast — 42.md:41; AUTH answered with OK — 42.md:37; verification: kind, created_at ~10 min, challenge, relay URL — 42.md:109-115
- NIP-09 relays SHOULD delete/stop publishing same-pubkey referenced events; SHOULD keep publishing deletion requests indefinitely — 09.md:31-33
- NIP-40 relays SHOULD NOT send expired; SHOULD drop expired on publish — 40.md:47-48
- NIP-13 difficulty = leading zero bits of id — 13.md:11
- NIP-86: MAY API, Content-Type application/nostr+json+rpc, method/params, result/error — 86.md:9-27; methods list — 86.md:31-248 (supportedmethods 31, banpubkey 38, allowpubkey 59, banevent 157, allowkind 206, blockip 234, changerelayname 185); supportedmethods may be customized per authenticated user — 86.md:33; NIP-98 Authorization, payload required, u = relay URL, 401 — 86.md:255-259
- Fig.1 (NsB7RelayInfo) notes use 11.md:36,59-61,117-155; 42.md:65; 40.md:39; 70.md:13-15
- Software (WebFetch 2026-12-08): strfry — github.com/hoytech/strfry, C++ (C++20 compiler), LMDB, local disk, not archived; nostr-rs-relay — github.com/scsibug/nostr-rs-relay, Rust, SQLite + experimental PostgreSQL, mirror from SourceHut; khatru — github.com/fiatjaf/khatru, Go framework, archived 2026-01-24, maintenance mode, README points to fiatjaf.com/nostr/khatru. No install commands, versions or configs on page.
- Old content removed: git clone/build commands, strfry.conf and nostr-rs-relay config samples, nginx reverse proxy, systemd unit, Docker compose (image name unverified), resource requirement numbers, FAQ, "plugin" write-policy snippets — none verifiable today / not NIP-sourced.

## Tag-position convention (all B7 pages)

- 第一格 = tag name. NIP "second value" → 第三格. nip-58 image/thumb size = 第三格 (58.md:31,34).

## client-dev Fig.1 fix

- relay AUTH challenge step added before OK false auth-required — 42.md:63, 87, 97-100
