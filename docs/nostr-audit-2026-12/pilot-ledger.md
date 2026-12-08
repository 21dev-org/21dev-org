# Pilot ledger — NIP-01, NIP-19, NIP-44, NIP-40

Source: nostr-protocol/nips @ 7b2b4633 (local copies in scratchpad/nips/NN.md). Status: docs/nostr-nip-status.md.
"computed" = value produced by `@/lib/nostr` at build time, not a claim from a NIP.

## nip-01.astro (+ NsA1KindClass.astro)

| Claim on page                                                                                                                          | Source                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| One object type: the event                                                                                                             | 01.md:15                                                                                                                     |
| Keypair; signatures, pubkey, encodings per BIP-340 Schnorr secp256k1                                                                   | 01.md:13                                                                                                                     |
| Seven fields id/pubkey/created_at/kind/tags/content/sig; id = 32-byte hex sha256, sig = 64-byte sig of id                              | 01.md:17-29                                                                                                                  |
| id = sha256 of UTF-8 JSON of `[0,pubkey,created_at,kind,tags,content]`                                                                 | 01.md:32-43                                                                                                                  |
| Serialization MUST: no extra whitespace; pubkey lowercase hex; numbers as numbers                                                      | 01.md:37-39, 45-47                                                                                                           |
| Exactly seven escapes in content (\n \" \\ \r \t \b \f), all else verbatim                                                             | 01.md:48-55                                                                                                                  |
| Tag = array of ≥1 strings; first = name/key, second = value; later unnamed                                                             | 01.md:59, 74                                                                                                                 |
| e tag format `["e", id, relay?, author?]`                                                                                              | 01.md:78                                                                                                                     |
| p tag format `["p", pubkey, relay?]`                                                                                                   | 01.md:79                                                                                                                     |
| a tag `kind:pubkey:d` (addressable) / `kind:pubkey:` with trailing colon (replaceable)                                                 | 01.md:80-82                                                                                                                  |
| Single-letter (a–z, A–Z) tags indexed; `#e` filter example; only first value indexed                                                   | 01.md:84                                                                                                                     |
| Kind tells clients how to interpret; each NIP may define kinds; kind:1 defined in NIP-10                                               | 01.md:88; 10.md:9                                                                                                            |
| NIP-01 defines kind 0 user metadata, content = stringified JSON with name/about/picture                                                | 01.md:90-92                                                                                                                  |
| Kind ranges regular / replaceable / ephemeral / addressable (exact ranges in Fig. 2)                                                   | 01.md:96-99 (classification via `kindClass`)                                                                                 |
| Replaceable: latest per pubkey+kind MUST be stored, older MAY be discarded                                                             | 01.md:97                                                                                                                     |
| Addressable: by kind+pubkey+d; latest MUST be stored                                                                                   | 01.md:99                                                                                                                     |
| Same timestamp (replaceable): keep lowest id (lexical)                                                                                 | 01.md:101                                                                                                                    |
| REQ for replaceable SHOULD return only latest                                                                                          | 01.md:103                                                                                                                    |
| Ranges are conventions; relays may differ (Fig. 2 caption)                                                                             | 01.md:105                                                                                                                    |
| kind is integer 0–65535 (input validation)                                                                                             | 01.md:22                                                                                                                     |
| 45–999 and 40000–65535: no convention ("unspecified")                                                                                  | 01.md:96-99 (absence)                                                                                                        |
| NIP-33 renamed "Addressable events", moved to NIP-01                                                                                   | 33.md:4-9                                                                                                                    |
| Relays expose a websocket; clients SHOULD open a single connection per relay                                                           | 01.md:109                                                                                                                    |
| Messages are JSON arrays; client sends EVENT/REQ/CLOSE (3)                                                                             | 01.md:115-119                                                                                                                |
| Relay sends EVENT/OK/EOSE/CLOSED/NOTICE (5)                                                                                            | 01.md:157-163                                                                                                                |
| NOTICE: NIP defines no rules for sending/handling                                                                                      | 01.md:165                                                                                                                    |
| Subscription id: non-empty, max 64 chars, per connection                                                                               | 01.md:121                                                                                                                    |
| Fig. 3 step 2: with limit, last n by created_at, newest first                                                                          | 01.md:151                                                                                                                    |
| Fig. 3 step 3: limit guides; fewer ok, much more avoided                                                                               | 01.md:151                                                                                                                    |
| Fig. 3 step 4: EOSE = end of stored events; subscription stays; limit ignored afterwards                                               | 01.md:151, 153, 161                                                                                                          |
| Fig. 3 step 6: OK MUST answer every EVENT; empty msg allowed when true; prefix: message otherwise                                      | 01.md:168                                                                                                                    |
| Fig. 3 step 7: live events sent to the same websocket                                                                                  | 01.md:137                                                                                                                    |
| Fig. 3 step 8: CLOSE ends the subscription; NIP-01 defines no reply to CLOSE                                                           | 01.md:119, 137 (absence of a reply in 157-186)                                                                               |
| Fig. 3 steps 9-10: CLOSED MUST be sent when REQ refused; example "unsupported: filter contains unknown elements"; also relay-initiated | 01.md:180-181                                                                                                                |
| Same subscription id in a new REQ replaces the old                                                                                     | 01.md:137                                                                                                                    |
| `unsupported:` shown as NIP-01's own CLOSED example, noted as outside the eight                                                        | 01.md:181, 185                                                                                                               |
| Eight standard prefixes (duplicate, pow, blocked, rate-limited, invalid, restricted, mute, error)                                      | 01.md:185                                                                                                                    |
| rate-limited param = ms; absence ≠ retry immediately                                                                                   | 01.md:186                                                                                                                    |
| Filter fields ids/authors/kinds/#x/since/until/limit                                                                                   | 01.md:123-135                                                                                                                |
| since/until inclusive                                                                                                                  | 01.md:131-132, 145                                                                                                           |
| AND within a filter                                                                                                                    | 01.md:147                                                                                                                    |
| OR across filters                                                                                                                      | 01.md:149                                                                                                                    |
| List match semantics (scalar contained / tag overlap)                                                                                  | 01.md:139                                                                                                                    |
| Empty list matches nothing; clients SHOULD NOT send                                                                                    | 01.md:141                                                                                                                    |
| ids/authors/#e/#p MUST be 64-char lowercase hex                                                                                        | 01.md:143                                                                                                                    |
| limit 0: no stored events; still EOSE and keep subscription                                                                            | 01.md:153                                                                                                                    |
| Example values: quoted event id/pubkey, anatomy id/sig                                                                                 | computed (signEvent; demo key = BIP-340 vector #1 secret; quoted event by BIP-340 vector #0 secret 3, pubkey f9308a01…036f9) |

## nip-19.astro (+ NsA1Nip19.astro)

| Claim                                                                   | Source                                        |
| ----------------------------------------------------------------------- | --------------------------------------------- |
| For display, copy-paste, QR, input only; not in core protocol           | 19.md:9                                       |
| Store hex/binary recommended                                            | 19.md:11                                      |
| Avoid confusion between private keys, public keys, ids (all 32 bytes)   | 19.md:15                                      |
| bech32 (not bech32m) with prefixes npub/nsec/note                       | 19.md:15-21                                   |
| Example hex 3bf0c63f…459d → npub180cvv07t…syjh6w6                       | 19.md:23                                      |
| Not in NIP-01 events or filters; clients accept hex and npub for now    | 19.md:25                                      |
| npub MUST NOT be used in NIP-01 events or NIP-05 JSON                   | 19.md:68                                      |
| TLV: T and L 1 byte each (0–255), V of L bytes                          | 19.md:31                                      |
| Prefixes nprofile/nevent/naddr; nrelay deprecated                       | 19.md:33-38                                   |
| TLV 0 special: pubkey / event id / d identifier (empty for replaceable) | 19.md:42-46                                   |
| TLV 1 relay: optional, ASCII, repeatable                                | 19.md:47-49                                   |
| TLV 2 author: naddr required, nevent optional, 32 bytes                 | 19.md:50-52                                   |
| TLV 3 kind: u32 big-endian; naddr required, nevent optional             | 19.md:53-55                                   |
| Fig. 1 bytes of the nprofile vector (pubkey + two relays)               | 19.md:61-64, decoded by bech32Decode/parseTlv |
| Presets npub/nsec vectors                                               | 19.md:59-60                                   |
| Unknown TLVs ignored, not an error                                      | 19.md:69                                      |
| 5000-character limit (SHOULD)                                           | 19.md:70                                      |
| 255-byte per-value limit                                                | consequence of 1-byte L (19.md:31)            |
| Kind input limited to 0–65535                                           | 01.md:22                                      |
| Holding nsec lets anyone sign as you                                    | 01.md:13 (keypair signs events)               |
| nevent/naddr demo values                                                | computed (nip19Encode, DEMO_SECRET)           |
| NIP-21 = `nostr:` URI scheme (link text)                                | 21.md:4, 9                                    |

## nip-44.astro (+ NsA1Nip44Pad.astro)

| Claim                                                                                                           | Source                                      |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Versions 0x00 reserved, 0x01 deprecated/undefined, 0x02 algorithm list                                          | 44.md:19-23                                 |
| MUST be used inside a signed event                                                                              | 44.md:11, 101-102                           |
| Defines no kinds; SHOULD NOT be drop-in for NIP-04                                                              | 44.md:13-15                                 |
| NIP-17 uses NIP-44 (+ NIP-59)                                                                                   | 17.md:9                                     |
| NIP-59 encapsulates any event, obscures most metadata, relies on NIP-44                                         | 59.md:9-14                                  |
| NIP-04 unrecommended, replaced by NIP-17                                                                        | docs/nostr-nip-status.md:6                  |
| ECDH: a·B, unhashed 32-byte x; HKDF-extract sha256 salt "nip44-v2"                                              | 44.md:71-74, 155-160, 254-257               |
| conv(a,B) == conv(b,A)                                                                                          | 44.md:75                                    |
| 32-byte CSPRNG nonce; not from content; never reuse                                                             | 44.md:76-80                                 |
| HKDF-expand PRK=conv, info=nonce, L=76 → chacha_key 0..32, chacha_nonce 32..44, hmac_key 44..76                 | 44.md:81-84                                 |
| Pad, ChaCha20 (counter 0), MAC = HMAC-SHA256(hmac_key, nonce‖ct), base64(version‖nonce‖ct‖mac)                  | 44.md:85-99, 152-154, 250-252, 274          |
| MAC before signing; outer sig authenticates payload                                                             | 44.md:55-57                                 |
| Relay sees pubkey/created_at/approx length/IP                                                                   | 44.md:43-45                                 |
| Verify sig before decrypt; pubkey valid non-zero point                                                          | 44.md:106-108                               |
| Constant-time MAC compare; stop on mismatch                                                                     | 44.md:123-125                               |
| Unpad checks length and padding                                                                                 | 44.md:128-133                               |
| '#' prefix and unknown version → "version not supported"                                                        | 44.md:110-116, 238-244                      |
| Min 132 base64 chars, 99 decoded bytes                                                                          | 44.md:117-118                               |
| Fig. 2 bytes = test vector payload (sec1=1, sec2=2, nonce=1, plaintext "a"); 99 bytes / 132 chars; 1+32+34+32   | 44.md:307-315; base64-decoded at build      |
| Plaintext 1..2^32−1 bytes                                                                                       | 44.md:87, 166-167                           |
| Prefix u16 below 65536; 6 bytes (00 00 + u32) at ≥ 65536; zero first 2 bytes = extended                         | 44.md:89-92, 168                            |
| calc_padded_len rules (≤32 → 32; chunk 32 up to 256; else next_power/8)                                         | 44.md:189-198                               |
| 65535 → 65536, 65536 → 65536 (prefix 6), 65537 → 81920                                                          | 44.md:343-351                               |
| Fixed overhead 65 bytes; raw payload 99..65603 (small), 65607..4294967367 (large)                               | 44.md:229-235 (calculator reproduces these) |
| Design choices table (ChaCha vs AES / XChaCha, HMAC vs Poly1305, SHA-256 vs SHA3/BLAKE, padding vs padmé)       | 44.md:58-65                                 |
| Limitations: no deniability, forward secrecy, post-compromise, post-quantum; IP/date/size leaks; no attachments | 44.md:39-46                                 |
| High-risk users: specialized E2EE, nostr only for contacts                                                      | 44.md:33-35                                 |
| Calculator cross-checked against the Python pseudocode for 29 lengths (identical)                               | scratchpad/ns/padcheck.mjs                  |

## nip-40.astro

| Claim                                                                         | Source                               |
| ----------------------------------------------------------------------------- | ------------------------------------ |
| One tag `expiration`, required Unix seconds value                             | 40.md:9, 13-17                       |
| Same format as created_at                                                     | 40.md:34                             |
| No kind restriction; ephemeral mentioned                                      | 40.md:9, 49 (absence of restriction) |
| Clients SHOULD check supported_nips; SHOULD NOT send to non-supporting relays | 40.md:39; 11.md:22                   |
| Clients SHOULD ignore expired events                                          | 40.md:41                             |
| Relays MAY not delete immediately / MAY persist indefinitely                  | 40.md:46                             |
| Relays SHOULD NOT send expired events                                         | 40.md:47                             |
| Relays SHOULD drop events already expired on publish (used in figure caption) | 40.md:48                             |
| Expiration doesn't affect ephemeral events (kind 20000–29999)                 | 40.md:49; 01.md:98                   |
| Use cases: temporary announcements, limited-time offers                       | 40.md:54-55                          |
| Publicly downloadable; not a security feature                                 | 40.md:57-59                          |
| Tag is covered by id hash and signature                                       | 01.md:28, 32-43                      |
| Example times 1767225600 / 1767312000                                         | computed (createdAt default, +86400) |

## Old content removed (no source at nips@7b2b4633)

- nip-01: kind table entries 2 "Recommend Relay", 4 "Encrypted DM", 5 deletion, 7 reaction; `t` tag row; "clients must verify every event / cannot trust relays" callout; fake `npub1...` in pubkey field of examples; "core principle" callout.
- nip-19: "Bech32 advantages" claims, "best practices / avoid" lists, code samples, usage comparison (no NIP-19 source).
- nip-44: XChaCha20-Poly1305, 24-byte nonce, Poly1305, "fixed-length padding", "NIP-44 is the replacement for NIP-04" (all contradict 44.md:13-15, 23, 58-62); code samples.
- nip-40: "privacy-sensitive content" use case (contradicts 40.md:57-59), polls/questionnaires, temporary messages, UI display advice, "cannot extend" note, nostr-tools references, implementation code.
