import type { Figure } from './types';

const fetched = '2026-12-09';
const BIPS =
  'https://raw.githubusercontent.com/bitcoin/bips/0eb2775bd8fffe05fabc61a6a263db0f9f503a1a';
const TC = 'https://www.truthcoin.info/';

export const figure: Figure = {
  slug: 'paul-sztorc',
  name: 'Paul Sztorc',
  group: 'core',
  tagline: 'Drivechain 提出者，BIP 300 與 BIP 301 的共同作者。',
  summary:
    'Paul Sztorc 2015 年在部落格文章〈Drivechain - The Simple Two Way Peg〉中提出 Drivechain，一種以 SPV 證明做雙向錨定的方案。也與 CryptAxe 合著 2017 年的 BIP 300（Hashrate Escrows）與 2019 年的 BIP 301（Blind Merged Mining）。Paul Sztorc 的專案 Truthcoin 後來更名為 Hivemind；2026 年時是 LayerTwo Labs 的 Owner 與軟體開發者。',
  roles: [
    {
      label: '團隊頁列名（Owner、Software developer）',
      org: 'LayerTwo Labs',
      asOf: fetched,
      source: {
        url: 'https://www.layertwolabs.com/team',
        quote: 'Paul Sztorc @ psztorc Owner Software developer',
        fetched,
      },
    },
    {
      label: 'Truthcoin（後更名 Hivemind）專案作者',
      org: 'Truthcoin / Hivemind',
      asOf: fetched,
      source: {
        url: TC,
        quote: 'my project has changed its name to Hivemind and found a new home',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015-11-24',
      kind: 'publication',
      event:
        '在部落格發表〈Drivechain - The Simple Two Way Peg〉，提出自己的 SPV 證明方案 Drivechain。',
      source: {
        url: `${TC}blog/drivechain/`,
        quote: 'Propose my own SPV proof (“Drivechain”',
        fetched,
      },
    },
    {
      date: '2017-08-14',
      kind: 'publication',
      event: '與 CryptAxe 合著的 BIP 300（Hashrate Escrows）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0300.mediawiki`,
        quote: 'Title: Hashrate Escrows (Consensus layer) Authors: Paul Sztorc CryptAxe',
        fetched,
      },
    },
    {
      date: '2019-07-23',
      kind: 'publication',
      event: '與 CryptAxe 合著的 BIP 301（Blind Merged Mining）獲指派編號。',
      source: {
        url: `${BIPS}/bip-0301.mediawiki`,
        quote: 'Title: Blind Merged Mining (Consensus layer) Authors: Paul Sztorc CryptAxe',
        fetched,
      },
    },
  ],
  works: [
    { title: 'Drivechain.Info', url: 'https://www.drivechain.info/', kind: 'site' },
    { title: 'Truthcoin.Info（部落格）', url: TC, kind: 'site' },
    { title: 'Bitcoin Hivemind', url: 'https://bitcoinhivemind.com/', kind: 'site' },
  ],
  bipAuthorNames: ['Paul Sztorc'],
  links: [
    { label: 'Truthcoin.Info（部落格）', url: TC },
    { label: 'GitHub（psztorc）', url: 'https://github.com/psztorc' },
    { label: 'X（@truthcoin）', url: 'https://x.com/truthcoin' },
  ],
  knowsAbout: ['Bitcoin', 'Drivechain', 'Sidechains', 'Prediction markets'],
};
