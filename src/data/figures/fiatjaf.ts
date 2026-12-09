import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'fiatjaf',
  name: 'fiatjaf',
  pseudonymous: true,
  group: 'nostr',
  tagline:
    'Nostr 儲存庫 README 指出 Nostr 構想的最初描述在 fiatjaf.com；fiatjaf 也在 nostr 與 LNURL 規範（lnurl/luds）儲存庫提交程式碼。',
  summary:
    'Nostr 儲存庫的 README 指出，這個協議構想的最初描述在 fiatjaf.com；2020 年 11 月，fiatjaf 在 nostr 儲存庫提交了基本的 relay 伺服器程式碼與說明構想的 README。2021 年 7 月，fiatjaf 在 LNURL 規範文件儲存庫 lnurl/luds 提交了名為 initial 的 commit。',
  roles: [
    {
      label: 'Nostr 構想的最初描述刊於 fiatjaf.com',
      org: 'Nostr',
      asOf: '2024-01-13',
      source: {
        url: 'https://github.com/nostr-protocol/nostr/commit/b0058defecb0ff4c4f2d2f645076d1016bc752fe.patch',
        quote: 'The initial description of the idea can be found at https://fiatjaf.com/nostr.html',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2020-11-07',
      kind: 'work',
      event: '在 nostr 儲存庫提交基本的 relay 伺服器程式碼（basic server relay code）。',
      source: {
        url: 'https://github.com/nostr-protocol/nostr/commit/6158017db0b12686218113232fff175a45953e2f.patch',
        quote:
          'From: fiatjaf Date: Sat, 7 Nov 2020 18:02:53 -0300 Subject: [PATCH] basic server relay code.',
        fetched,
      },
    },
    {
      date: '2020-11-09',
      kind: 'publication',
      event: '在 nostr 儲存庫提交說明構想的 README（a readme explaining the idea）。',
      source: {
        url: 'https://github.com/nostr-protocol/nostr/commit/bdeb03aeaf2d44db954e0eb1356a3f585ee7c50d.patch',
        quote:
          'From: fiatjaf Date: Mon, 9 Nov 2020 00:17:26 -0300 Subject: [PATCH] a readme explaining the idea.',
        fetched,
      },
    },
    {
      date: '2021-07-25',
      kind: 'work',
      event: '在 LNURL 規範文件儲存庫 lnurl/luds 提交名為 initial 的 commit。',
      source: {
        url: 'https://github.com/lnurl/luds/commit/a9bd47837f5c33e0cc40c10e7516d771db183dde.patch',
        quote: 'From: fiatjaf Date: Sun, 25 Jul 2021 13:50:20 -0300 Subject: [PATCH] initial.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Nostr', url: 'https://github.com/nostr-protocol/nostr', kind: 'spec' },
    { title: 'LNURL Documents（LUDs）', url: 'https://github.com/lnurl/luds', kind: 'spec' },
    { title: 'nak', url: 'https://github.com/fiatjaf/nak', kind: 'software' },
  ],
  links: [
    { label: '個人網站 fiatjaf.com', url: 'https://fiatjaf.com/' },
    { label: 'GitHub（fiatjaf）', url: 'https://github.com/fiatjaf' },
  ],
  knowsAbout: ['Bitcoin', 'Nostr', 'Lightning Network', 'LNURL'],
};
