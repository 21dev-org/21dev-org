# B1 ledger — protocol, keys, events, relays, clients, nips-overview, nip-33, nip-11, nip-42, nip-45

Source: nostr-protocol/nips @ 7b2b4633 (scratchpad/nips/NN.md). "computed" = produced by `@/lib/nostr` / `@/lib/sha256` at build or in the browser, not a NIP claim.

## protocol.astro

| Claim                                                                                   | Source                                              |
| --------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Keypair secp256k1, BIP-340                                                              | 01.md:13                                            |
| Only object = event; 7 fields; id = sha256, sig over id                                 | 01.md:15-29, 32                                     |
| Relays expose websocket; client SHOULD open one connection per relay                    | 01.md:109                                           |
| Client msgs EVENT/REQ/CLOSE; relay msgs EVENT/OK/EOSE/CLOSED/NOTICE                     | 01.md:115-119, 157-163                              |
| AUTH (NIP-42) and COUNT (NIP-45) in both directions                                     | README.md:330-331, 342-343                          |
| nprofile = TLV pubkey + optional relay hints, hex used in protocol                      | 19.md:25, 29-31, 45-48                              |
| kind 10002 relay list, r tags, read/write markers                                       | 65.md:9-11                                          |
| Replaceable REQ SHOULD return latest only                                               | 01.md:103 (10002 is replaceable: 01.md:97, 65.md:9) |
| Download events FROM a user: SHOULD use write relays                                    | 65.md:27                                            |
| EVENTs newest first by created_at (limit)                                               | 01.md:151                                           |
| EOSE then live events                                                                   | 01.md:137, 161                                      |
| Sub id per-connection, client-chosen                                                    | 01.md:121                                           |
| NIP-01 basic protocol everyone should implement; new NIPs add optional/mandatory fields | 01.md:9                                             |
| NIPs not a checklist; optional & backward compatible criterion                          | README.md:7, 349                                    |

## keys.astro (+ NsB1KeyPair)

| Claim                                                                                                         | Source                                |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Keypair, BIP-340                                                                                              | 01.md:13                              |
| pubkey 32-byte lowercase hex; sig 64 bytes of id                                                              | 01.md:20, 28                          |
| npub/nsec/note prefixes, bech32 not bech32m                                                                   | 19.md:15-21                           |
| Not for events/filters; display/input only; store hex/binary; accept hex and npub                             | 19.md:9, 11, 25                       |
| Keys/pubkeys/npub/nsec/id/sig in Fig.1                                                                        | computed (DEMO_SECRET, DEMO_SECRET_B) |
| Private keys exposed to as few systems as possible                                                            | 46.md:13                              |
| NIP-07 window.nostr, check availability, getPublicKey hex, signEvent adds id/pubkey/sig, optional nip44/nip04 | 07.md:9-23                            |
| NIP-46 bunker, e.g. hardware device; disposable client keypair; p-tag + encrypt; must call get_public_key     | 46.md:9, 15, 21, 30-34                |
| NIP-55 Android signer, client is Android app or web page, never handles key                                   | 55.md:11, 17                          |
| NIP-49 ncryptsec: NFKC, scrypt, XChaCha20-Poly1305, bech32                                                    | 49.md:15, 29, 53(XChaCha20 line), 71  |
| Not recommended to publish encrypted keys to nostr                                                            | 49.md:124                             |
| NIP-06 BIP39/BIP32 path m/44'/1237'/<account>'/0/0; unrecommended "prefer a single nsec"                      | 06.md:11-13; README.md:30             |

## events.astro

| Claim                                                                                                                                   | Source                                                |
| --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Only object = event; fields                                                                                                             | 01.md:15-29                                           |
| kind 0 content stringified JSON name/about/picture                                                                                      | 01.md:92                                              |
| Extra fields display_name/website/banner                                                                                                | 24.md:15-17                                           |
| id serialization; seven escapes (pointer)                                                                                               | 01.md:32-55                                           |
| kind integer 0–65535; meaning per kind; tag meaning differs by kind; each NIP defines kinds                                             | 01.md:22, 88                                          |
| Kind table 0,1,3,5,6,7,1111,9735,10002,22242,30023                                                                                      | README.md:128,129,130,132,133,134,171,203,207,241,264 |
| Table not exhaustive                                                                                                                    | README.md:124                                         |
| Range conventions                                                                                                                       | 01.md:96-99                                           |
| Every EVENT gets OK; prefixes invalid/blocked                                                                                           | 01.md:168, 185                                        |
| Send to several relays (NIP-65)                                                                                                         | 65.md:31-35                                           |
| Relay pushes matching events to subscriptions                                                                                           | 01.md:137                                             |
| Replaceable: latest MUST be stored                                                                                                      | 01.md:97                                              |
| kind 5 deletion with e/a tags; relays SHOULD delete/stop publishing same-pubkey events; clients SHOULD hide; requests kept indefinitely | 09.md:9, 31, 33                                       |
| Anatomy id/sig                                                                                                                          | computed                                              |

## relays.astro

| Claim                                                                                               | Source                  |
| --------------------------------------------------------------------------------------------------- | ----------------------- |
| WebSocket endpoint; one connection per relay SHOULD; MAY limit connections                          | 01.md:109               |
| OK required for EVENT                                                                               | 01.md:168               |
| Storage conventions; "relay implementations may differ"                                             | 01.md:96-105            |
| REQ → stored events, EOSE, live until CLOSE/close                                                   | 01.md:137, 153, 161     |
| Can't alter events (id hash, sig)                                                                   | 01.md:19, 28            |
| blocked / rate-limited (+ms param)                                                                  | 01.md:172, 174, 185-186 |
| pow + min_pow_difficulty                                                                            | 01.md:185; 11.md:142    |
| auth-required / restricted                                                                          | 42.md:58-59             |
| payment_required, fees                                                                              | 11.md:149, 163-177      |
| NIP-11 info doc via HTTP                                                                            | 11.md:9-11              |
| kind 10002, r tags, read/write, unmarked = both                                                     | 65.md:9-11              |
| Publish to author write relays; to tagged users' read relays; spread author's 10002 to those relays | 65.md:31-35             |
| Download "about" a user → read relays                                                               | 65.md:29                |
| 2–4 relays per category                                                                             | 65.md:39                |
| Spread 10002 widely, indexers                                                                       | 65.md:43                |
| restricted_writes                                                                                   | 11.md:151-155           |

## clients.astro

| Claim                                                                                                                                                       | Source                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| NIPs are not a checklist; apps pick subsets                                                                                                                 | README.md:7                                                  |
| NIP-89 discover apps for unknown kinds                                                                                                                      | 89.md:9, 14                                                  |
| NIP-65 relay selection                                                                                                                                      | 65.md:27-35                                                  |
| hex in protocol, npub/nevent for display                                                                                                                    | 19.md:9, 25                                                  |
| NIP-07 flow: check window.nostr; getPublicKey hex; signEvent takes created_at/kind/tags/content and adds id/pubkey/sig; run_at document_end; optional nip44 | 07.md:9-27                                                   |
| Onboarding: ncryptsec                                                                                                                                       | 49.md:10                                                     |
| kind 0 fields; nip05 key in kind 0                                                                                                                          | 01.md:92; 05.md:9                                            |
| kind 10002, 2–4 relays                                                                                                                                      | 65.md:9, 39                                                  |
| kind 3 p tags; each new list overwrites; must contain all                                                                                                   | 02.md:9, 11, 30                                              |
| Damus: "built on Nostr", iOS/Android/Desktop                                                                                                                | https://damus.io fetched 2026-12-08                          |
| Amethyst: "Nostr client for Android", desktop builds listed                                                                                                 | https://github.com/vitorpamplona/amethyst fetched 2026-12-08 |
| (Primal, Coracle fetched: JS-only pages, nothing verifiable → not named)                                                                                    |                                                              |

## nips-overview.astro (+ NsB1NipIndex)

| Claim                                                                          | Source                                               |
| ------------------------------------------------------------------------------ | ---------------------------------------------------- |
| NIP = Nostr Implementation Possibilities; documents what may be implemented    | README.md:3-5                                        |
| Not a checklist; nothing forces; pick subset; outside standards exist          | README.md:7                                          |
| NIP-01 should be implemented by everybody; others add fields/messages/features | 01.md:9                                              |
| Acceptance criteria 1–5                                                        | README.md:347-351                                    |
| Two ways standards emerge; second preferred                                    | README.md:363-365                                    |
| Public domain                                                                  | README.md:369                                        |
| 96 listed, 13 struck unrecommended (script-generated, asserted 96/13)          | README.md:25-120                                     |
| Each reason (03,04,06,08,15,26,28,31,72,90,96,BE,EE)                           | README.md:27,28,30,32,38,47,49,52,91,103,106,114,119 |
| Replacements 04→17, 28/72→29, 15→99, 06→single nsec                            | README.md:28,49,91,38,30                             |
| Message type table                                                             | README.md:323-343                                    |
| Kind table not exhaustive; registry-of-kinds                                   | README.md:124                                        |
| Centralization Q&A                                                             | README.md:355-359                                    |
| NIP-33 not in list                                                             | README.md:25-120 (absent); 33.md:9                   |

## nip-33.astro

| Claim                                                                    | Source           |
| ------------------------------------------------------------------------ | ---------------- |
| Renamed "Addressable events", moved to NIP-01; `final` `mandatory`       | 33.md:4, 7, 9    |
| Not in README list                                                       | README.md:25-120 |
| 30000–39999 addressable by kind+pubkey+d; latest MUST, older MAY discard | 01.md:99         |
| kind 30023 long-form (NIP-23); title tag                                 | 23.md:9, 29      |
| a tag format kind:pubkey:d; replaceable kind:pubkey: trailing colon      | 01.md:81-82      |
| naddr TLV: d, relay, author, kind; empty d for replaceable               | 19.md:37, 46-54  |
| Same timestamp → lowest id (written for "replaceable")                   | 01.md:101        |
| REQ SHOULD return latest                                                 | 01.md:103        |
| NIP-09 a-tag deletes versions up to created_at                           | 09.md:35         |
| Conventions; relays may differ                                           | 01.md:105        |
| NIP-23 clients hide old versions                                         | 23.md:36         |
| Event id/sig, naddr string                                               | computed         |

## nip-11.astro

| Claim                                                                           | Source                                |
| ------------------------------------------------------------------------------- | ------------------------------------- |
| HTTP on same URI as websocket; Accept application/nostr+json; SHOULD return doc | 11.md:9, 11                           |
| Fields list                                                                     | 11.md:13-27                           |
| Any field may be omitted; clients MUST ignore unknown; CORS MUST three headers  | 11.md:29                              |
| name < 30 chars SHOULD                                                          | 11.md:36                              |
| description plain text, double newlines, no length limit                        | 11.md:40                              |
| banner, icon (square recommended)                                               | 11.md:44, 48                          |
| pubkey admin, NIP-17 DMs, no obligation to respond                              | 11.md:59-61                           |
| self MUST 32-byte hex                                                           | 11.md:65                              |
| contact SHOULD be URI, pubkey preferred                                         | 11.md:69                              |
| supported_nips integers; client-side NIPs SHOULD NOT be advertised              | 11.md:73                              |
| software MUST be homepage URL; version format                                   | 11.md:77, 81                          |
| terms_of_service                                                                | 11.md:85                              |
| limitation fields and meanings                                                  | 11.md:92-161                          |
| created_at_lower/upper: no defined semantics                                    | 11.md:157-159                         |
| max_limit clamp typically silent                                                | 11.md:129-133                         |
| fees admission/subscription(period)/publication(kinds); payments_url            | 11.md:163-177                         |
| auth_required true → relay MUST send AUTH immediately; client SHOULD wait       | 42.md:65                              |
| Example doc pubkey/self                                                         | computed (DEMO_SECRET, DEMO_SECRET_B) |

## nip-42.astro

| Claim                                                                                                | Source        |
| ---------------------------------------------------------------------------------------------------- | ------------- |
| Motivation 3 examples                                                                                | 42.md:13-17   |
| AUTH relay/client forms                                                                              | 42.md:23-33   |
| Multiple pubkeys; relays MUST treat all as authenticated                                             | 42.md:35      |
| Client AUTH MUST be answered with OK                                                                 | 42.md:37      |
| kind 22242 ephemeral; should have relay+challenge tags; MUST NOT broadcast; created_at should be now | 42.md:41-52   |
| auth-required / restricted prefixes in OK and CLOSED                                                 | 42.md:54-59   |
| Challenge valid for connection or until next; client MAY auth anytime                                | 42.md:63      |
| auth_required → MUST send AUTH immediately; client SHOULD wait                                       | 42.md:65      |
| REQ flow (Fig.2) incl. CLOSED text                                                                   | 42.md:71-85   |
| AUTH may be sent on connect or before CLOSED; client must store challenge                            | 42.md:87      |
| EOSE "auth" hint (NIP-67), MUST send AUTH before EOSE                                                | 42.md:91      |
| EVENT flow uses OK false auth-required                                                               | 42.md:95-105  |
| Verification: kind, created_at ~10 min (e.g.), challenge, relay URL; normalization / domain enough   | 42.md:109-115 |
| auth-required not among NIP-01's eight prefixes                                                      | 01.md:185     |
| Anatomy id/sig                                                                                       | computed      |

## nip-45.astro (+ NsB1HllOffset)

| Claim                                                                                       | Source                                              |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Motivation: follower count expensive; caching erodes decentralization                       | 45.md:13                                            |
| README title "Counting results" vs file "Event Counts"                                      | README.md:64; 45.md:4                               |
| COUNT verb, filters as REQ, OR'd into one count                                             | 45.md:17-20                                         |
| Response {"count"}; probabilistic; approximate MAY                                          | 45.md:23-28                                         |
| Refuse → MUST CLOSED                                                                        | 45.md:30                                            |
| Fig.1 messages and numbers                                                                  | 45.md:117-150                                       |
| hll hex with count; merging relays                                                          | 45.md:34-40                                         |
| Algorithm steps 1–3                                                                         | 45.md:44-51                                         |
| Relay part only needed for interop                                                          | 45.md:53                                            |
| Client merge = per-register max                                                             | 45.md:55                                            |
| Estimator not described                                                                     | 45.md:57                                            |
| offset steps; 8..23 follows from hex digit + 8                                              | 45.md:61-71                                         |
| Undefined for filters without tag                                                           | 45.md:73                                            |
| Rationale: caching / precompute                                                             | 45.md:77                                            |
| Common filters table                                                                        | 45.md:83-90                                         |
| Attack vector and remedy                                                                    | 45.md:94                                            |
| hll = 256 uint8 → 512 hex                                                                   | 45.md:98                                            |
| Client-side local HLL procedure                                                             | 45.md:102-113                                       |
| Fig.2 "position" assumed 0-based (stated in caption); zeros counted continuing across bytes | interpretation of 45.md:50, 69                      |
| sha256('nostr') char[32]='4' → offset 12                                                    | computed; independently checked with Python hashlib |
