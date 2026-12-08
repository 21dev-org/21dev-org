# B5 ledger — claim → NN.md:line (nips@7b2b4633)

All example ids/pubkeys/sigs are computed at build time with `@/lib/nostr` (`DEMO_SECRET` = A signs every NsEventAnatomy; `DEMO_SECRET_B` = B for referenced authors / second parties). All URLs and relays use example.com / example.org; nothing is fetched or loaded.

## nip-84

- kind 9802 highlight, signals valuable content → 84.md:9
- content = highlighted portion → 84.md:12; may be empty for non-text media (NIP-94 audio/video) → 84.md:14
- events SHOULD tag the source; a/e for nostr events, i for NIP-73 structured sources, r for anything else (URL or text) → 84.md:17-21
- clients MAY include one or more p tags of original authors; role MAY be last value; author/editor examples → 84.md:24-27, 32-34
- useful for non-nostr content; pubkey via prompting user or `<link rel="me" href="nostr:nprofile1...">` → 84.md:24-26
- context tag MAY, when highlight is subset of a paragraph → 84.md:41-42
- comment tag → quote highlight; SHOULD render like quote repost with highlight as quoted note → 84.md:45
- motivation: avoid highlight + kind 1 pair appearing in succession → 84.md:47
- p mentions MUST have `mention` attribute → 84.md:49
- r urls from the comment MUST have `mention`; source url MUST have `source` → 84.md:51
- position of source/mention attribute not fixed by NIP (page states it chose last slot, matching p role) → 84.md:26-27 (role last) / 84.md:49-51 (no position)
- kind 30023 = long-form (link only) → 23.md (page link)

## nip-29

- closed set of writers; can be public for reading or not → 29.md:9
- group id = random string of any length → 29.md:11
- no way to create a group; relays create rules around ids, usually when asked by users → 29.md:13
- group normally belongs to one relay; can move or fork with same id → 29.md:15
- naddr to kind 39000, pubkey = relay self, d = group id, relay hint → 29.md:49; `?invite=<code>` suffix, bech32 charset has no `?`, ignore suffix → 29.md:51-57 (naddr string computed with nip19Encode; relay self = DEMO_SECRET pubkey, stated)
- `self` = relay's own pubkey in NIP-11 → 11.md:20,65
- relay-generated events are addressable, signed by relay keypair, group id as d → 29.md:45
- user events MUST have h tag → 29.md:61; any kind accepted with h, per their own NIPs → 29.md:107
- metadata events use d not h, MUST be created by relay master key (NIP-11 self), single instance each, reflect latest state → 29.md:180; relays shouldn't accept 39000 signed by others → 29.md:184; one 39000 per relay when forked → 29.md:186
- kinds 39000 metadata / 39001 admins (p + roles) / 39002 members (may not publish / subset) / 39003 roles (role, name, optional description) / 39004 livekit participants (participant tags) / 39005 pinned (e/a, display order) → 29.md:182-315 (182,214-229,232-236,253-267,275-281,296-298)
- name/picture/banner/about display; private/restricted/hidden/closed semantics (Fig. 2 NsB5GroupAccess) → 29.md:206-210
- supported_kinds stringified; absent = all; empty = none (AV-only) → 29.md:212
- closed: join requests not honored unless invite code → 29.md:387 (Fig. 2 join row)
- relay may add immediately or defer to admin → 29.md:387
- livekit tag; token endpoint `/.well-known/nip29/livekit/<group-id>` with NIP-98-style Authorization, kind 27235 → 29.md:89-93, 211
- moderation events range kinds 9000-9020 (optional) → 29.md:148; eight defined: 9000 put-user (p + optional roles), 9001 remove-user, 9002 edit-metadata, 9005 delete-event (e), 9007 create-group, 9008 delete-group, 9009 create-invite (code), 9010 update-pin-list (e/a) → 29.md:165-174
- moderation sent by relay master key or admins; relays check capability by role and policy → 29.md:146,150
- state reconstructable from canonical sequence → 29.md:176
- user events: join 9021 with h + optional code; leave 9022 → 29.md:113-142
- code used with 9009 create-invite to preauthorize → 29.md:128
- join: MUST reject if user not added; error SHOULD say final/pending/other (payment); already member → `duplicate:` → 29.md:115 (SeqFlow step 4 note; ordering 9000-before-OK flagged as the figure's arrangement)
- leave → relay automatically issues 9001 → 29.md:132
- kind 9 chat message → C7.md:9; kind 11 thread → 7D.md:9 (supported_kinds example values)
- rejection prefix `restricted:` is NIP-01 standard prefix (page says "例如") → 01.md OK prefixes (see nip-01 page)
- membership = latest of 9000/9001; none → not member → 29.md:383
- previous tag: first 8 chars (4 bytes) of events in last 50 seen in relay, excluding own; any number; recommended ≥3 and relays enforce → 29.md:65; example → 29.md:72
- relays expected to reject references not in DB; clients should check → 29.md:67
- late publication prevention unless receiving moved/forked group → 29.md:77
- migration by copying events to relay that agrees to same rules/admins → 29.md:23
- fork: different relay, same id, different rules/admins; forks are a feature; own 39000/39001/history → 29.md:29-31
- detection: SHOULD periodically, MUST if primary relay offline, check kind 10009 of admins and trusted friends; SHOULD notify user → 29.md:35-37; kind 10009 simple groups in NIP-51 → 51.md:35, 29.md:391
- replica SHOULD; replica need not enforce rules → 29.md:41
- subgroups: parent tag (at most one), ordered child tags, set via 9002, MUST reject cycles and nonexistent parent, no inheritance of membership/admin → 29.md:319, 347-355, 375; NIP-11 `"nip29": {"subgroups": true}` SHOULD → 29.md:336-342
- 39002 regenerated after membership change: caption says "應…（若它有公開成員名單）" → 29.md:180 (should reflect latest state), 234
- removed from old page (no source): `<host>'<group-id>` format, `a-z0-9-_` charset, `_` default group id

## nip-28

- unrecommended, try NIP-29 → 28.md:1, 9; docs/nostr-nip-status.md (NIP-28 row: "try NIP-29 instead", no reason given — page says so)
- kinds 40 create / 41 metadata / 42 message / 43 hide / 44 mute → 28.md:13-19
- client-centric moderation, no extra requirements on relays → 28.md:21
- kind 40 content SHOULD include name/about/picture/relays → 28.md:27; example content (picture URL swapped to example.com) → 28.md:31
- kind 41 updates metadata without changing channel id; only most recent per e tag value MAY be available → 28.md:41
- clients SHOULD ignore kind 41 from pubkeys other than kind 40 author → 28.md:43
- metadata fields name/about/picture/relays → 28.md:47-50
- kind 41 uses NIP-10 marked e tag (root) → 28.md:54, 62; t tag category → 28.md:56, 63-65
- kind 42: SHOULD use NIP-10 marked e tags (recommend relay, root/reply), SHOULD append p tags to replies → 28.md:76-78
- root message: single e root → kind 40 id → 28.md:85; reply: e root (40), e reply (42), p → 28.md:96-98 (Fig. 1; referenced events signed with DEMO_SECRET_B at build)
- kind 43: e → kind 42 id, content may include reason → 28.md:110, 121; SHOULD hide for that user; MAY hide for other users → 28.md:112-114; example of three users hiding → 28.md:116
- kind 44: p tag, content may include reason → 28.md:130, 139; SHOULD hide that pubkey's 42s for that user; MAY for others → 28.md:132-134
- relay recommendations: SHOULD use metadata relay URLs; MAY use any relay (backup example) → 28.md:146-148
- removed: old page's claims not in 28.md (none kept beyond the above)

## nip-72

- unrecommended, try NIP-29 → 72.md:1, 9; docs/nostr-nip-status.md
- kind 34550 defines community + moderators; posts tag community a; moderators issue 4550 → 72.md:11
- 72.md calls 34550 "replaceable" (72.md:11) but 30000–39999 is addressable per NIP-01 kind ranges → page states both
- 34550 SHOULD include fields defining community and moderators; relay tags MAY; d MAY double as name; name SHOULD be displayed → 72.md:15
- tags d/name/description/image, p moderator (4th slot), relay markers author/requests/approvals/none → 72.md:22-38 (image omitted, stated in caption)
- posts SHOULD be NIP-22 kind 1111, A always community → 72.md:46
- top-level: upper+lower both refer to community (A/a, P/p community author, K/k 34550) → 72.md:50-61
- nested replies: uppercase community, lowercase parent (e, p, k ~1111) → 72.md:70-84
- kind 1 legacy: MAY query, SHOULD NOT post → 72.md:93
- anyone may approve; clients MAY choose; SHOULD at least use community moderators' → 72.md:97
- approval MUST: one or more community a, e or a to post, p of post author (notifications); community a starts with 34550 → 72.md:99
- SHOULD: JSON-stringified post in content, k tag → 72.md:101
- moderators MAY request deletion of approval via NIP-09 → 72.md:103
- multiple moderators recommended; rotation requires new approvals or community restarts; owner may copy/re-sign → 72.md:120
- replaceable approvals: e = each change, a = author may change freely, both = show original and updated → 72.md:124-126
- e-approval content MUST have specific version → 72.md:128
- non-34550 a tags evaluated as posts to approve for all 34550 a tags → 72.md:130
- cross-posting: MAY via NIP-18 kind 6/16 with a tags; content MUST be original event → 72.md:134
- Fig. 3 SeqFlow filters are illustrative (caption says NIP-72 does not specify queries); "requests" relay → 72.md:36
- examples: post (kind 1111 by DEMO_SECRET_B) and approval content computed at build

## nip-92

- media attached by URL in content + matching imeta tag → 92.md:7
- imeta MAY add info; each SHOULD match URL in content; clients MAY replace with rich previews → 92.md:9
- variadic, space-delimited key/value → 92.md:11
- MUST url + at least one other field; MAY include any NIP-94 field; SHOULD be one imeta per URL → 92.md:12-13
- example fields m/blurhash/dim/alt/x/fallback (repeated) → 92.md:24-31 (blurhash and x omitted on page, stated; URLs replaced by example.com)
- upload: MAY include metadata after upload → 92.md:39-40; pasting URLs: MAY download and add metadata → 92.md:42-43
- MAY ignore imeta not matching content URL → 92.md:45
- kind 0 MAY carry imeta for picture/banner → 92.md:49; match only when url exactly equal; non-matching SHOULD be ignored → 92.md:51; example → 92.md:53-76
- SHOULD try fallback URLs when primary fails → 92.md:78
- new kind 0 SHOULD carry over unchanged imeta, drop unused → 92.md:80
- Fig. 2 NsB5Imeta rules: 92.md:9,11,12-13,45; NIP-94 field list 94.md:15-29; `m` lowercase → 94.md:16; dim `<width>x<height>` → 94.md:20; NIP-71 duration example → 71.md:48
- Fig. 2 multiple-url note: info only ("NIP-92 examples have one url each"; fallback for other sources → 94.md:28)
- callout: imeta field names from NIP-94; kind 1063 standalone → 92.md:13, 94.md:13

## nip-94

- purpose: organize/classify shared files so relays can filter; filesharing clients; not expected in social (kind 1) or longform (30023) clients → 94.md:9
- kind 1063, content = description/caption, tags → 94.md:13, 49
- tag list url/m/x/ox/size/dim/magnet/i/blurhash/thumb/image/summary/alt/fallback/service → 94.md:15-29; thumb/image carry optional SHA-256 in example → 94.md:44-45
- m MUST be MIME format, should be lowercase → 94.md:16
- x = SHA-256 hex of file → 94.md:17 (Fig. 1 value computed at build from the demo file; Fig. 2 NsB5FileHash recomputes in browser)
- ox = SHA-256 of original before upload-server transformations → 94.md:18; equal to x when untransformed → follows from 94.md:17-18 (also 96.md:182)
- size bytes → 94.md:19; dim `<width>x<height>` → 94.md:20
- URL ending in hash mirrors NIP-96 response format → 96.md:162 (page says NIP-94 doesn't prescribe URL shape)
- use cases: indexing relay (torrents), pinterest-like, configs & software updates → 94.md:56-58
- imeta may use any NIP-94 field → 92.md:13

## nip-96

- unrecommended, deprecated in favor of NIP-B7 → 96.md:1, 9; status table "replaced by Blossom" → docs/nostr-nip-status.md (NIP-96 row)
- Blossom: SHA-256-addressed servers; clients SHOULD fetch kind 10063 server lists → B7.md:11; hex-ending URL unavailable → look up same hash on other servers → B7.md:28-30; SHOULD verify sha256 matches → B7.md:32 (B7 linked on GitHub at pinned commit; no site page)
- REST API for HTTP file storage → 96.md:13-14; no nostr events/websockets, server needn't know relays → 96.md:16-18
- /.well-known/nostr/nip96.json with api_url (required; upload+delete, downloads if no download_url), download_url, delegated_to_url (relays only; api_url empty, others absent), supported_nips, tos_url, content_types, plans (free only standardized; is_nip98_required default true; max_byte_size; file_expiration days, 0 none) → 96.md:22-70, 76-80
- auth: NIP-98 Authorization header, optional payload = base64 SHA-256 of file (not whole body) → 96.md:91; NIP-98 says hex of request body → 98.md:46; header `Nostr` scheme, base64 event, kind 27235 → 98.md:15, 54 (page states the inconsistency)
- upload POST $api_url multipart, AUTH; fields file (REQUIRED), caption/alt (RECOMMENDED), expiration, size, media_type avatar/banner, content_type, no_transform → 96.md:95-108
- server MUST link uploader pubkey as owner → 96.md:116
- no_transform for replication; clients should check hash in response → 96.md:118
- response codes 200/201/202/413/400/403/402 (402 flow undefined) → 96.md:122-128
- nip94_event NIP-94 format without id/pubkey/created_at/sig; required url and ox; optional x, m, dim → 96.md:140-173
- ox==x when no transformation; server MUST link to original hash; used for download/delete → 96.md:182
- client may publish NIP-94 event, or just share URL, or build imeta → 96.md:185-189
- delayed processing: MUST serve original until done; processing_url 200 + percentage; done → 201 → 96.md:195-216
- transformations; original hash identifies file → 96.md:221-222
- download GET $api_url/<sha256>(.ext); MUST respond at standard url; original hash; ext required for servers, optional for clients → 96.md:226-238
- resizing ?w= ; unsupported params → original → 96.md:244-256
- DELETE $api_url/<sha256>(.ext) AUTH; original hash; ext optional; should reject non-uploader with 403; shared file → remove pubkey from owners → 96.md:260-271; success JSON → 96.md:275-279
- listing GET $api_url?page=x&count=y AUTH, files = NIP-94 events → 96.md:284-314
- kind 10096 replaceable, server tags → 96.md:325-337 (Fig. 2; example.com URLs)

## nip-71

- video events, externally hosted, for video-specific clients (Netflix/YouTube/TikTok-like) vs kind 1 with video → 71.md:9-11
- normal vs short: viewing experience (landscape vs portrait); stylistic, not size → 71.md:15-17
- kind 21 normal, 22 short, regular events → 71.md:21
- addressable 34235 normal, 34236 short; same format + d; uses: metadata corrections, legacy ids, URL migration → 71.md:27-35
- content = summary/description → 71.md:37
- primary source of video info = imeta (NIP-92) → 71.md:39; each imeta = variant by dim & m, also audio tracks → 71.md:41
- clients should prefer separate audio tracks for smooth switching; ov = original language → 71.md:43-44
- duration (recommended, seconds float), bitrate (recommended, bits/sec), waveform (optional, audio, ints, <100 values) → 71.md:48-50
- imeta example fields dim/url/m/image/fallback/service nip96/bitrate/duration; HLS m application/x-mpegURL; audio l en ISO-639-1 ov → 71.md:54-104 (x omitted on page, stated; URLs replaced by example.com)
- url and fallback weighted equally → 71.md:108; image preview same resolution, repeatable as fallback → 71.md:110; service nip96 lets clients search author's NIP-96 server list by hash → 71.md:112
- d required for 34235/34236 → 71.md:115
- title required; published_at first publication, stringified unix seconds; text-track (WebVTT link); content-warning; alt; segment HH:MM:SS.sss start/end/title/thumbnail; t; p (pubkey + optional relay); r → 71.md:118-126
- origin tag format → 71.md:129, 211
- contradictions noted on page: duration as imeta property (71.md:48) vs top-level tag in example (71.md:207); text-track WebVTT link (71.md:120) vs "<encoded kind 6000 event>" (71.md:156)
- referencing addressable video a 34235:/34236: → 71.md:231-232

## nip-53

- kind 30311 addressable live streaming event; tags advertise content and participants → 53.md:13
- p tag SHOULD have displayable role marker (Host/Speaker/Participant); relay may be empty; event constantly updated → 53.md:15
- tags d/title/summary/image/t/streaming/recording (after activity)/starts/ends/status planned|live|ended/current_participants/total_participants/p/relays/pinned → 53.md:23-39
- distinct d per activity; all other tags optional → 53.md:46
- providers SHOULD keep participant list small (<1000), choose who's named; clients not expect comprehensive → 53.md:48
- after end: delete or update to summarize + recording → 53.md:48
- clients subscribe; MAY display roles and access points → 53.md:50
- management clients constantly update; MAY consider live >1h without update as ended; starts/ends SHOULD be updated on status change → 53.md:52 (Fig. 3 NsB5LiveStale, threshold ≥60 min)
- MUST link with NIP-19 naddr along with a tag → 53.md:54
- proof: 5th term of p, signed SHA-256 of complete a tag (kind:pubkey:dTag) by p's private key, hex → 53.md:58 (computed at build with schnorrSign over sha256Sync(utf8(aTag)); signature scheme not named in 53.md — page says it uses BIP-340)
- MAY only display with proof, or MAY display as "invited" → 53.md:60
- motivation: malicious owners adding large accounts to lure followers → 53.md:62
- kind 1311 live chat; MUST include a of activity; e = direct parent being replied to → 53.md:66; example → 53.md:70-76
- q tags MAY when citing via NIP-21 → 53.md:79-83
- pin via pinned tags in 30311 → 53.md:85
- meeting spaces: one or more rooms → 53.md:131
- 30312 tags: d, room, summary, image, status open/private/closed, service, endpoint, t, p (≥1 provider), relays → 53.md:135-153; MUST open/private/closed, closed = not in operation; MUST have ≥1 Host → 53.md:157-161
- provider roles Host/Moderator/Speaker → 53.md:163-167
- 30313: d, a to 30312, title, summary, image, starts, ends, status, counts, p → 53.md:171-190; MUST status, MUST start time → 53.md:194-196
- 30313 management: SHOULD update when live; 1h no update MAY be ended; starts/ends SHOULD update → 53.md:200-203
- 10312 presence; SHOULD update regularly; clients SHOULD filter old ones; replaceable → one room at a time; hand flag → 53.md:252-265
- contradictions noted on page: "reference parent via d tag" (53.md:171,194) vs `a` tag in template/example (53.md:178,236); Host MUST (53.md:160) vs "Owner" in example (53.md:221)
- removed from old page: anything not in 53.md (old used real-looking hosts; replaced with example.com)

## nip-35

- kind 2003 torrent → 35.md:9; simple index, enough to search and construct magnet; no torrent files on nostr → 35.md:11
- x = V1 BitTorrent info hash as in magnet `magnet:?xt=urn:btih:HASH` → 35.md:14 (page shows only this form, as <code> text, no href; value is placeholder `<v1-info-hash>`, no length claimed)
- file = full path entry (+ size in bytes per example) → 35.md:15, 47-48
- tracker optional → 35.md:16; example udp/http trackers → 35.md:49-50 (replaced with example.com/org)
- SHOULD include category tags like movie/tv/HD/UHD → 35.md:18; t tags in example → 35.md:56-57
- content = long pre-formatted description; title tag → 35.md:43-45
- tag prefixes on i: tcat (comma path, best-effort newznab match), newznab, tmdb, ttvdb, imdb, mal, anilist → 35.md:22-30
- second-level prefix where DB has multiple media types; examples tmdb:movie:693134, mal:anime:9253, mal:manga:17517 → 35.md:32-36
- URL mapping out of scope; guide only → 35.md:38
- kind 2004 torrent comment, like kind 1, NIP-10 tagging → 35.md:64-66 (Fig. 2: marked e root with author pubkey 5th slot per brief/NIP-10; torrent signed by DEMO_SECRET_B)
- removed: implementation names (dtan.xyz, nostrudel) not mentioned; real movie ids not used in the example event

## Old content removed (no source in the NIP at nips@7b2b4633)

- all 10 pages: TypeScript/React implementation sections, query/filter recipes, "best practices", use-case/總結 sections, "相關 NIP"/參考資源 lists with external links
- nip-29: `<host>'<group-id>` id format, `a-z0-9-_` charset, `_` default group
- nip-94: common-MIME table, blurhash/integrity code samples
- nip-96: list of named NIP-96 servers, security section, Blossom comparison (replaced by B7.md-sourced callout)
- nip-72: "與 NIP-29 比較" section
- nip-35: named implementations; example "open-source software" torrents
- nip-53: "已結束（含錄影）" example with real-looking hosts; replaced by example.com
