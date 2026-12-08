# B4 ledger — claim → NN.md:line (nips@7b2b4633)

All example ids/pubkeys/sigs computed at build time with `@/lib/nostr` (`DEMO_SECRET` = A, `DEMO_SECRET_B` = B). Relays/URLs use example.com.

## nip-22

- kind 1111, plaintext content (no HTML/Markdown) → 22.md:11
- always scoped to a root event or an I-tag → 22.md:9
- root uses uppercase (K, E, A, I), parent lowercase (k, e, a, i), both MUST → 22.md:13-14
- MUST point to authors when available: P root, p parent → 22.md:16-17
- tag shapes `["E", id, relay/web hint, pubkey-if-E]`, `["P", pubkey, relay]` → 22.md:25,30,33,38
- K and k MUST be present → 22.md:44
- I/i for hashtags, geohashes, URLs, external ids; uppercase same values, relates to root → 22.md:46-49
- values for i/k listed in NIP-73 → 22.md:48
- q tags MAY when citing events via NIP-21; format → 22.md:51-54
- p tags SHOULD when mentioning pubkeys → 22.md:57
- top-level comment on 30023: A/K/P + a/e/k/p, parent same as root; extra `e` when parent replaceable/addressable → 22.md:61-86 (77-78)
- NIP-94 file comment uses E with pubkey 4th slot, K/k 1063 → 22.md:88-110
- reply to a comment: k = 1111, e = parent comment, p = its author, root unchanged → 22.md:112-133
- URL comment: I/i url, K/k "web", no P/p → 22.md:135-154
- reply under external root (podcast example) → 22.md:178-198 (page uses example.com URL with same structure)
- NIP-23 replies MUST use kind 1111 → 23.md:68
- NIP-22 examples cover NIP-94 file, URL, podcast → 22.md:88,135,156

## nip-25

- kind 7; content MUST include user content indicating value (conventionally +, -, emoji) → 25.md:10-12
- "+" or "" MUST be like/upvote; "-" MUST be dislike/downvote → 25.md:14-15
- emoji / NIP-30 custom emoji SHOULD NOT be like/dislike; clients MAY display → 25.md:17-18
- e tag MUST (id of reacted event), SHOULD have relay hint; extra e not recommended, target last → 25.md:23
- p SHOULD (pubkey of reacted event); extra p not recommended, target last → 25.md:25
- addressable target: a SHOULD with e, value kind:pubkey:d → 25.md:27
- e and a SHOULD include relay and pubkey hints; p SHOULD include relay hint → 25.md:29
- k MAY (stringified kind) → 25.md:31
- tag order e, p, k and e = [id, hint, pubkey] from example code → 25.md:36-41
- non-nostr target MUST be kind 17 with NIP-73 k + i → 25.md:51; website example ⭐ k web / i url → 25.md:53-63; podcast example → 25.md:65-77 (3rd-slot URL hints omitted on page, said so)
- custom emoji reaction: :shortcode: in content, emoji tag, render as emoji → 25.md:85-98; only one shortcode, one emoji tag → 25.md:100
- shortcode charset alnum/-/\_ (Fig. 2 "invalid shortcode") → 30.md:17

## nip-27

- applies to any event with readable content, e.g. kinds 1 and 30023 → 27.md:9
- mentions via NIP-21 codes (nostr:nprofile1…) in middle of content → 27.md:11
- tags (NIP-18 q, format) optional; add to notify / to be recognized as reply → 27.md:13; q format → 18.md:29
- reader client free to augment: link, preview; internal / NIP-21 / web-client links → 27.md:15
- autocomplete @ flow: "hello @mat", highlighted @name, content is nostr:nprofile + p tag → 27.md:21-42
- alternatively nostr:npub1 → 27.md:44
- reader parses, decodes, extracts pubkey (+relay hints), fetches profile from internal DB or relays, replaces with @name linking internal profile page → 27.md:46
- not all clients must follow; clients without autocomplete let users paste NIP-19 then prefix nostr: → 27.md:50
- nevent paste → nostr:nevent, preview or nothing → 27.md:51
- kind-1-only client seeing kind 30023 naddr may link to a web app → 27.md:52
- NIP-18: nevent/note/naddr mentions must be converted into q tags (stated alongside 27's optional) → 18.md:24-25; q authors SHOULD be p-tagged → 10.md:23
- omit p to not notify; omit e to keep out of replies (page notes 27.md says e, Fig. 1 uses q) → 27.md:53-54

## nip-23

- kind 30023 addressable, articles / blog posts → 23.md:9
- kind 30024 deprecated drafts (NIP-04 self-encrypted); use NIP-37 → 23.md:11
- social kind-1 clients not expected to implement → 23.md:13
- content Markdown; MUST NOT hard line-break; MUST NOT support HTML → 23.md:17-21
- created_at = last update; t for hashtags → 23.md:25
- title / image / summary / published_at (stringified unix seconds, first publish), all optional → 23.md:27-32
- d tag identifier, editable; publish/read from relays that implement it, else hide old versions → 23.md:36
- link with NIP-19 naddr + a tag → 23.md:40
- references per NIP-27 (nostr: links, optional tags) → 23.md:44; 23.md example uses e and a tags → 23.md:58-59
- replies MUST use NIP-22 kind 1111 → 23.md:68
- naddr TLV: 0 = d identifier, 1 = relay (ascii), 2 = author 32 bytes, 3 = kind u32 BE → 19.md:37,46,48,51,54
- nevent for regular events (quoted kind 1) per brief; addressable coordinate kind:pubkey:d → 01.md:81,99

## nip-30

- kinds 0, 1, 1111, 7, 30315; emoji tag form [emoji, shortcode, url, set-address] → 30.md:9-12
- shortcode MUST be alnum, hyphen, underscore → 30.md:17
- image-url → 30.md:18; optional set address kind:pubkey:d to kind 30030 (NIP-51) → 30.md:19
- clients should emojify :shortcode: for each emoji tag → 30.md:21 (page: images only come from tags, so untagged shortcodes stay as text — stated as inference)
- clients may let users add :shortcode: and tags → 30.md:23
- kind 0: name and about emojified → 30.md:27; kind 1 content → 30.md:43; kind 1111 content → 30.md:61; kind 7 content → 30.md:77
- kind 30315 status content may include NIP-30 custom emoji → 38.md:51
- kind 7 custom emoji reaction (one shortcode, one emoji tag) → 25.md:85-100

## nip-36

- content-warning tag: content needs approval to be shown; clients can hide until user acts → 36.md:9-10
- l/L MAY be used per NIP-32 with content-warning or other namespace → 36.md:12-13
- single option: reason, optional → 36.md:17-21
- example tags (t, L content-warning, l reason, L social.nos.ontology, l NS-nud, content-warning) → 36.md:30-36
- l mark must match an L (Fig. 1 note) → 32.md:31-32
- L/l are indexable tags (for #l/#L filters) → 32.md:9; single-letter indexing → 01.md:84,130

## nip-38

- kind 30315 User Status, optionally expiring addressable event; d = status type → 38.md:16
- examples general + r; music + r + expiration → 38.md:20-41
- two types general / music; music expiry should be when track stops → 38.md:43-45
- other types allowed, not defined → 38.md:47
- MAY include r, p, e, a → 38.md:49
- content MAY include emoji / NIP-30; empty string → client should clear → 38.md:51
- clients MAY display next to username on posts/profiles → 38.md:55
- use cases (calendar, nests, music streaming, podcasts, system media player) → 38.md:59-63
- expired → clients SHOULD ignore; relays SHOULD NOT send → 40.md:41,47
- new status replaces same d (addressable) → 01.md:99

## nip-51

- lists of references, public or private → 51.md:9
- public in tags; private = JSON array like tags, stringified, NIP-44 encrypted with author's own keys, in content; NIP-04 earlier/deprecated; detect via "iv" → 51.md:11
- append new items to end (chronological) → 51.md:13
- standard lists = normal replaceable events, one per kind; special meaning → 51.md:19
- standard list table (27 rows: kind, name, expected tags) → 51.md:25-51 (extracted by script, kinds and tag names cross-checked)
- sets: multiple per kind, each MUST have distinct d; optional title, image, description → 51.md:55-59
- sets table (16 rows) → 51.md:63-78; 30004/30005/30006 all "Curation sets" → 51.md:66-68; 30007 d MUST be kind string → 51.md:69; 30029 description SHOULD say what it mutes → 51.md:72
- deprecated: 30000 d=mute → 10000; 30001 pin/bookmark/communities → 10001/10003/10004 → 51.md:84-89
- mute list tag kinds p, t, word (lowercase), e (threads) → 51.md:26; bookmark set e (kind 1) + a (kind 30023) → 51.md:65
- NIP-44 not implemented in site lib → content left empty and said so (no fake ciphertext)

## nip-32

- two indexable tags L (namespace), l (label) + kind 1985; uses (distributed moderation, collection mgmt, license, classification) → 32.md:9-14
- L any string, SHOULD be unambiguous (ISO / reverse domain) → 32.md:19-20; L RECOMMENDED; ugc MAY → 32.md:22-23
- L starting with # associates target with label value (standard tags) → 32.md:25-26
- l with L: MUST include matching mark; no L: SHOULD still include mark; none → ugc implied → 32.md:31-33
- kind 1985 MUST include one or more of e, p, a, r, t targets; relay hint SHOULD with e/p → 32.md:38-41
- labels short; longer explanation in content → 32.md:46-47
- self-reporting: L/l MAY on other kinds, label refers to event itself → 32.md:52-53
- examples: #t permies with p targets → 32.md:58-71; com.example.ontology VI-hum → 32.md:73-86; nip28.moderation approve with kind 40 e → 32.md:88-100; license MIT → 32.md:102-114; ISO-3166-2 IT-MI → 32.md:116-129; ISO-639-1 en → 32.md:131-143
- bulk labels: NIP-09 deletion + replacement; not replaceable because hard to define d; SHOULD single namespace → 32.md:148-151
- reuse existing vocabularies; reverse domain encouraged; namespaces open, not proprietary → 32.md:153-157
- fully qualified labels; if so all labels SHOULD include namespace → 32.md:159-163
- heuristic: labels vs values ("John Doe", "3.18743") → 32.md:165-168

## nip-56

- kind 1984 report; objectionable is subjective; agents act as they see fit → 56.md:9-12
- content MAY contain extra info → 56.md:14-15
- p MUST (reported user) → 56.md:20-21; e MUST when reporting a note → 56.md:23
- report type MUST be 3rd entry of e, p or x → 56.md:25-26; types list → 56.md:28-34
- impersonation only meaningful for profile reports → 56.md:36
- x SHOULD be blob hash; with x, client MUST include e of event containing blob; MAY server tag → 56.md:38
- L/l MAY per NIP-32 → 56.md:40-41
- examples: p nudity + L/l → 56.md:46-57; e illegal + p → 56.md:59-69; impersonation with nostr: victim in content → 56.md:71-80; x/e malware + server (no p in original; page adds p per 56.md:20 and says so) → 56.md:82-93
- clients can use friends' reports; 3+ friends nudity → blur option → 56.md:98-100
- relays: automatic moderation not recommended (gameable); admins may use trusted moderators' reports → 56.md:106-108
