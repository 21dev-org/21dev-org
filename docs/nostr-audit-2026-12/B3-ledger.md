# B3 ledger — NIP-55, 49, 06, 26, 59, 17, 04, 02, 10, 18

Source: nostr-protocol/nips @ 7b2b4633 (scratchpad/nips/NN.md). Status: docs/nostr-nip-status.md.
"computed" = produced by `@/lib/nostr` at build time (or in the browser), not a claim from a NIP.
"derived" = arithmetic / direct consequence of the cited lines.

## nip-59.astro (+ NsB3GiftWrap)

| Claim                                                                                                                                             | Source                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Encapsulates any event; obscures metadata                                                                                                         | 59.md:9-10                                                                                                                    |
| Not a messaging protocol; apps define their own                                                                                                   | 59.md:12                                                                                                                      |
| Uses NIP-44                                                                                                                                       | 59.md:14, 97-100                                                                                                              |
| rumor = unsigned event; leaked → can't be verified, rejected; some deniability                                                                    | 59.md:20, 27-28, 36                                                                                                           |
| seal kind 13: encrypted rumor, signed by author; only public info is signer; no p tag                                                             | 59.md:21-22, 29, 40-42                                                                                                        |
| seal tags MUST be empty; inner MUST be unsigned                                                                                                   | 59.md:56                                                                                                                      |
| gift wrap kind 1059; tags SHOULD include routing (recipient p, NIP-13 PoW); random one-time key                                                   | 59.md:60-73, 30                                                                                                               |
| kind 21059 same structure, ephemeral, relays MUST NOT store; 1059 async (NIP-17), 21059 realtime (live chat, gaming)                              | 59.md:77-95                                                                                                                   |
| Example values (keys, rumor/seal/wrap)                                                                                                            | 59.md:133-191; rumor id recomputed, seal/wrap sig verified, 3 pubkeys from listed privkeys: computed (build throws otherwise) |
| Only rumor created_at canonical; others SHOULD be tweaked; SHOULD be in past (relays drop future)                                                 | 59.md:111-113                                                                                                                 |
| Dates 2023-08-08 / 2023-12-19                                                                                                                     | derived from 1691518405, 1703015180, 1703021488                                                                               |
| Multiple recipients / sender copy: wrap rumor per recipient                                                                                       | 59.md:108-109                                                                                                                 |
| Seal step: conversation key(author priv, recipient pub), sign with author key                                                                     | 59.md:160-162                                                                                                                 |
| Wrap step: ephemeral key, single p tag, sign with random key                                                                                      | 59.md:178-180                                                                                                                 |
| Broadcast to recipient's relays only; delete other events                                                                                         | 59.md:196                                                                                                                     |
| Relays SHOULD guard 1059 with AUTH, serve only to marked recipient; clients should prefer such relays                                             | 59.md:119-124                                                                                                                 |
| Spam: no pubkey reputation; relay may require NIP-42 auth-required; clients SHOULD support auth; AUTH ephemeral → doesn't fully undermine privacy | 59.md:104                                                                                                                     |
| PoW MAY; relays may choose not to store                                                                                                           | 59.md:115-117                                                                                                                 |
| Delete 1059 whose p matches signer of NIP-09/NIP-62 request (SHOULD)                                                                              | 59.md:128-129                                                                                                                 |
| Expiration on both layers: independent random timestamps (SHOULD)                                                                                 | 59.md:126                                                                                                                     |
| GiftWrap note "NIP-17 suggests up to two days"                                                                                                    | 17.md:59                                                                                                                      |
| rumor pubkey MUST equal seal pubkey (note in component)                                                                                           | 17.md:57                                                                                                                      |

## nip-17.astro

| Claim                                                                                                                                                    | Source                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Uses NIP-44 + NIP-59                                                                                                                                     | 17.md:9                             |
| kind 14 DM, kind 15 file, kind 7 reactions by convention                                                                                                 | 17.md:11                            |
| Room = pubkey + p tags; changing p set → new room, clean history                                                                                         | 17.md:15-17                         |
| subject optional, any member changes, newest wins, not needed every message                                                                              | 17.md:19                            |
| Unsigned messages sealed (13) and wrapped (1059) to each receiver and sender individually                                                                | 17.md:23                            |
| wrapper keypair new random per message                                                                                                                   | 17.md:55                            |
| MUST verify seal pubkey == rumor pubkey                                                                                                                  | 17.md:57                            |
| SHOULD randomize created_at up to 2 days in past on seal and wrap                                                                                        | 17.md:59                            |
| Example offsets 97211 s ≈ 1.1 d, 151388 s ≈ 1.75 d                                                                                                       | example values chosen; derived      |
| kind 10050 MUST include relay tags                                                                                                                       | 17.md:63                            |
| Clients MUST only publish to recipient's 10050 relays; no list → not ready, shouldn't try                                                                | 17.md:77                            |
| Relays SHOULD serve 1059 only to p-tagged users (NIP-42 AUTH)                                                                                            | 17.md:81                            |
| Keep 10050 small (1-3) SHOULD; spread to many relays SHOULD                                                                                              | 17.md:83                            |
| 10050 is replaceable (10000-19999)                                                                                                                       | 01.md:97                            |
| kind 14: p tags receivers; content MUST be plain text; id and created_at required; e = direct parent; q MAY                                              | 17.md:116, 134-141                  |
| kind 15 tags (file-type, encryption-algorithm aes-gcm, decryption-key/nonce, x, ox, size, dim, thumbhash, blurhash, thumb, fallback); content = file URL | 17.md:146-181                       |
| Delete: NIP-59 p-tagged deletion; MAY wrap kind 5; SHOULD remove or indicate                                                                             | 17.md:87                            |
| Edit MAY = delete + republish same timestamp                                                                                                             | 17.md:89                            |
| Disappearing MAY via expiration on gift wrap or no self-wrap; SHOULD also on seal                                                                        | 17.md:91                            |
| Benefits list (no public metadata, no group IDs, no moderation, no shared secrets, recoverable, optional FS, public relays, cold storage)                | 17.md:97-104                        |
| Limitation: separate event per receiver; >10 participants use other scheme                                                                               | 17.md:106                           |
| Spam: random keys → no pubkey reputation/WoT; see NIP-59                                                                                                 | 17.md:110                           |
| Relay sees recipient p tag (caveat)                                                                                                                      | 59.md:61, 70, 119-124; 17.md:32, 81 |
| Rumor id computed; seal/wrap placeholders                                                                                                                | computed (eventId)                  |

## nip-04.astro

| Claim                                                                                                                   | Source                                                      |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| unrecommended, deprecated in favor of NIP-17                                                                            | 04.md:1; nostr-nip-status.md:6                              |
| kind 4 = encrypted DM                                                                                                   | 04.md:11                                                    |
| content MUST be base64 AES-256-CBC ciphertext + "?iv=" + base64 IV                                                      | 04.md:13                                                    |
| shared cipher from recipient pubkey + sender privkey                                                                    | 04.md:13                                                    |
| MUST p tag receiver (hex) so relays forward                                                                             | 04.md:15                                                    |
| MAY e tag previous / replied message                                                                                    | 04.md:17                                                    |
| Shared secret = x of shared point, NOT hashed; libsecp256k1 default hashes x,y; custom hashfp                           | 04.md:19                                                    |
| 16-byte random IV                                                                                                       | 04.md:30                                                    |
| Security warning: not state of the art, leaks metadata, don't use for secrets, only with AUTH relays restricting kind 4 | 04.md:51                                                    |
| No MAC in format                                                                                                        | derived from 04.md:13 (format has only ciphertext and iv)   |
| Client warning: don't search/replace npub in content (#[0] + p leaks, mentioned user gets message)                      | 04.md:55                                                    |
| NIP-17 comparison points                                                                                                | 17.md:55, 59, 97; NIP-44 v2 uses HMAC-SHA256 (44.md:23, 62) |

## nip-02.astro (+ NsB3Petname)

| Claim                                                                                                   | Source                  |
| ------------------------------------------------------------------------------------------------------- | ----------------------- |
| kind 3 follow list of p tags, one per followed profile                                                  | 02.md:9                 |
| p = [p, 32-byte hex key, relay (may be ""), petname (may be "" or absent)]                              | 02.md:11                |
| content not used                                                                                        | 02.md:13                |
| New list overwrites; should contain all; relays/clients SHOULD delete past lists                        | 02.md:30                |
| Append new follows to end (SHOULD)                                                                      | 02.md:32                |
| kind 3 replaceable                                                                                      | 01.md:97                |
| Callout "stale list overwrites other devices' follows"                                                  | derived from 02.md:30   |
| Uses: backup, profile discovery/context, relay sharing (censorship resistance)                          | 02.md:36-46             |
| Petname = 4th value; ~/erin/charlie display; resolve one component at a time in previous profile's list | 02.md:50-59             |
| Absolute root ~npub…/, ~name@domain/ when no user / context not relevant                                | 02.md:61-66             |
| Petname chars: ASCII letters, numbers, \_                                                               | 02.md:68                |
| Dave/Charlie pubkeys = NIP-06 vectors; Dave has an empty demo follow list (4th card)                    | 06.md:24, 32; demo data |

## nip-10.astro (+ NsB3Thread)

| Claim                                                                                                        | Source                                                                              |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| kind 1 plaintext note                                                                                        | 10.md:9, 13                                                                         |
| e tags sorted root → direct parent (SHOULD)                                                                  | 10.md:15                                                                            |
| q tag MAY when citing with NIP-21; format                                                                    | 10.md:17-21                                                                         |
| Authors of e and q SHOULD be added as p                                                                      | 10.md:23                                                                            |
| No markdown/HTML (SHOULD NOT)                                                                                | 10.md:25                                                                            |
| kind 1 with e = replies to kind 1; MUST NOT reply to other kinds → NIP-22                                    | 10.md:29                                                                            |
| Marked format; relay SHOULD valid or ""; marker optional, only "reply"/"root"; pubkey optional SHOULD author | 10.md:31-38                                                                         |
| Direct reply to root: single "root" tag                                                                      | 10.md:40-42                                                                         |
| Marked scheme preferred (mentions not confused)                                                              | 10.md:44                                                                            |
| pubkey used by outbox model to find event at author's write relays                                           | 10.md:46                                                                            |
| p rule: all of E's p tags + E's pubkey; example a1,p1,p2,p3; no particular order                             | 10.md:49-54                                                                         |
| Positional deprecated, kept for backward compat; ambiguity reason                                            | 10.md:58-60                                                                         |
| Positional table (0/1/2/many)                                                                                | 10.md:62-84                                                                         |
| Thread ids, nevent                                                                                           | computed (eventId, nip19Encode); Carol pubkey from 06.md:24 (id only, no signature) |

## nip-18.astro

| Claim                                                                                                                                                   | Source                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| kind 6 reposts a kind 1                                                                                                                                 | 18.md:9-10                                                                           |
| content = stringified JSON of reposted note; MAY be empty, not recommended; NIP-70 protected → SHOULD empty                                             | 18.md:12-13                                                                          |
| MUST e tag with id; MUST relay URL as 3rd entry                                                                                                         | 18.md:15-17                                                                          |
| SHOULD p tag with author                                                                                                                                | 18.md:19-20                                                                          |
| No NIP-10 marker on kind 6 e tag                                                                                                                        | 18.md:15-17 (format given has none); NIP-10 markers only for kind 1 replies 10.md:29 |
| Quote: NIP-21 mentions (nevent, note, naddr) → q tags; avoids being pulled as replies; count quotes; q format                                           | 18.md:24-29                                                                          |
| q author SHOULD be p                                                                                                                                    | 10.md:23                                                                             |
| kind 16 generic repost for non-kind-1                                                                                                                   | 18.md:33-35                                                                          |
| k tag SHOULD (stringified kind)                                                                                                                         | 18.md:37-38                                                                          |
| a tag SHOULD for replaceable (kind:pubkey:d-tag)                                                                                                        | 18.md:40-41                                                                          |
| kind 16 example also carries ["e", id, relay] (safe under either reading of whether 18.md:15-17 applies to kind 16; page does not claim it is required) | 18.md:15-17, 33-35                                                                   |
| No a → specific version, content must be full JSON                                                                                                      | 18.md:43-45                                                                          |
| kind 30023 is addressable long-form                                                                                                                     | 23.md:9                                                                              |
| Example events signed                                                                                                                                   | computed (signEvent, DEMO_SECRET / DEMO_SECRET_B); nevent computed                   |

## nip-26.astro (+ NsB3Delegation)

| Claim                                                                                                      | Source                                                |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| unrecommended: "adds unnecessary burden for little gain"; README gives no alternative                      | 26.md:1; nostr-nip-status.md:22                       |
| Delegation lets other keypairs sign; per-client keys, root key in cold storage                             | 26.md:11-13                                           |
| Tag format [delegation, delegator pubkey, conditions, token]                                               | 26.md:17-26                                           |
| Token = 64-byte Schnorr sig of sha256("nostr:delegation:<delegatee>:<conditions>")                         | 26.md:28-34                                           |
| Fields kind (=), created_at (<, >); combine with &; same field repeatable                                  | 26.md:38-49                                           |
| Example kind=0&kind=1&created_at>1675721813                                                                | 26.md:54                                              |
| SHOULD include created_at> now and created_at< not far; unbounded ≈ root key risk                          | 26.md:57-59                                           |
| Valid if conditions satisfied and token verifies with unchanged conditions                                 | 26.md:103                                             |
| Clients display as if published by delegator                                                               | 26.md:105                                             |
| Relays query both pubkey and delegation tag [1] for authors                                                | 26.md:110                                             |
| Relays SHOULD allow delegator to delete delegatee's events                                                 | 26.md:112                                             |
| Multiple kind= conditions combination unspecified (component treats as any-of, says so)                    | absence in 26.md:38-55                                |
| Page token for Fig. 1                                                                                      | computed: schnorrSign(sha256(...), DEMO_SECRET_B)     |
| NIP example token valid                                                                                    | computed: schnorrVerify true (build throws otherwise) |
| NIP example event created_at 1677426298 > its own bound 1677426236                                         | 26.md:88 vs 26.md:94                                  |
| NIP example event id does NOT recompute (verifyEvent idOk false) — so the page does not display that event | computed (probe); not shown on page                   |

## nip-49.astro (+ NsB3Nfkc)

| Claim                                                                       | Source                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Encrypt private key with password                                           | 49.md:10                                                     |
| Password NFKC normalised so it can be entered identically elsewhere         | 49.md:15                                                     |
| NFKC test string U+212B U+2126 U+1E9B U+0323 → U+00C5 U+03A9 U+1E69         | 49.md:83-89 (component uses browser normalize)               |
| LOG_N one byte, power of 2 (18 = 262,144); larger slower/more memory/better | 49.md:17                                                     |
| LOG_N table 16/64MiB/100ms, 18/256MiB, 20/1GiB/2s, 21/2GiB, 22/4GiB         | 49.md:19-25                                                  |
| SALT 16 random bytes; scrypt r=8 p=1; key 32 bytes                          | 49.md:27-31                                                  |
| Symmetric key temporary, zero & discard                                     | 49.md:33                                                     |
| Private key = 32 raw bytes, not hex/bech32                                  | 49.md:41                                                     |
| Key security byte 0x00/0x01/0x02 meanings; = associated data                | 49.md:43-49                                                  |
| 24-byte random nonce; XChaCha20-Poly1305                                    | 49.md:51-58                                                  |
| Version 0x02; concat order                                                  | 49.md:60-69                                                  |
| bech32 'ncryptsec'; 91 bytes before encoding; decryption reverse            | 49.md:71-75                                                  |
| Non-deterministic (random nonce)                                            | 49.md:93                                                     |
| Test vector ncryptsec → password nostr, log_n 16, key 3501…8683             | 49.md:97-103                                                 |
| Field bytes: LOG_N 0x10, security byte 0x00                                 | computed (bech32Decode)                                      |
| ciphertext 48 = 32 + 16-byte Poly1305 tag                                   | derived: 91 − (1+1+16+24+1) = 48; 32-byte plaintext 49.md:41 |
| 16 → 64 MiB in ByteLayout desc                                              | 49.md:21                                                     |
| Why passwords are poor keys; KDF uniform + slow                             | 49.md:110-113                                                |
| scrypt memory hard; cryptographers prefer over argon2                       | 49.md:115                                                    |
| XChaCha20-Poly1305 favoured over AES, used in TLS/OpenSSH, widely available | 49.md:119                                                    |
| Don't publish ncryptsec (amassing helps cracking); zero memory              | 49.md:124-126                                                |

## nip-06.astro (+ NsB3DerivPath)

| Claim                                                                                       | Source                                                                             |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| unrecommended: prefer a single nsec                                                         | 06.md:1; nostr-nip-status.md:8                                                     |
| BIP39 mnemonic → seed                                                                       | 06.md:11                                                                           |
| BIP32 path m/44'/1237'/<account>'/0/0; 1237 = Nostr in SLIP44                               | 06.md:13                                                                           |
| account 0 basic; increment for practically infinite keys; 5-level path, hardened derivation | 06.md:15                                                                           |
| Other clients may use other paths                                                           | 06.md:17                                                                           |
| Test vectors (mnemonic, priv, nsec, pub, npub)                                              | 06.md:21-33; pub/nsec/npub recomputed (build throws otherwise; browser recomputes) |
| account max 2^31−1                                                                          | BIP-32 hardened index range (external, bips.xyz/32), stated as such in caption     |
| "NIP-06 key is an ordinary Nostr key"                                                       | derived: output is a secp256k1 private key (06.md:13, 22-24)                       |

## nip-55.astro

| Claim                                                                                                                  | Source           |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Android signer ↔ client on same device; client never handles key; client may be app or web page                        | 55.md:11         |
| Terminology client / signer / user-pubkey / package name                                                               | 55.md:15-19      |
| All pubkeys hex                                                                                                        | 55.md:21         |
| Three methods: Intents (user approves), Content Resolver (background, remembered only), Web (callbackUrl or clipboard) | 55.md:25-29      |
| Manifest queries nostrsigner scheme                                                                                    | 55.md:33-43      |
| get_public_key → user-pubkey + package; store; SHOULD NOT call again while logged in; address package                  | 55.md:56-59, 160 |
| permissions list (type + optional kind), example                                                                       | 55.md:61-65      |
| Methods table                                                                                                          | 55.md:71-79      |
| current_user, pubkey, id meanings                                                                                      | 55.md:81-83      |
| Intent: payload in URI data, params as extras; package omitted only for get_public_key                                 | 55.md:87-95      |
| Result extras result / id / event / package / rejected                                                                 | 55.md:101-107    |
| resultCode ≠ RESULT_OK = signer failure; reject = RESULT_OK + rejected true                                            | 55.md:109        |
| Multiple events: SINGLE_TOP + CLEAR_TOP flags; signer launchMode singleTop; results array                              | 55.md:123-130    |
| Content Resolver URI content://<package>.<TYPE>; selectionArgs [payload, pubkey, current_user]                         | 55.md:134-142    |
| cursor result column; event column for sign_event                                                                      | 55.md:144        |
| null / rejected conditions; rejected → SHOULD NOT fall back to Intent                                                  | 55.md:144-149    |
| Web URL format; params type/pubkey/callbackUrl/returnType/compressionType; gzip "Signer1"+Base64                       | 55.md:164-176    |
| NIP-46 suggestion; web can't call in background, popup each request                                                    | 55.md:182        |
| Removed: named apps, error codes, security/best-practice lists not in 55.md                                            | —                |
