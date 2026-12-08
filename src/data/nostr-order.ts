import { makeNeighbors, titlesFrom, type Groups } from '@/lib/reading-order';

/**
 * Reading order of the Nostr section. The hub groups by this, and
 * ArticleLayout derives every page's prev/next links from the flattened order.
 */
export const nostrGroups: Groups = {
  basics: {
    label: '入門',
    slugs: 'protocol keys events relays clients nips-overview'.split(' '),
  },
  core: {
    label: '核心協議',
    slugs: 'nip-01 nip-33 nip-11 nip-42 nip-45 nip-50 nip-65 nip-09 nip-40 nip-70 nip-13'.split(
      ' '
    ),
  },
  identity: {
    label: '身分與金鑰',
    slugs: 'nip-19 nip-21 nip-05 nip-39 nip-07 nip-46 nip-55 nip-49 nip-06 nip-26'.split(' '),
  },
  messaging: {
    label: '私訊與加密',
    slugs: 'nip-44 nip-59 nip-17 nip-04'.split(' '),
  },
  social: {
    label: '社交內容',
    slugs:
      'nip-02 nip-10 nip-18 nip-22 nip-27 nip-25 nip-23 nip-30 nip-36 nip-38 nip-51 nip-32 nip-56 nip-84'.split(
        ' '
      ),
  },
  groups: {
    label: '群組與社群',
    slugs: 'nip-29 nip-28 nip-72'.split(' '),
  },
  media: {
    label: '媒體與檔案',
    slugs: 'nip-92 nip-94 nip-96 nip-71 nip-53 nip-35 nip-34 nip-54'.split(' '),
  },
  payments: {
    label: '支付',
    slugs: 'nip-57 nip-75 nip-47 nip-60 nip-61'.split(' '),
  },
  apps: {
    label: '應用與市場',
    slugs: 'nip-99 nip-15 nip-52 nip-58 nip-78 nip-89 nip-90 nip-48 nip-73 nip-98 nip-03'.split(
      ' '
    ),
  },
  dev: {
    label: '開發與營運',
    slugs: 'client-dev relay-setup'.split(' '),
  },
};

export const nostrOrder: string[] = Object.values(nostrGroups).flatMap((g) => g.slugs);

const raw = import.meta.glob('../pages/tech/nostr/*.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** prev/next for a /tech/nostr/<slug> path; null for other paths. */
export const nostrNeighbors = makeNeighbors('/tech/nostr', nostrOrder, titlesFrom(raw));
